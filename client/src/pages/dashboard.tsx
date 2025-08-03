import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { BookOpen, Eye, Share2, Brain, BarChart3, Bell } from "lucide-react";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import AccessibilityMenu from "@/components/accessibility-menu";
import SocialMediaShare from "@/components/social-media-share";
import SensoryRegulationLessons from "@/components/sensory-regulation-lessons";
import MicroLearningObjectives from "@/components/micro-learning-objectives";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

import { User, Team } from '@/types/dashboard';
import { Unit } from '@shared/schema';

export default function Dashboard() {
  const { user, isLoading } = useAuth() as { user: User | null; isLoading: boolean };
  const { toast } = useToast();
  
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

  // Allow all authenticated users to access dashboard directly
  // Team setup is now optional via top menu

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

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-400"></div>
      </div>
    );
  }

  const userInitials = user?.firstName && user?.lastName 
    ? `${user.firstName[0]}${user.lastName[0]}`
    : user?.email?.[0]?.toUpperCase() || "U";

  // Modal handler for header buttons
  const handleOpenModal = (modalKey: string) => {
    switch (modalKey) {
      case 'accessibility':
        setIsAccessibilityMenuOpen(true);
        break;
      case 'sensoryLessons':
        setIsSensoryLessonsOpen(true);
        break;
      case 'microObjectives':
        setIsMicroObjectivesOpen(true);
        break;
      case 'socialShare':
        setIsSocialShareOpen(true);
        break;
      case 'notifications':
        setIsNotificationsOpen(true);
        break;
    }
  };


  return (
    <div className="relative min-h-screen executive-background">
      
      {/* Professional Navigation Header with Star Logo */}
      <DashboardHeader 
        user={user}
        teams={teams}
        onOpenModal={handleOpenModal}
      />

      {/* Main Leadership Journey Display */}
      <main className="relative z-10 py-1">
        <div className="max-w-3xl mx-auto px-2">
          
          {/* Central Journey Display */}
          <div className="luxury-card rounded-xl p-2">
            
            {/* Main Title Section */}
            <div className="text-center mb-3">
              <h1 className="font-display text-xl font-bold gold-leaf-text mb-1 drop-shadow-lg">Your Leadership Journey</h1>
              <p className="text-xs executive-text opacity-90">Navigate your path through the four dimensions of inclusive leadership</p>
            </div>

            {/* Progress Overview Section */}
            <div className="luxury-card rounded-lg p-2 wood-accent shadow-elevated hover:shadow-floating transition-all duration-300">
              <h2 className="font-display text-sm font-bold gold-leaf-text text-center mb-2 drop-shadow-sm">Progress Overview</h2>
              
              <div className="grid grid-cols-2 gap-2 mb-2">
                {/* Modules Completed Card */}
                <div className="luxury-card rounded p-2 text-center transform hover:scale-105 transition-all duration-200 cursor-pointer group" 
                     onClick={() => handleOpenModal('microObjectives')}>
                  <div className="text-lg font-bold gold-leaf-text mb-0.5 group-hover:text-gold-leaf-light transition-colors">0</div>
                  <div className="text-xs executive-text group-hover:text-gold-leaf transition-colors">Completed</div>
                </div>
                
                {/* Total Modules Card */}
                <div className="luxury-card rounded p-2 text-center transform hover:scale-105 transition-all duration-200 cursor-pointer group" 
                     onClick={() => handleOpenModal('microObjectives')}>
                  <div className="text-lg font-bold gold-leaf-text mb-0.5 group-hover:text-gold-leaf-light transition-colors">{units.length * 8}</div>
                  <div className="text-xs executive-text group-hover:text-gold-leaf transition-colors">Total</div>
                </div>
              </div>

              {/* Enhanced Progress Bar */}
              <div className="relative">
                <div className="wood-accent rounded-full h-1.5 border border-gold-leaf cursor-pointer shadow-inner hover:shadow-lg transition-all duration-300" 
                     onClick={() => handleOpenModal('microObjectives')}
                     title="Click for detailed progress">
                  <div className="bg-gradient-to-r from-gold-leaf via-gold-leaf-light to-gold-leaf h-full rounded-full shadow-sm transition-all duration-700 ease-out" 
                       style={{width: '0%'}}></div>
                </div>
                <div className="absolute -top-0.5 left-0 w-1 h-1 bg-gold-leaf rounded-full shadow-lg"></div>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="grid grid-cols-2 gap-2 mt-2">
              <Link href="/units">
                <button className="luxury-card w-full px-2 py-2 rounded flex items-center gap-1 justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group">
                  <BookOpen className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                  <span className="font-semibold text-xs gold-leaf-text group-hover:text-gold-leaf-light transition-colors">Start Learning</span>
                </button>
              </Link>
              
              <button 
                onClick={() => handleOpenModal('microObjectives')}
                className="luxury-card px-2 py-2 rounded flex items-center gap-1 justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
              >
                <Eye className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                <span className="font-semibold text-xs gold-leaf-text group-hover:text-gold-leaf-light transition-colors">View Objectives</span>
              </button>
            </div>
            
            {/* Status & Tools Row */}
            <div className="flex items-center justify-between mt-2">
              {/* Individual Status Card */}
              {teams.length === 0 && (
                <div className="luxury-card px-2 py-1 rounded inline-flex items-center gap-1 shadow-medium hover:shadow-elevated transition-all duration-200">
                  <div className="w-1 h-1 bg-gold-leaf rounded-full shadow-lg"></div>
                  <span className="text-xs gold-leaf-text font-bold">Individual Learning Mode</span>
                </div>
              )}
              
              {/* Tools Icons */}
              <div className="flex items-center gap-1">
                <Link href="/analytics">
                  <button className="luxury-card w-6 h-6 rounded flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group" title="Analytics">
                    <BarChart3 className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                  </button>
                </Link>
                
                <button 
                  onClick={() => handleOpenModal('socialShare')}
                  className="luxury-card w-6 h-6 rounded flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
                  title="Share"
                >
                  <Share2 className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                </button>
                
                <button 
                  onClick={() => handleOpenModal('sensoryLessons')}
                  className="luxury-card w-6 h-6 rounded flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
                  title="Focus"
                >
                  <Brain className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                </button>
                
                <button 
                  onClick={() => handleOpenModal('accessibility')}
                  className="luxury-card w-6 h-6 rounded flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
                  title="Access"
                >
                  <Eye className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                </button>
                
                <button 
                  onClick={() => handleOpenModal('notifications')}
                  className="luxury-card w-6 h-6 rounded flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group relative"
                  title="Notifications"
                >
                  <Bell className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-brand-error to-brand-warning text-white text-xs font-bold rounded-full flex items-center justify-center border border-surface-primary">2</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>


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