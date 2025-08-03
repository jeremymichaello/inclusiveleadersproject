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
        <div className="flex justify-between items-center h-20">
          {/* Brand */}
          <div className="flex items-center gap-4">
            <img 
              src="https://res.cloudinary.com/do7xjiqlw/image/upload/v1752920857/STAR_o3q4pj.jpg" 
              alt="Leadership Star Logo" 
              className="w-10 h-10 rounded-xl shadow-lg object-cover"
            />
            <h2 className="font-display text-2xl gold-leaf-text">Inclusive Leadership</h2>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Team Status */}
            {teams.length > 0 ? (
              <div className="hidden md:flex items-center space-x-3">
                <div className="luxury-card px-4 py-2 rounded-lg">
                  <span className="text-sm executive-text">Team</span>
                  <span className="text-base gold-leaf-text font-bold ml-2">{teams[0].code}</span>
                </div>
                <div className="flex -space-x-1.5">
                  <div className="w-7 h-7 bg-brand-success rounded-full border-2 border-surface-primary shadow-sm"></div>
                  <div className="w-7 h-7 bg-brand-accent rounded-full border-2 border-surface-primary shadow-sm"></div>
                  <div className="w-7 h-7 bg-brand-info rounded-full border-2 border-surface-primary shadow-sm"></div>
                </div>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-3">
                <div className="luxury-card px-4 py-2 rounded-lg">
                  <span className="text-sm executive-text">Learning</span>
                  <span className="text-base gold-leaf-text font-bold ml-2">Individual</span>
                </div>
              </div>
            )}

            {/* Navigation Actions */}
            <div className="flex items-center space-x-2">
              {/* Team Management */}
              <button
                onClick={() => setShowCreateTeam(true)}
                className="executive-button flex items-center gap-2 px-3 py-2 text-sm rounded-lg"
                title="Create Team"
              >
                <UserPlus className="h-4 w-4" />
                <span className="hidden sm:inline">Create</span>
              </button>
              
              <button
                onClick={() => setShowJoinTeam(true)}
                className="executive-button flex items-center gap-2 px-3 py-2 text-sm rounded-lg"
                title="Join Team"
              >
                <UserCheck className="h-4 w-4" />
                <span className="hidden sm:inline">Join</span>
              </button>
              
              <div className="w-px h-6 wood-accent mx-2"></div>
              
              <Link href="/analytics">
                <button className="executive-button p-2 rounded-lg" title="Analytics">
                  <BarChart3 className="h-5 w-5" />
                </button>
              </Link>

              <button 
                onClick={() => onOpenModal('accessibility')}
                className="executive-button p-2 rounded-lg"
                title="Accessibility"
              >
                <Eye className="h-5 w-5" />
              </button>

              <button 
                onClick={() => onOpenModal('sensoryLessons')}
                className="executive-button p-2 rounded-lg"
                title="Sensory Lessons"
              >
                <Brain className="h-5 w-5" />
              </button>

              <button 
                onClick={() => onOpenModal('microObjectives')}
                className="executive-button p-2 rounded-lg"
                title="Learning Objectives"
              >
                <BookOpen className="h-5 w-5" />
              </button>

              <button 
                onClick={() => onOpenModal('socialShare')}
                className="executive-button p-2 rounded-lg"
                title="Share"
              >
                <Share2 className="h-5 w-5" />
              </button>

              <button 
                onClick={() => onOpenModal('notifications')}
                className="executive-button p-2 rounded-lg relative"
                title="Notifications"
              >
                <Bell className="h-5 w-5" />
                <span className="notification-badge">2</span>
              </button>
            </div>

            {/* User Profile */}
            <div className="flex items-center space-x-4 ml-6 pl-6 border-l-2 border-gold-leaf/30">
              <Link href="/profile">
                <button className="executive-button flex items-center space-x-3 rounded-xl p-3 group">
                  <div className="w-10 h-10 bg-gradient-to-br from-gold-leaf to-gold-leaf-dark rounded-xl flex items-center justify-center shadow-xl">
                    <span className="text-leather-dark font-bold text-base">{userInitials}</span>
                  </div>
                  <div className="hidden lg:block text-left">
                    <div className="text-base font-bold executive-text">
                      {user?.firstName} {user?.lastName}
                    </div>
                    <div className="text-sm text-text-wood">View Profile</div>
                  </div>
                </button>
              </Link>

              <button 
                onClick={() => window.location.href = "/api/logout"}
                className="executive-button text-sm px-4 py-2 rounded-lg"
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