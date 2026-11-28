'use client';

import React from 'react';
import { EditHarvestModal } from '@/components/EditHarvestModal';
import { LanguageSelectorModal } from '@/components/LanguageSelectorModal';
import { CitySelectorModal } from '@/components/farmer/CitySelectorModal';
import { FarmerHarvestState } from '@/lib/agent-state';
import { LocationPermissionStatus } from '@/lib/hooks/use-farmer-location';

interface DashboardModalsProps {
  isEditModalOpen: boolean;
  farmerState: FarmerHarvestState | null;
  onSaveHarvest: (updated: FarmerHarvestState) => void;
  onCloseEditModal: () => void;
  activeLangCode: 'hi' | 'gu' | 'en';
  isLanguageModalOpen: boolean;
  speechLang: string;
  onSelectLanguage: (code: string) => void;
  onCloseLanguageModal: () => void;
  isCityModalOpen: boolean;
  currentCity: string;
  currentState: string;
  locationStatus: LocationPermissionStatus;
  locationError?: string;
  onSelectCity: (city: string, stateName: string) => void;
  onRequestGps: () => void;
  onCloseCityModal: () => void;
}

export const DashboardModals: React.FC<DashboardModalsProps> = ({
  isEditModalOpen,
  farmerState,
  onSaveHarvest,
  onCloseEditModal,
  activeLangCode,
  isLanguageModalOpen,
  speechLang,
  onSelectLanguage,
  onCloseLanguageModal,
  isCityModalOpen,
  currentCity,
  currentState,
  locationStatus,
  locationError,
  onSelectCity,
  onRequestGps,
  onCloseCityModal,
}) => {
  return (
    <>
      {isEditModalOpen && farmerState && (
        <EditHarvestModal
          initialState={farmerState}
          onSave={onSaveHarvest}
          onClose={onCloseEditModal}
          activeLanguage={activeLangCode}
        />
      )}

      {isLanguageModalOpen && (
        <LanguageSelectorModal
          currentLanguageCode={speechLang}
          onSelectLanguage={(langMeta) => onSelectLanguage(langMeta.code)}
          onClose={onCloseLanguageModal}
        />
      )}

      {isCityModalOpen && (
        <CitySelectorModal
          currentCity={currentCity}
          currentState={currentState}
          status={locationStatus}
          errorMessage={locationError}
          onSelectCity={onSelectCity}
          onRequestGps={onRequestGps}
          onClose={onCloseCityModal}
          langCode={activeLangCode}
        />
      )}
    </>
  );
};
