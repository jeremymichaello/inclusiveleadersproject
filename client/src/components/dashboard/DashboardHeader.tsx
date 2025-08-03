/* ==========================================================================
   DASHBOARD HEADER - Navigation and User Actions
   ========================================================================== */

import { Link } from 'wouter';
import { Bell, Users, BookOpen, Eye, Share2, BarChart3, Brain, UserPlus, UserCheck } from 'lucide-react';
import { useState } from 'react';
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

  return (
    <nav 
      id="navigation"
      className="relative z-30 nav-executive"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <div className="flex items-center gap-4">
            <img 
              src="https://res.cloudinary.com/do7xjiqlw/image/upload/v1752920857/STAR_o3q4pj.jpg" 
              alt="Leadership Star Logo" 
              className="w-8 h-8 rounded-lg shadow-lg object-cover"
            />
            <h2 className="font-display text-xl gold-leaf-text">Inclusive Leadership</h2>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Teammate Icons Area */}
            <div className="hidden md:flex items-center space-x-2">
              {teams?.length > 0 ? (
                <div className="flex items-center space-x-2">
                  <div className="luxury-card px-2 py-1 rounded-lg">
                    <span className="text-xs executive-text">Team {teams[0]?.code}</span>
                  </div>
                  <div className="flex -space-x-1">
                    <div className="w-6 h-6 bg-gradient-to-br from-gold-leaf to-gold-leaf-dark rounded-full border border-surface-primary shadow-sm flex items-center justify-center">
                      <span className="text-xs font-bold text-leather-dark">{userInitials}</span>
                    </div>
                    <div className="w-6 h-6 bg-gradient-to-br from-gold-leaf to-gold-leaf-dark rounded-full border border-surface-primary shadow-sm flex items-center justify-center">
                      <span className="text-xs font-bold text-leather-dark">SJ</span>
                    </div>
                    <div className="w-6 h-6 bg-gradient-to-br from-gold-leaf to-gold-leaf-dark rounded-full border border-surface-primary shadow-sm flex items-center justify-center">
                      <span className="text-xs font-bold text-leather-dark">MR</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-1">
                  <div className="w-6 h-6 bg-gradient-to-br from-gold-leaf to-gold-leaf-dark rounded-full border border-surface-primary shadow-sm flex items-center justify-center">
                    <span className="text-xs font-bold text-leather-dark">{userInitials}</span>
                  </div>
                  <span className="text-xs executive-text">Individual</span>
                </div>
              )}
            </div>


            {/* User Profile & Team Management */}
            <div className="flex items-center space-x-2 ml-6 pl-6 border-l-2 border-gold-leaf/30">
              <button
                onClick={() => setShowCreateTeam(true)}
                className="luxury-card flex items-center gap-1 px-3 py-2 text-xs gold-leaf-text font-bold rounded-lg transform hover:scale-105 hover:shadow-lg transition-all duration-200 group pl-[1px] pr-[1px] pt-[0px] pb-[0px] text-left"
                title="Create Team"
              >
                <UserPlus className="h-3 w-3 group-hover:text-gold-leaf-light transition-colors" />
                <span className="group-hover:text-gold-leaf-light transition-colors text-center ml-[-10px] mr-[-10px]">Create</span>
              </button>
              
              <button
                onClick={() => setShowJoinTeam(true)}
                className="luxury-card flex items-center gap-1 px-3 py-2 text-xs gold-leaf-text font-bold rounded-lg transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
                title="Join Team"
              >
                <UserCheck className="h-3 w-3 group-hover:text-gold-leaf-light transition-colors" />
                <span className="group-hover:text-gold-leaf-light transition-colors">Join</span>
              </button>
              
              <Link href="/profile">
                <button className="luxury-card flex items-center space-x-1 rounded-lg px-3 py-2 text-xs transform hover:scale-105 hover:shadow-lg transition-all duration-200 group">
                  <div className="w-4 h-4 bg-gradient-to-br from-gold-leaf to-gold-leaf-dark rounded-lg flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-200">
                    <span className="text-leather-dark font-bold text-xs">{userInitials}</span>
                  </div>
                  <div className="hidden lg:block text-left">
                    <div className="text-xs font-bold gold-leaf-text group-hover:text-gold-leaf-light transition-colors">
                      {user?.firstName}
                    </div>
                  </div>
                </button>
              </Link>

              <button 
                onClick={() => window.location.href = "/api/logout"}
                className="luxury-card text-xs px-3 py-2 rounded-lg gold-leaf-text font-bold transform hover:scale-105 hover:shadow-lg hover:text-gold-leaf-light transition-all duration-200"
                title="Sign Out"
              >
                Logout
              </button>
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