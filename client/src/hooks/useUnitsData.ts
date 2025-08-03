/* ==========================================================================
   UNITS DATA HOOK - Reusable Units and Progress Data Fetching
   ========================================================================== */

import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { Unit, UserProgress } from '@shared/schema';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { isUnauthorizedError } from '@/lib/authUtils';

export const useUnitsData = () => {
  const { user, isLoading: authLoading } = useAuth();
  const { toast } = useToast();

  const handleAuthError = (error: Error) => {
    if (isUnauthorizedError(error)) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  };

  const {
    data: units = [],
    isLoading: unitsLoading,
    error: unitsError
  } = useQuery<Unit[]>({
    queryKey: ['/api/units'],
    enabled: !authLoading,
    retry: false,
    meta: {
      onError: handleAuthError
    }
  });

  const {
    data: userProgress = [],
    isLoading: progressLoading,
    error: progressError
  } = useQuery<UserProgress[]>({
    queryKey: ['/api/progress/user'],
    enabled: !authLoading && !!user,
    retry: false,
    meta: {
      onError: handleAuthError
    }
  });

  // Calculate progress statistics with memoization
  const progressStats = useMemo(() => {
    const completedModules = userProgress.filter(p => p.completed).length;
    const totalModules = units.reduce((total, unit) => total + (unit.modules?.length || 0), 0);
    
    return {
      totalModules,
      completedModules,
      overallProgress: totalModules > 0 
        ? Math.round((completedModules / totalModules) * 100)
        : 0
    };
  }, [units, userProgress]);

  return {
    // User data
    user,
    
    // Units data
    units,
    
    // Progress data
    userProgress,
    progressStats,
    
    // Loading states
    isLoading: authLoading || unitsLoading || progressLoading,
    unitsLoading,
    progressLoading,
    
    // Error states
    unitsError,
    progressError,
    
    // Utilities
    handleAuthError
  };
};