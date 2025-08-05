/* ==========================================================================
   DASHBOARD HEADER - Navigation and User Actions
   ========================================================================== */

import { Link } from 'wouter';
import { Bell, Users, BookOpen, Eye, Share2, BarChart3, Brain, UserPlus, UserCheck } from 'lucide-react';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import TeamCodeModal from '@/components/team-code-modal';
import { User, Team } from '@/types/dashboard';

interface DashboardHeaderProps {
  user: User;
  teams: Team[];
  onOpenModal: (modalKey: string) => void;
}

export default function DashboardHeader({ user, teams, onOpenModal }: DashboardHeaderProps) {
  const [showCreateTeam, setShowCreateTeam] = useState(false);
  const [showJoinTeam, setShowJoinTeam] = useState(false);
  
  const userInitials = user?.firstName && user?.lastName 
    ? `${user.firstName[0]}${user.lastName[0]}`
    : user?.email?.[0]?.toUpperCase() || "U";
    
  // Fetch team members for the first team
  const { data: teamMembers, isLoading: isLoadingMembers } = useQuery({
    queryKey: ['/api/teams', teams?.[0]?.id, 'members'],
    queryFn: async () => {
      if (!teams?.[0]?.id) return [];
      const response = await fetch(`/api/teams/${teams[0].id}/members`, {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to fetch team members');
      return response.json();
    },
    enabled: !!teams?.[0]?.id,
  });

  return (
    <nav 
      id="navigation"
      className="relative z-50 leather-book-header"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 py-2 sm:py-3 md:py-4">
        <div className="flex justify-end items-center min-h-[40px] md:min-h-[50px]">
          {/* Team Icons - Always far right */}
          <div className="flex items-center justify-end flex-shrink-0">
            <div className="flex items-center space-x-1 sm:space-x-2">
              {teams?.length > 0 ? (
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <div className="bg-black/30 backdrop-blur-sm px-1 sm:px-2 py-1 rounded-lg hidden sm:block border border-yellow-600/50">
                    <span className="text-xs text-yellow-300 font-semibold">Team {teams[0]?.code}</span>
                  </div>
                  <div className="flex -space-x-1">
                    {isLoadingMembers ? (
                      // Loading state
                      <>
                        <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gradient-to-br from-amber-300 to-amber-400 rounded-full border-2 border-amber-900 shadow-md animate-pulse" />
                        <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gradient-to-br from-amber-300 to-amber-400 rounded-full border-2 border-amber-900 shadow-md animate-pulse" />
                      </>
                    ) : teamMembers && teamMembers.length > 0 ? (
                      // Display actual team members
                      teamMembers.slice(0, 5).map((member: any, index: number) => {
                        const memberInitials = member.user?.firstName && member.user?.lastName
                          ? `${member.user.firstName[0]}${member.user.lastName[0]}`
                          : member.user?.email?.[0]?.toUpperCase() || "?";
                        const isCurrentUser = member.user?.id === user?.id;
                        
                        return (
                          <div 
                            key={member.id || index} 
                            className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full border-2 border-amber-900 shadow-md flex items-center justify-center relative group hover:z-10 transition-all hover:scale-110"
                            title={`${member.user?.firstName || ''} ${member.user?.lastName || member.user?.email || ''}${isCurrentUser ? ' (You)' : ''}`}
                          >
                            <span className="text-xs font-bold text-white">{memberInitials}</span>
                            {/* Online status indicator for current user */}
                            {isCurrentUser && (
                              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
                            )}
                          </div>
                        );
                      })
                    ) : (
                      // Fallback to show current user if no team members
                      <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full border-2 border-amber-900 shadow-md flex items-center justify-center relative">
                        <span className="text-xs font-bold text-white">{userInitials}</span>
                        <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
                      </div>
                    )}
                    {/* Show +N indicator if more than 5 members */}
                    {teamMembers && teamMembers.length > 5 && (
                      <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full border-2 border-gray-800 shadow-md flex items-center justify-center" title={`+${teamMembers.length - 5} more members`}>
                        <span className="text-xs font-bold text-white">+{teamMembers.length - 5}</span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-1">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full border-2 border-amber-900 shadow-md flex items-center justify-center">
                    <span className="text-xs font-bold text-white">{userInitials}</span>
                  </div>
                  <span className="text-xs text-yellow-300 font-semibold hidden sm:inline">Individual</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Team Management Modals */}
      <TeamCodeModal 
        isOpen={showCreateTeam} 
        onClose={() => setShowCreateTeam(false)}
      />
      <TeamCodeModal 
        isOpen={showJoinTeam} 
        onClose={() => setShowJoinTeam(false)}
      />
    </nav>
  );
}