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
      className="relative z-30 backdrop-blur-xl bg-surface-overlay border-b border-border-accent"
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
            <h2 className="font-display text-heading-3 gradient-text">Inclusive Leadership</h2>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Team Status */}
            {teams.length > 0 ? (
              <div className="hidden md:flex items-center space-x-3">
                <div className="bg-surface-tertiary px-3 py-1.5 rounded-lg border border-border-primary">
                  <span className="text-caption text-text-tertiary">Team</span>
                  <span className="text-body-small text-brand-gold font-semibold ml-2">{teams[0].code}</span>
                </div>
                <div className="flex -space-x-1.5">
                  <div className="w-7 h-7 bg-brand-success rounded-full border-2 border-surface-primary shadow-sm"></div>
                  <div className="w-7 h-7 bg-brand-accent rounded-full border-2 border-surface-primary shadow-sm"></div>
                  <div className="w-7 h-7 bg-brand-info rounded-full border-2 border-surface-primary shadow-sm"></div>
                </div>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-3">
                <div className="bg-surface-tertiary px-3 py-1.5 rounded-lg border border-border-primary">
                  <span className="text-caption text-text-tertiary">Learning</span>
                  <span className="text-body-small text-brand-info font-semibold ml-2">Individual</span>
                </div>
              </div>
            )}

            {/* Navigation Actions */}
            <div className="flex items-center space-x-2">
              {/* Team Management */}
              <button
                onClick={() => setShowCreateTeam(true)}
                className="nav-action-btn flex items-center gap-1 px-2 py-1.5 text-xs"
                title="Create Team"
              >
                <UserPlus className="h-4 w-4" />
                <span className="hidden sm:inline">Create</span>
              </button>
              
              <button
                onClick={() => setShowJoinTeam(true)}
                className="nav-action-btn flex items-center gap-1 px-2 py-1.5 text-xs"
                title="Join Team"
              >
                <UserCheck className="h-4 w-4" />
                <span className="hidden sm:inline">Join</span>
              </button>
              
              <div className="w-px h-4 bg-border-primary mx-1"></div>
              
              <Link href="/analytics">
                <button className="nav-action-btn" title="Analytics">
                  <BarChart3 className="h-5 w-5" />
                </button>
              </Link>

              <button 
                onClick={() => onOpenModal('accessibility')}
                className="nav-action-btn"
                title="Accessibility"
              >
                <Eye className="h-5 w-5" />
              </button>

              <button 
                onClick={() => onOpenModal('sensoryLessons')}
                className="nav-action-btn"
                title="Sensory Lessons"
              >
                <Brain className="h-5 w-5" />
              </button>

              <button 
                onClick={() => onOpenModal('microObjectives')}
                className="nav-action-btn"
                title="Learning Objectives"
              >
                <BookOpen className="h-5 w-5" />
              </button>

              <button 
                onClick={() => onOpenModal('socialShare')}
                className="nav-action-btn"
                title="Share"
              >
                <Share2 className="h-5 w-5" />
              </button>

              <button 
                onClick={() => onOpenModal('notifications')}
                className="nav-action-btn relative"
                title="Notifications"
              >
                <Bell className="h-5 w-5" />
                <span className="notification-badge">2</span>
              </button>
            </div>

            {/* User Profile */}
            <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-border-primary">
              <Link href="/profile">
                <button className="flex items-center space-x-3 hover:bg-surface-tertiary rounded-lg p-2 transition-all group">
                  <div className="w-9 h-9 bg-gradient-to-br from-brand-gold to-brand-gold-dark rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                    <span className="text-brand-navy font-semibold text-sm">{userInitials}</span>
                  </div>
                  <div className="hidden lg:block text-left">
                    <div className="text-body-small font-semibold text-text-primary">
                      {user?.firstName} {user?.lastName}
                    </div>
                    <div className="text-caption text-text-tertiary">View Profile</div>
                  </div>
                </button>
              </Link>

              <button 
                onClick={() => window.location.href = "/api/logout"}
                className="themed-btn-ghost text-caption px-3 py-2"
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