import { api, buildImageUrl } from './client';

// Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  image?: string | null;
  avatar?: string | null;
  avatarSeed?: string | null;
  phone?: string | null;
  location?: string | null;
  country?: string | null;
  gender?: string | null;
  isBarber: boolean;
  barberId?: string | null;
}

export interface UserStats {
  // Barber stats
  totalAppointments?: number;
  uniqueClients?: number;
  rating?: number;
  totalEarnings?: number;
  // Client stats
  completedAppointments?: number;
  totalSpent?: number;
  uniqueBarbers?: number;
}

export interface Barber {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  avatar?: string | null;
  avatarSeed?: string | null;
  rating: number;
  reviews: number;
  price?: number; // Default price for the barber
  specialties?: string[];
  specialty?: string; // For compatibility with Flutter
  location?: string;
  distance?: string; // Calculated distance
  instagramUrl?: string | null;
  tiktokUrl?: string | null;
  workplaceId?: string | null;
  experienceYears?: number; // Added for barber detail
  serviceType?: string | null; // Added for barber detail
}

export interface Workplace {
  id: string;
  name: string;
  address?: string | null;
  city?: string | null;
  description?: string | null;
  image?: string | null;
  banner?: string | null;
  rating: number;
  reviews: number;
  latitude?: number | null;
  longitude?: number | null;
  instagramUrl?: string | null;
  tiktokUrl?: string | null;
  barbersCount?: number;
  reviewsCount?: number;
}

export interface WorkplaceMedia {
  id: string;
  workplaceId: string;
  type: string; // 'image' | 'video'
  url: string;
  thumbnail?: string | null;
  caption?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  id: string;
  barberId: string;
  name: string;
  price: number;
  description?: string | null;
  includes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BarberMedia {
  id: string;
  barberId: string;
  type: string; // 'image' | 'video'
  url: string;
  thumbnail?: string | null;
  caption?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BarberCourseMedia {
  id: string;
  courseId: string;
  type: string; // 'image' | 'document' | 'pdf'
  url: string;
  thumbnail?: string | null;
  caption?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BarberCourse {
  id: string;
  barberId: string;
  title: string;
  institution?: string | null;
  description?: string | null;
  completedAt?: string | null; // ISO date string
  duration?: string | null;
  createdAt: string;
  updatedAt: string;
  media: BarberCourseMedia[];
}

export type AppointmentStatus = 'pending' | 'upcoming' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  barber?: Barber | null;
  client?: User | null;
  serviceId?: string | null;
  date: string; // ISO date string
  time: string; // "HH:mm" format
  price?: number | null;
  status: AppointmentStatus;
  paymentMethod?: string | null; // ID del método de pago
  paymentMethodName?: string | null; // Nombre del método de pago
  paymentStatus?: string | null; // 'PENDING', 'VERIFIED', 'REJECTED', 'PARTIAL', 'NOT_REQUIRED'
  balanceDue?: number | null;
  paymentProof?: string | null; // URL del comprobante
  notes?: string | null;
  rating?: number | null;
}

export interface PromotionBarber {
  id: string;
  name: string;
  email: string;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  code: string;
  discount?: number | null;
  discountAmount?: number | null;
  validFrom: string;
  validUntil: string;
  isActive: boolean;
  image?: string | null;
  barber?: PromotionBarber | null;
}

export interface LoginResponse {
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
    user: User;
  };
}

// Auth endpoints
export const authApi = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  register: async (data: {
    email: string;
    password: string;
    name: string;
  }): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/register', data);
    return response.data;
  },

    getCurrentUser: async (): Promise<User> => {
      const response = await api.get<{ success: boolean; data: User }>('/auth/me');
      return response.data.data;
    },

    getUserStats: async (): Promise<UserStats> => {
      const response = await api.get<{ success: boolean; data: UserStats }>('/auth/stats');
      return response.data.data;
    },

    updateProfile: async (data: {
      name?: string;
      phone?: string;
      location?: string;
      country?: string;
      gender?: string;
      avatar?: string | null;
      avatarSeed?: string;
    }): Promise<User> => {
      const response = await api.put<{ success: boolean; data: User }>('/auth/profile', data);
      return response.data.data;
    },

    deleteAccount: async (): Promise<void> => {
      await api.delete('/auth/delete-account');
    },
  };

  // Barber endpoints
  export const barberApi = {
    getBarbers: async (limit?: number): Promise<Barber[]> => {
      const url = limit ? `/barbers?limit=${limit}` : '/barbers';
      const response = await api.get<{ success: boolean; data: Barber[] }>(url);
      return response.data.data;
    },

    getBestBarbers: async (limit: number = 5): Promise<Barber[]> => {
      const response = await api.get<{ success: boolean; data: Barber[] }>(
        `/barbers/best?limit=${limit}`
      );
      return response.data.data;
    },

    getBarberById: async (id: string): Promise<Barber> => {
      const response = await api.get<{ success: boolean; data: Barber }>(`/barbers/${id}`);
      return response.data.data;
    },

    getBarbersByWorkplace: async (workplaceId: string): Promise<Barber[]> => {
      const response = await api.get<{ success: boolean; data: Barber[] }>(
        `/barbers/workplace/${workplaceId}`
      );
      return response.data.data;
    },
  };

  // Service endpoints
  export const serviceApi = {
    getBarberServices: async (barberId: string): Promise<Service[]> => {
      const response = await api.get<{ success: boolean; data: Service[] }>(
        `/services/barber/${barberId}`
      );
      return response.data.data;
    },

    getServiceById: async (id: string): Promise<Service> => {
      const response = await api.get<{ success: boolean; data: Service }>(`/services/${id}`);
      return response.data.data;
    },
  };

  // Barber Media endpoints
  export const barberMediaApi = {
    getBarberMedia: async (barberId: string): Promise<BarberMedia[]> => {
      const response = await api.get<{ success: boolean; data: BarberMedia[] }>(
        `/barber-media/barber/${barberId}`
      );
      return response.data.data;
    },
  };

  // Barber Course endpoints
  export const barberCourseApi = {
    getBarberCourses: async (barberId: string): Promise<BarberCourse[]> => {
      const response = await api.get<{ success: boolean; data: BarberCourse[] }>(
        `/barber-courses/barber/${barberId}`
      );
      return response.data.data;
    },

    getCourseById: async (id: string): Promise<BarberCourse> => {
      const response = await api.get<{ success: boolean; data: BarberCourse }>(
        `/barber-courses/${id}`
      );
      return response.data.data;
    },
  };

// Workplace endpoints
export const workplaceApi = {
  getWorkplaces: async (limit?: number): Promise<Workplace[]> => {
    // Use public endpoint (no auth required) - same as Flutter app
    const url = limit ? `/workplaces/public?limit=${limit}` : '/workplaces/public';
    const response = await api.get<{ success: boolean; data: Workplace[] }>(url);
    return response.data.data;
  },

  getBestWorkplaces: async (limit: number = 5): Promise<Workplace[]> => {
    const response = await api.get<{ success: boolean; data: Workplace[] }>(
      `/workplaces/public/best?limit=${limit}`
    );
    return response.data.data;
  },

  getWorkplaceById: async (id: string): Promise<Workplace> => {
    // Use public endpoint
    const response = await api.get<{ success: boolean; data: Workplace }>(
      `/workplaces/public/${id}`
    );
    return response.data.data;
  },

  getNearbyWorkplaces: async (
    latitude: number,
    longitude: number,
    radiusKm: number = 5
  ): Promise<Workplace[]> => {
    const response = await api.get<{ success: boolean; data: Workplace[] }>(
      `/workplaces/nearby?latitude=${latitude}&longitude=${longitude}&radiusKm=${radiusKm}`
    );
    return response.data.data;
  },

  getWorkplaceMedia: async (workplaceId: string): Promise<WorkplaceMedia[]> => {
    const response = await api.get<{ success: boolean; data: WorkplaceMedia[] }>(
      `/workplace-media/workplace/${workplaceId}`
    );
    return response.data.data;
  },
};

// Promotion endpoints
export const promotionApi = {
  getPromotions: async (): Promise<Promotion[]> => {
    // Public endpoint - no auth required
    const response = await api.get<{ success: boolean; data: Promotion[] }>('/promotions');
    return response.data.data;
  },

  getPromotionsByBarber: async (barberId: string): Promise<Promotion[]> => {
    const response = await api.get<{ success: boolean; data: Promotion[] }>(
      `/promotions/barber/${barberId}`
    );
    return response.data.data;
  },

  getPromotionById: async (id: string): Promise<Promotion> => {
    const response = await api.get<{ success: boolean; data: Promotion }>(`/promotions/${id}`);
    return response.data.data;
  },
};

// Appointment endpoints
export const appointmentApi = {
  getAppointments: async (): Promise<Appointment[]> => {
    const response = await api.get<{ success: boolean; data: Appointment[] }>(
      '/appointments'
    );
    return response.data.data;
  },

  createAppointment: async (data: {
    barberId: string;
    serviceId?: string;
    date: string; // YYYY-MM-DD
    time: string; // HH:mm
    paymentMethod: string;
    paymentProof?: string;
    notes?: string;
    currentTime?: string; // HH:mm - hora local del cliente
  }): Promise<Appointment> => {
    const response = await api.post<{ success: boolean; data: Appointment }>(
      '/appointments',
      data
    );
    return response.data.data;
  },

  cancelAppointment: async (id: string): Promise<void> => {
    await api.put(`/appointments/${id}/cancel`);
  },

  markAsAttended: async (id: string): Promise<void> => {
    await api.put(`/appointments/${id}/attend`);
  },

  getBarberQueue: async (barberId: string, date?: string): Promise<Appointment[]> => {
    const url = date 
      ? `/appointments/barber/${barberId}/queue?date=${date}`
      : `/appointments/barber/${barberId}/queue`;
    const response = await api.get<{ success: boolean; data: { appointments: Appointment[] } }>(url);
    return response.data.data.appointments;
  },
};

  // Review endpoints
  export interface Review {
    id: string;
    userId: string;
    barberId?: string | null;
    workplaceId?: string | null;
    rating: number;
    comment?: string | null;
    createdAt: string;
    user: {
      id: string;
      name: string;
      email: string;
      avatar?: string | null;
      avatarSeed?: string | null;
    };
  }

  export const reviewApi = {
    getReviewsByWorkplace: async (workplaceId: string): Promise<Review[]> => {
      const response = await api.get<{ success: boolean; data: Review[] }>(
        `/reviews/workplace/${workplaceId}`
      );
      return response.data.data;
    },

    getReviewsByBarber: async (barberId: string): Promise<Review[]> => {
      const response = await api.get<{ success: boolean; data: Review[] }>(
        `/reviews/barber/${barberId}`
      );
      return response.data.data;
    },

    hasUserReviewedWorkplace: async (workplaceId: string): Promise<boolean> => {
      const response = await api.get<{ success: boolean; data: { hasReviewed: boolean } }>(
        `/reviews/check/workplace/${workplaceId}`
      );
      return response.data.data.hasReviewed;
    },

    hasUserReviewedBarber: async (barberId: string): Promise<boolean> => {
      const response = await api.get<{ success: boolean; data: { hasReviewed: boolean } }>(
        `/reviews/check/barber/${barberId}`
      );
      return response.data.data.hasReviewed;
    },

    createReview: async (data: {
      workplaceId?: string;
      barberId?: string;
      rating: number;
      comment?: string;
    }): Promise<Review> => {
      const response = await api.post<{ success: boolean; data: Review }>('/reviews', data);
      return response.data.data;
    },
  };

// Payment Method endpoints
export interface PaymentMethod {
  id: string;
  name: string;
  type?: string | null; // 'cash' | 'card' | 'transfer' | 'other'
  isActive: boolean;
  config?: Record<string, any> | null;
  createdAt: string;
  updatedAt: string;
}

export const paymentMethodApi = {
  getActivePaymentMethods: async (barberId?: string): Promise<PaymentMethod[]> => {
    const response = await api.get<{ success: boolean; data: PaymentMethod[] }>(
      '/payment-methods', { params: { barberId } }
    );
    return response.data.data;
  },

  getPaymentMethodById: async (id: string): Promise<PaymentMethod> => {
    const response = await api.get<{ success: boolean; data: PaymentMethod }>(
      `/payment-methods/${id}`
    );
    return response.data.data;
  },

  getPaymentMethodWithConfig: async (id: string): Promise<PaymentMethod> => {
    const response = await api.get<{ success: boolean; data: PaymentMethod }>(
      `/payment-methods/${id}/config`
    );
    return response.data.data;
  },
};

// Barber Availability endpoints
export const barberAvailabilityApi = {
  getAvailableSlots: async (
    barberId: string,
    date: string, // YYYY-MM-DD
    currentTime?: string // HH:mm - hora local del cliente
  ): Promise<string[]> => {
    const params: Record<string, string> = { date };
    if (currentTime) {
      params.currentTime = currentTime;
    }
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get<{
      success: boolean;
      data: { date: string; availableSlots: string[] };
    }>(`/barber-availability/${barberId}/slots?${queryString}`);
    return response.data.data.availableSlots;
  },
};

  // Export buildImageUrl for use in components
  export { buildImageUrl };

