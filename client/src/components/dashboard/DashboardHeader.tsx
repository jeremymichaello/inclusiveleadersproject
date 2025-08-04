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
      className="relative z-50 nav-executive bg-gradient-to-b from-amber-100 via-amber-200 to-amber-300 border-b-8 md:border-b-12 border-amber-900 transform translate-y-[-4px] shadow-[0_24px_96px_rgba(0,0,0,0.5),0_16px_48px_rgba(139,69,19,0.6),0_8px_24px_rgba(0,0,0,0.4),0_4px_12px_rgba(139,69,19,0.3),inset_0_3px_0_rgba(255,255,255,0.9),inset_0_-3px_0_rgba(139,69,19,0.5),inset_0_-6px_12px_rgba(139,69,19,0.3)] before:absolute before:bottom-0 before:left-0 before:right-0 before:h-2 md:before:h-3 before:bg-gradient-to-r before:from-amber-900 before:via-amber-950 before:to-amber-900 before:shadow-[0_6px_24px_rgba(0,0,0,0.7)] after:absolute after:bottom-[-8px] md:after:bottom-[-12px] after:left-0 after:right-0 after:h-2 after:bg-gradient-to-r after:from-transparent after:via-black/30 after:to-transparent after:blur-md wood-texture"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="w-full px-2 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-3 md:py-4">
        <div className="flex justify-between items-center min-h-[40px] md:min-h-[50px]">
          {/* Brand - Always far left */}
          <div className="flex items-center gap-2 md:gap-4 flex-shrink-0 mt-4">
            <img 
              src="https://res.cloudinary.com/do7xjiqlw/image/upload/v1752920857/STAR_o3q4pj.jpg" 
              alt="Leadership Star Logo" 
              className="h-12 sm:h-16 md:h-20 w-auto rounded-lg shadow-lg object-cover flex-shrink-0"
            />
            <h2 className="font-display text-sm sm:text-lg md:text-2xl font-bold gold-leaf-text whitespace-nowrap">Inclusive Leaders Project</h2>
          </div>
          
          {/* Team Icons - Always far right */}
          <div className="flex items-center justify-end flex-shrink-0">
            <div className="flex items-center space-x-1 sm:space-x-2">
              {teams?.length > 0 ? (
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <div className="luxury-card px-1 sm:px-2 py-1 rounded-lg hidden sm:block">
                    <span className="text-xs executive-text">Team {teams[0]?.code}</span>
                  </div>
                  <div className="flex -space-x-1">
                    {isLoadingMembers ? (
                      // Loading state
                      <>
                        <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gradient-to-br from-gold-leaf/50 to-gold-leaf-dark/50 rounded-full border border-surface-primary shadow-sm animate-pulse" />
                        <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gradient-to-br from-gold-leaf/50 to-gold-leaf-dark/50 rounded-full border border-surface-primary shadow-sm animate-pulse" />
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
                            className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gradient-to-br from-gold-leaf to-gold-leaf-dark rounded-full border border-surface-primary shadow-sm flex items-center justify-center relative group hover:z-10 transition-all hover:scale-110"
                            title={`${member.user?.firstName || ''} ${member.user?.lastName || member.user?.email || ''}${isCurrentUser ? ' (You)' : ''}`}
                          >
                            <span className="text-xs font-bold text-leather-dark">{memberInitials}</span>
                            {/* Online status indicator for current user */}
                            {isCurrentUser && (
                              <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full border border-white animate-pulse"></div>
                            )}
                          </div>
                        );
                      })
                    ) : (
                      // Fallback to show current user if no team members
                      <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gradient-to-br from-gold-leaf to-gold-leaf-dark rounded-full border border-surface-primary shadow-sm flex items-center justify-center relative">
                        <span className="text-xs font-bold text-leather-dark">{userInitials}</span>
                        <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full border border-white animate-pulse"></div>
                      </div>
                    )}
                    {/* Show +N indicator if more than 5 members */}
                    {teamMembers && teamMembers.length > 5 && (
                      <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full border border-surface-primary shadow-sm flex items-center justify-center" title={`+${teamMembers.length - 5} more members`}>
                        <span className="text-xs font-bold text-white">+{teamMembers.length - 5}</span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-1 mt-4">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gradient-to-br from-gold-leaf to-gold-leaf-dark rounded-full border border-surface-primary shadow-sm flex items-center justify-center">
                    <span className="text-xs font-bold text-amber-900">{userInitials}</span>
                  </div>
                  <span className="text-xs executive-text hidden sm:inline">Individual</span>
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