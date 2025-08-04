/* ==========================================================================
   DASHBOARD HEADER - Navigation and User Actions
   ========================================================================== */

import { Link } from 'wouter';
import { Bell, Users, BookOpen, Eye, Share2, BarChart3, Brain, UserPlus, UserCheck } from 'lucide-react';
import { useState } from 'react';
import TeamCodeModal from '@/components/team-code-modal';
import UnitNavigationBanner from '@/components/unit-navigation-banner';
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

  return (
    <nav 
      id="navigation"
      className="relative z-50 nav-executive bg-gradient-to-b from-amber-100 via-amber-200 to-amber-300 border-b-8 md:border-b-12 border-amber-900 transform translate-y-[-4px] shadow-[0_24px_96px_rgba(0,0,0,0.5),0_16px_48px_rgba(139,69,19,0.6),0_8px_24px_rgba(0,0,0,0.4),0_4px_12px_rgba(139,69,19,0.3),inset_0_3px_0_rgba(255,255,255,0.9),inset_0_-3px_0_rgba(139,69,19,0.5),inset_0_-6px_12px_rgba(139,69,19,0.3)] before:absolute before:bottom-0 before:left-0 before:right-0 before:h-2 md:before:h-3 before:bg-gradient-to-r before:from-amber-900 before:via-amber-950 before:to-amber-900 before:shadow-[0_6px_24px_rgba(0,0,0,0.7)] after:absolute after:bottom-[-8px] md:after:bottom-[-12px] after:left-0 after:right-0 after:h-2 after:bg-gradient-to-r after:from-transparent after:via-black/30 after:to-transparent after:blur-md wood-texture"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="w-full px-2 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10 pt-[6px] pb-[6px]">
        <div className="flex justify-between items-center min-h-[60px] md:min-h-[80px]">
          {/* Brand with Unit Navigation Banner - Always far left */}
          <div className="flex items-center gap-2 md:gap-4 flex-shrink-0 mt-4">
            <div className="relative">
              <UnitNavigationBanner />
              <div className="absolute inset-0 flex items-center gap-2 md:gap-4 pointer-events-none z-10">
                <img 
                  src="https://res.cloudinary.com/do7xjiqlw/image/upload/v1752920857/STAR_o3q4pj.jpg" 
                  alt="Leadership Star Logo" 
                  className="h-12 sm:h-16 md:h-20 w-auto rounded-lg shadow-lg object-cover flex-shrink-0 pointer-events-auto"
                />
                <h2 className="font-display text-sm sm:text-lg md:text-2xl font-bold gold-leaf-text whitespace-nowrap">Inclusive Leaders Project</h2>
              </div>
            </div>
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
                    <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gradient-to-br from-gold-leaf to-gold-leaf-dark rounded-full border border-surface-primary shadow-sm flex items-center justify-center">
                      <span className="text-xs font-bold text-leather-dark">{userInitials}</span>
                    </div>
                    <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gradient-to-br from-gold-leaf to-gold-leaf-dark rounded-full border border-surface-primary shadow-sm flex items-center justify-center">
                      <span className="text-xs font-bold text-leather-dark">SJ</span>
                    </div>
                    <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gradient-to-br from-gold-leaf to-gold-leaf-dark rounded-full border border-surface-primary shadow-sm flex items-center justify-center">
                      <span className="text-xs font-bold text-leather-dark">MR</span>
                    </div>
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