/* ==========================================================================
   TEAM DATA HOOK - Reusable Team and Member Data Fetching
   ========================================================================== */

import { useQuery } from '@tanstack/react-query';
import { Team as TeamType, TeamMember } from '@shared/schema';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { isUnauthorizedError } from '@/lib/authUtils';

export const useTeamData = () => {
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
    data: teams = [],
    isLoading: teamsLoading,
    error: teamsError
  } = useQuery<TeamType[]>({
    queryKey: ['/api/teams/my'],
    enabled: !authLoading && !!user,
    retry: false,
    meta: {
      onError: handleAuthError
    }
  });

  const currentTeam = teams[0];

  const {
    data: teamMembers = [],
    isLoading: membersLoading,
    error: membersError
  } = useQuery<TeamMember[]>({
    queryKey: ['/api/teams', currentTeam?.id, 'members'],
    enabled: !!currentTeam,
    retry: false,
    meta: {
      onError: handleAuthError
    }
  });

  return {
    // User data
    user,
    
    // Team data
    teams,
    currentTeam,
    hasTeam: teams.length > 0,
    
    // Team members
    teamMembers,
    
    // Loading states
    isLoading: authLoading || teamsLoading || membersLoading,
    teamsLoading,
    membersLoading,
    
    // Error states
    teamsError,
    membersError,
    
    // Utilities
    handleAuthError
  };
};