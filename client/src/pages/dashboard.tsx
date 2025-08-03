import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Bell, Users, BookOpen, Eye, Share2, BarChart3, Heart, Brain } from "lucide-react";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import UnitCard from "@/components/unit-card";
import AchievementBadge from "@/components/achievement-badge";
import AccessibilityMenu from "@/components/accessibility-menu";
import EmojiReactions from "@/components/emoji-reactions";
import SocialMediaShare from "@/components/social-media-share";
import SensoryRegulationLessons from "@/components/sensory-regulation-lessons";
import MicroLearningObjectives from "@/components/micro-learning-objectives";
import Starfield from "@/components/starfield";
import ProgressOverview from "@/components/dashboard/ProgressOverview";
import HeroStar from "@/components/dashboard/HeroStar";
import LearningUnits from "@/components/dashboard/LearningUnits";
import TeamCollaboration from "@/components/dashboard/TeamCollaboration";

import { User, Team, Unit } from '@/types/dashboard';

export default function Dashboard() {
  const { user, isLoading } = useAuth() as { user: User | null; isLoading: boolean };
  const { toast } = useToast();
  const [location, setLocation] = useLocation();
  
  // Check if user chose individual learning
  const isIndividualLearning = new URLSearchParams(window.location.search).get('individual') === 'true';
  const [isAccessibilityMenuOpen, setIsAccessibilityMenuOpen] = useState(false);
  const [isSocialShareOpen, setIsSocialShareOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSensoryLessonsOpen, setIsSensoryLessonsOpen] = useState(false);
  const [isMicroObjectivesOpen, setIsMicroObjectivesOpen] = useState(false);

  const { data: units = [] } = useQuery<Unit[]>({
    queryKey: ["/api/units"],
    retry: false,
  });

  const { data: teams = [] } = useQuery<Team[]>({
    queryKey: ["/api/teams/my"],
    retry: false,
    meta: {
      onError: (error: Error) => {
        if (isUnauthorizedError(error)) {
          toast({
            title: "Unauthorized",
            description: "You are logged out. Logging in again...",
            variant: "destructive",
          });
          setTimeout(() => {
            window.location.href = "/api/login";
          }, 500);
          return;
        }
      }
    }
  });

  // Redirect to team setup if user has no teams (unless they chose individual learning)
  useEffect(() => {
    if (teams.length === 0 && !isIndividualLearning) {
      setLocation("/team-setup");
    }
  }, [teams.length, setLocation, isIndividualLearning]);

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !user) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [user, isLoading, toast]);

  if (isLoading || !user || (teams.length === 0 && !isIndividualLearning)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-400"></div>
      </div>
    );
  }

  const userInitials = user?.firstName && user?.lastName 
    ? `${user.firstName[0]}${user.lastName[0]}`
    : user?.email?.[0]?.toUpperCase() || "U";

  return (
    <div className="relative min-h-screen">
      <Starfield />
      
      {/* Professional Navigation Header */}
      <nav 
        id="navigation"
        className="relative z-30 backdrop-blur-xl bg-surface-overlay border-b border-border-accent"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-gold to-brand-gold-dark rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-lg font-bold text-brand-navy">ILP</span>
              </div>
              <h2 className="font-display text-heading-3 gradient-text">Inclusive Leadership</h2>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Professional Team Status */}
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

              {/* Professional Navigation Actions */}
              <div className="flex items-center space-x-2">
                <Link href="/analytics">
                  <button className="nav-action-btn" title="Analytics">
                    <BarChart3 className="h-5 w-5" />
                  </button>
                </Link>

                <button 
                  onClick={() => setIsAccessibilityMenuOpen(true)}
                  className="nav-action-btn"
                  aria-label="Open accessibility options"
                  title="Accessibility"
                >
                  <Eye className="h-5 w-5" />
                </button>

                <button 
                  onClick={() => setIsSensoryLessonsOpen(true)}
                  className="nav-action-btn"
                  aria-label="Open sensory regulation lessons"
                  title="Sensory Lessons"
                >
                  <Brain className="h-5 w-5" />
                </button>

                <button 
                  onClick={() => setIsMicroObjectivesOpen(true)}
                  className="nav-action-btn"
                  aria-label="View learning objectives"
                  title="Learning Objectives"
                >
                  <BookOpen className="h-5 w-5" />
                </button>

                <button 
                  onClick={() => setIsSocialShareOpen(true)}
                  className="nav-action-btn"
                  title="Share"
                >
                  <Share2 className="h-5 w-5" />
                </button>

                <button 
                  onClick={() => setIsNotificationsOpen(true)}
                  className="nav-action-btn relative"
                  title="Notifications"
                >
                  <Bell className="h-5 w-5" />
                  <span className="notification-badge">2</span>
                </button>
              </div>

              <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-border-primary">
                {/* Professional User Menu */}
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

                {/* Professional Logout */}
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
      </nav>

      {/* Professional Progress Overview */}
      <ProgressOverview 
        progressData={{
          overall: 23,
          modulesCompleted: 7,
          totalModules: 32,
          currentStreak: 5,
          totalTimeSpent: 240
        }}
        teams={teams}
      />

      {/* Professional Hero Star Section */}
      <HeroStar />

      {/* Learning Units */}
      <LearningUnits units={units} />

      {/* Professional Team Collaboration Section */}
      <TeamCollaboration 
        teams={teams}
        user={user}
        userInitials={userInitials}
      />

      {/* Accessibility Menu */}
      <AccessibilityMenu 
        isOpen={isAccessibilityMenuOpen} 
        onClose={() => setIsAccessibilityMenuOpen(false)} 
      />
      
      {/* Social Media Share */}
      <SocialMediaShare 
        moduleTitle="Module 1.3: Contextual Embedding"
        unitName="NORTH (Sense)"
        teamName={teams.length > 0 ? teams[0].name : "Your Team"}
        isOpen={isSocialShareOpen}
        onClose={() => setIsSocialShareOpen(false)}
      />
      
      {/* Sensory Regulation Lessons */}
      <SensoryRegulationLessons 
        isOpen={isSensoryLessonsOpen}
        onClose={() => setIsSensoryLessonsOpen(false)}
        currentStressLevel="medium"
      />
      
      {/* Micro Learning Objectives Modal */}
      {isMicroObjectivesOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-gray-900 border border-gray-700 rounded-lg">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold gradient-text">Current Learning Objectives</h2>
                <button 
                  onClick={() => setIsMicroObjectivesOpen(false)}
                  className="text-gray-400 hover:text-orange-400 text-xl font-bold transition-colors"
                  aria-label="Close objectives view"
                >
                  ✕
                </button>
              </div>
              <MicroLearningObjectives moduleId="current" unitId="north" />
            </div>
          </div>
        </div>
      )}
      
      {/* Notifications Panel */}
      {isNotificationsOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-end p-4">
          <div className="w-full max-w-md bg-gray-900 border border-gray-700 rounded-lg mt-16 mr-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold gradient-text">Notifications</h2>
                <button 
                  onClick={() => setIsNotificationsOpen(false)}
                  className="text-gray-400 hover:text-orange-400 text-xl font-bold transition-colors"
                  aria-label="Close notifications"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h3 className="font-medium text-gray-200">Team Update</h3>
                      <p className="text-sm text-gray-400 mt-1">Sarah completed Module 1.2 - Contextual Embedding</p>
                      <span className="text-xs text-gray-500 mt-2 block">2 hours ago</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h3 className="font-medium text-gray-200">New Discussion</h3>
                      <p className="text-sm text-gray-400 mt-1">Michael started a discussion about "Leadership in Remote Teams"</p>
                      <span className="text-xs text-gray-500 mt-2 block">4 hours ago</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-700">
                <button className="w-full text-center text-sm text-orange-400 hover:text-orange-300 transition-colors">
                  View All Notifications
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}