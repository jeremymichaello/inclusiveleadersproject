/* ==========================================================================
   DASHBOARD STATE HOOK - Centralized State Management
   ========================================================================== */

import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ModalState } from '@/types/dashboard';

export const useDashboardState = () => {
  const [location, setLocation] = useLocation();
  
  // Check if user chose individual learning
  const isIndividualLearning = new URLSearchParams(window.location.search).get('individual') === 'true';
  
  // Modal state management
  const [modals, setModals] = useState<ModalState>({
    accessibility: false,
    socialShare: false,
    notifications: false,
    sensoryLessons: false,
    microObjectives: false,
  });

  // Helper functions for modal management
  const openModal = (modalKey: keyof ModalState) => {
    setModals(prev => ({ ...prev, [modalKey]: true }));
  };

  const closeModal = (modalKey: keyof ModalState) => {
    setModals(prev => ({ ...prev, [modalKey]: false }));
  };

  const closeAllModals = () => {
    setModals({
      accessibility: false,
      socialShare: false,
      notifications: false,
      sensoryLessons: false,
      microObjectives: false,
    });
  };

  return {
    location,
    setLocation,
    isIndividualLearning,
    modals,
    openModal,
    closeModal,
    closeAllModals,
  };
};