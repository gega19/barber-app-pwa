'use client';

import { useState, useEffect } from 'react';
import { useAuthStore } from '@/lib/store/auth-store';
import { useUserStats } from '@/lib/hooks/useUserStats';
import { useQueryClient } from '@tanstack/react-query';
import { authApi } from '@/lib/api/endpoints';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { ProfileStatsCard } from '@/components/profile/ProfileStatsCard';
import { ProfileInfoCard } from '@/components/profile/ProfileInfoCard';
import { ProfileAssistantCard } from '@/components/profile/ProfileAssistantCard';
import { ProfileBarberManagementCard } from '@/components/profile/ProfileBarberManagementCard';
import { ProfileSettingsCard } from '@/components/profile/ProfileSettingsCard';
import { ProfileOthersCard } from '@/components/profile/ProfileOthersCard';
import { LogoutButton } from '@/components/profile/LogoutButton';
import { EditFieldModal } from '@/components/profile/EditFieldModal';
import { AvatarOptionsModal } from '@/components/profile/AvatarOptionsModal';

export default function ProfilePage() {
  const [mounted, setMounted] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [editField, setEditField] = useState<{ label: string; value: string; type: string } | null>(null);
  const { user, setAuth } = useAuthStore();
  const { data: stats, isLoading: isLoadingStats } = useUserStats();
  const queryClient = useQueryClient();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Determinar si el usuario es barbero
  const isBarber = !!user?.isBarber && user?.barberId != null;

  const handleEditField = (label: string, currentValue: string, fieldType: string) => {
    setEditField({ label, value: currentValue, type: fieldType });
    setShowEditModal(true);
  };

  const handleSaveField = async (newValue: string) => {
    if (!user || !editField) return;

    try {
      const updateData = { [editField.type]: newValue };
      const updatedUser = await authApi.updateProfile(updateData);
      
      // Actualizar el store
      const currentToken = localStorage.getItem('auth_token');
      if (currentToken) {
        setAuth(updatedUser, currentToken);
      }
      
      // Invalidar queries para refrescar datos
      queryClient.invalidateQueries({ queryKey: ['userStats'] });
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Error al actualizar el perfil');
    }
  };

  const handleAvatarTap = () => {
    setShowAvatarModal(true);
  };

  const generateRandomAvatar = async () => {
    if (!user) return;
    
    setIsUploadingAvatar(true);
    try {
      // Generar un seed aleatorio
      const randomSeed = Math.random().toString(36).substring(2, 15);
      const updatedUser = await authApi.updateProfile({ avatarSeed: randomSeed, avatar: null });
      
      const currentToken = localStorage.getItem('auth_token');
      if (currentToken) {
        setAuth(updatedUser, currentToken);
      }
    } catch (error) {
      console.error('Error generating avatar:', error);
      alert('Error al generar avatar');
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const removeAvatar = async () => {
    if (!user) return;
    
    setIsUploadingAvatar(true);
    try {
      const updatedUser = await authApi.updateProfile({ avatar: null });
      
      const currentToken = localStorage.getItem('auth_token');
      if (currentToken) {
        setAuth(updatedUser, currentToken);
      }
    } catch (error) {
      console.error('Error removing avatar:', error);
      alert('Error al eliminar avatar');
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const handleTakePhoto = () => {
    // TODO: Implement camera functionality
    alert('Funcionalidad de cámara próximamente');
  };

  const handleChooseFromGallery = () => {
    // TODO: Implement gallery picker
    alert('Funcionalidad de galería próximamente');
  };

  const handleDeleteAccount = () => {
    const confirmed = window.confirm(
      '¿Estás seguro de que deseas eliminar tu cuenta? Esta acción no se puede deshacer.'
    );
    
    if (confirmed) {
      // TODO: Implement delete account
      alert('Funcionalidad de eliminar cuenta próximamente');
    }
  };

  if (!mounted || !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background-card-dark via-background-card to-background-dark">
      <div className="pb-6">
        <ProfileHeader
          user={user}
          isUploadingAvatar={isUploadingAvatar}
          onAvatarTap={handleAvatarTap}
        />
        
        <ProfileStatsCard
          stats={stats}
          isBarber={isBarber}
          isLoading={isLoadingStats}
        />

        <ProfileInfoCard
          user={user}
          onEditField={handleEditField}
        />

        {isBarber && user.barberId && (
          <ProfileBarberManagementCard userBarberId={user.barberId} />
        )}

        {isBarber && user.barberId && <ProfileAssistantCard />}

        <ProfileSettingsCard
          isBarber={isBarber}
          onDeleteAccount={handleDeleteAccount}
        />

        <ProfileOthersCard />

        <LogoutButton />
      </div>

      {showEditModal && editField && (
        <EditFieldModal
          label={editField.label}
          fieldType={editField.type}
          currentValue={editField.value}
          onSave={handleSaveField}
          onClose={() => {
            setShowEditModal(false);
            setEditField(null);
          }}
        />
      )}

      {showAvatarModal && (
        <AvatarOptionsModal
          hasAvatar={!!user.avatar}
          onTakePhoto={handleTakePhoto}
          onChooseFromGallery={handleChooseFromGallery}
          onGenerateRandom={generateRandomAvatar}
          onRemove={user.avatar ? removeAvatar : undefined}
          onClose={() => setShowAvatarModal(false)}
        />
      )}
    </div>
  );
}
