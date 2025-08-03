import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Bell, Users, BookOpen, Eye, Share2, BarChart3, Heart, Brain } from "lucide-react";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import AccessibilityMenu from "@/components/accessibility-menu";
import SocialMediaShare from "@/components/social-media-share";
import SensoryRegulationLessons from "@/components/sensory-regulation-lessons";
import MicroLearningObjectives from "@/components/micro-learning-objectives";
import Starfield from "@/components/starfield";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import HeroStar from "@/components/dashboard/HeroStar";
import TeamCollaboration from "@/components/dashboard/TeamCollaboration";

import { User, Team } from '@/types/dashboard';
import { Unit } from '@shared/schema';

export default function Dashboard() {
  const { user, isLoading } = useAuth() as { user: User | null; isLoading: boolean };
  const { toast } = useToast();
  const [location, setLocation] = useLocation();
  const [isIndividualLearning, setIsIndividualLearning] = useState(false);
  
  // Check for individual learning preference
  useEffect(() => {
    const individualPref = localStorage.getItem('individualLearning') === 'true';
    setIsIndividualLearning(individualPref);
  }, []);
  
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
    <div className="relative min-h-screen leather-background">
      
      {/* Professional Navigation Header with Star Logo */}
      <DashboardHeader 
        user={user}
        teams={teams}
        onOpenModal={handleOpenModal}
      />

      {/* Modern Dashboard Layout */}
      <main className="relative z-10">
        <div className="dashboard-container">
          {/* Leadership Journey Card */}
          <section className="flex justify-center">
            <div className="embossed-card rounded-2xl p-8 text-center max-w-4xl mx-auto">
              {/* Elegant Title Header */}
              <div className="mb-8">
                <h1 className="font-display text-5xl font-bold gradient-text mb-4 embossed-text">Your Leadership Journey</h1>
                <p className="text-lg text-text-secondary embossed-text">Navigate your path through the four dimensions of inclusive leadership</p>
              </div>

              {/* Hero Star Component */}
              <div className="mb-8">
                <HeroStar />
              </div>

              {/* Refined Progress Display */}
              <div className="mb-8">
                <div className="embossed-card rounded-xl p-6 border border-amber-900/30">
                  <h3 className="text-xl font-bold gradient-text mb-4 embossed-text">Progress Overview</h3>
                  <div className="grid grid-cols-2 gap-6 text-center">
                    <div className="p-4 rounded-lg bg-gradient-to-b from-amber-900/20 to-amber-950/30">
                      <div className="text-3xl font-bold text-amber-400 embossed-text mb-2">0</div>
                      <div className="text-sm text-amber-200/80 embossed-text">Modules Completed</div>
                    </div>
                    <div className="p-4 rounded-lg bg-gradient-to-b from-amber-900/20 to-amber-950/30">
                      <div className="text-3xl font-bold text-amber-400 embossed-text mb-2">{units.length * 8}</div>
                      <div className="text-sm text-amber-200/80 embossed-text">Total Modules</div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <div className="bg-amber-950/50 rounded-full h-3 border border-amber-900/40">
                      <div className="bg-gradient-to-r from-amber-500 to-amber-400 h-3 rounded-full shadow-lg" style={{width: '0%'}}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Refined Action Buttons */}
              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => handleOpenModal('microObjectives')}
                  className="embossed-card px-6 py-3 rounded-lg border border-amber-900/30 bg-gradient-to-b from-amber-900/20 to-amber-950/30 text-amber-200 hover:from-amber-800/30 hover:to-amber-900/40 transition-all duration-300 flex items-center gap-2"
                >
                  <BookOpen className="w-5 h-5" />
                  <span className="embossed-text font-medium">Current Objectives</span>
                </button>
                <button 
                  onClick={() => handleOpenModal('socialShare')}
                  className="embossed-card px-6 py-3 rounded-lg border border-amber-900/30 bg-gradient-to-b from-amber-900/20 to-amber-950/30 text-amber-200 hover:from-amber-800/30 hover:to-amber-900/40 transition-all duration-300 flex items-center gap-2"
                >
                  <Share2 className="w-5 h-5" />
                  <span className="embossed-text font-medium">Share Progress</span>
                </button>
                <button 
                  onClick={() => handleOpenModal('sensoryLessons')}
                  className="embossed-card px-6 py-3 rounded-lg border border-amber-900/30 bg-gradient-to-b from-amber-900/20 to-amber-950/30 text-amber-200 hover:from-amber-800/30 hover:to-amber-900/40 transition-all duration-300 flex items-center gap-2"
                >
                  <Brain className="w-5 h-5" />
                  <span className="embossed-text font-medium">Mindfulness</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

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