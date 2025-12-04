'use client';

import { useState, useEffect, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useBarberById } from '@/lib/hooks/useBarbers';
import { useBarberServices } from '@/lib/hooks/useBarberServices';
import { usePromotionsByBarber } from '@/lib/hooks/usePromotionsByBarber';
import { useAvailableSlots } from '@/lib/hooks/useAvailableSlots';
import { usePaymentMethods, usePaymentMethodWithConfig } from '@/lib/hooks/usePaymentMethods';
import { useAppointments } from '@/lib/hooks/useAppointments';
import { BookingHeader } from '@/components/booking/BookingHeader';
import { BookingStepIndicator } from '@/components/booking/BookingStepIndicator';
import { BookingFooter } from '@/components/booking/BookingFooter';
import { ServiceSelectionStep } from '@/components/booking/ServiceSelectionStep';
import { AvailabilitySelectionStep } from '@/components/booking/AvailabilitySelectionStep';
import { PaymentSelectionStep } from '@/components/booking/PaymentSelectionStep';
import { SummaryStep } from '@/components/booking/SummaryStep';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingList } from '@/components/common/LoadingList';
import { calculatePriceBreakdown, findActivePromotion, formatDateForAPI, getCurrentTime } from '@/lib/utils/bookingUtils';
import { PaymentMethod } from '@/lib/api/endpoints';

export default function BookingPage() {
  const params = useParams();
  const router = useRouter();
  const barberId = params.barberId as string;

  // State
  const [currentStep, setCurrentStep] = useState(0); // 0 = service, 1 = availability, 2 = payment, 3 = summary
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(null);
  const [paymentProof, setPaymentProof] = useState<string | null>(null);

  // Data fetching
  const { data: barber, isLoading: isLoadingBarber, error: barberError } = useBarberById(barberId);
  const { data: services = [], isLoading: isLoadingServices } = useBarberServices(barberId);
  const { data: promotions = [] } = usePromotionsByBarber(barberId);
  const { data: availableSlots = [], isLoading: loadingSlots } = useAvailableSlots(
    barberId,
    selectedDate,
    currentStep >= 1
  );
  const { data: paymentMethods = [], isLoading: loadingPaymentMethods, error: paymentMethodsError } = usePaymentMethods();
  const { createAppointment, isCreating } = useAppointments();

  // Get payment method with config if needed
  const { data: paymentMethodWithConfig } = usePaymentMethodWithConfig(
    selectedPaymentId && currentStep >= 2 ? selectedPaymentId : null
  );

  // Computed values
  const activePromotion = useMemo(() => findActivePromotion(promotions), [promotions]);
  const selectedService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) || null,
    [services, selectedServiceId]
  );
  const selectedPaymentMethod = useMemo(
    () => paymentMethods.find((p) => p.id === selectedPaymentId) || null,
    [paymentMethods, selectedPaymentId]
  );

  const priceBreakdown = useMemo(() => {
    if (!barber) return { basePrice: 0, discountAmount: 0, totalPrice: 0 };
    return calculatePriceBreakdown(selectedService, barber.price || 0, activePromotion);
  }, [selectedService, barber, activePromotion]);

  // Handle date change
  const handleDateChange = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null); // Reset time when date changes
  };

  // Handle next step
  const handleNext = async () => {
    if (currentStep === 0) {
      if (!selectedServiceId) {
        alert('Por favor selecciona un servicio');
        return;
      }
      setCurrentStep(1);
    } else if (currentStep === 1) {
      if (!selectedTime) {
        alert('Por favor selecciona una hora');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!selectedPaymentId) {
        alert('Por favor selecciona un método de pago');
        return;
      }
      // Check if payment method needs config (payment details screen)
      const method = paymentMethodWithConfig || selectedPaymentMethod;
      if (method?.type && method?.config && Object.keys(method.config).length > 0) {
        // TODO: Navigate to payment details screen
        // For now, just proceed to summary
        setCurrentStep(3);
      } else {
        setCurrentStep(3);
      }
    } else if (currentStep === 3) {
      // Confirm booking
      await handleConfirmBooking();
    }
  };

  // Handle confirm booking
  const handleConfirmBooking = async () => {
    if (!selectedTime || !selectedPaymentId || !barber) {
      alert('Por favor completa todos los campos');
      return;
    }

    try {
      await createAppointment({
        barberId: barber.id,
        serviceId: selectedServiceId || undefined,
        date: formatDateForAPI(selectedDate),
        time: selectedTime,
        paymentMethod: selectedPaymentId,
        paymentProof: paymentProof || undefined,
        currentTime: getCurrentTime(),
      });

      alert(`¡Cita reservada con ${barber.name}!`);
      router.back();
    } catch (error: any) {
      alert(error?.message || 'Error al crear la cita. Por favor intenta de nuevo.');
    }
  };

  // Loading state
  if (isLoadingBarber) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background-card-dark via-background-card to-background-dark">
        <LoadingList count={5} />
      </div>
    );
  }

  // Error state
  if (barberError || !barber) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background-card-dark via-background-card to-background-dark flex items-center justify-center p-4">
        <ErrorState
          message={barberError?.message || 'Error al cargar información del barbero'}
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background-card-dark via-background-card to-background-dark flex flex-col">
      {/* Header */}
      <BookingHeader barber={barber} />

      {/* Step Indicator */}
      <BookingStepIndicator currentStep={currentStep} />

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 py-6">
        {currentStep === 0 && (
          <ServiceSelectionStep
            services={services}
            loadingServices={isLoadingServices}
            selectedServiceId={selectedServiceId}
            activePromotion={activePromotion}
            onServiceSelected={setSelectedServiceId}
          />
        )}

        {currentStep === 1 && (
          <AvailabilitySelectionStep
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            availableSlots={availableSlots}
            loadingSlots={loadingSlots}
            onDateSelected={handleDateChange}
            onTimeSelected={setSelectedTime}
          />
        )}

        {currentStep === 2 && (
          <PaymentSelectionStep
            paymentMethods={paymentMethods}
            isLoading={loadingPaymentMethods}
            error={paymentMethodsError}
            selectedPaymentId={selectedPaymentId}
            onPaymentSelected={setSelectedPaymentId}
          />
        )}

        {currentStep === 3 && selectedService && selectedTime && selectedPaymentMethod && (
          <SummaryStep
            selectedService={selectedService}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            selectedPaymentMethod={selectedPaymentMethod}
            activePromotion={activePromotion}
            basePrice={priceBreakdown.basePrice}
            discountAmount={priceBreakdown.discountAmount}
            totalPrice={priceBreakdown.totalPrice}
          />
        )}
      </div>

      {/* Footer */}
      <BookingFooter
        currentStep={currentStep}
        onBack={currentStep > 0 ? () => setCurrentStep(currentStep - 1) : undefined}
        onNext={handleNext}
        isLoading={isCreating}
      />
    </div>
  );
}


