/* ==========================================================================
   UNITS DATA HOOK - Reusable Units and Progress Data Fetching
   ========================================================================== */

import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { Unit, UserProgress, Module } from '@shared/schema';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
// Authentication utilities removed

export const useUnitsData = () => {
  const { user, isLoading: authLoading } = useAuth();
  const { toast } = useToast();

  const handleAuthError = (error: Error) => {
    // Authentication checks removed - public access  
    toast({
      title: "Error",
      description: "An error occurred while loading units data",
      variant: "destructive",
    });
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

  // Fetch all modules to calculate totals
  const {
    data: allModules = [],
    isLoading: modulesLoading
  } = useQuery<Module[]>({
    queryKey: ['/api/modules'],
    enabled: !authLoading,
    retry: false,
    meta: {
      onError: handleAuthError
    }
  });

  // Calculate progress statistics with memoization
  const progressStats = useMemo(() => {
    const completedModules = userProgress.filter(p => p.completed).length;
    const totalModules = allModules.length;
    
    return {
      totalModules,
      completedModules,
      overallProgress: totalModules > 0 
        ? Math.round((completedModules / totalModules) * 100)
        : 0
    };
  }, [allModules, userProgress]);

  return {
    // User data
    user,
    
    // Units data
    units,
    
    // Progress data
    userProgress,
    progressStats,
    
    // Loading states
    isLoading: authLoading || unitsLoading || progressLoading || modulesLoading,
    unitsLoading,
    progressLoading,
    modulesLoading,
    
    // Error states
    unitsError,
    progressError,
    
    // Utilities
    handleAuthError
  };
};