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
    <div className="relative min-h-screen executive-background">
      
      {/* Professional Navigation Header with Star Logo */}
      <DashboardHeader 
        user={user}
        teams={teams}
        onOpenModal={handleOpenModal}
      />

      {/* Executive Desk Layout */}
      <main className="relative z-10 py-4">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Executive Desk Surface - Main Workspace */}
          <div className="luxury-card rounded-2xl p-6 mb-4">
            <div className="grid lg:grid-cols-12 gap-6">
              
              {/* Left Desk Area - Learning Path & Next Steps */}
              <div className="lg:col-span-3 space-y-4">
                {/* Learning Path Preview */}
                <div className="luxury-card rounded-xl p-4 wood-accent">
                  <h3 className="text-lg font-bold gold-leaf-text mb-3">Learning Path</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 p-2 luxury-card rounded-lg">
                      <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                      <span className="text-sm executive-text font-medium">NORTH (Sense)</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 opacity-60">
                      <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                      <span className="text-sm executive-text">EAST (Connect)</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 opacity-60">
                      <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                      <span className="text-sm executive-text">SOUTH (Reflect)</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 opacity-60">
                      <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                      <span className="text-sm executive-text">WEST (Act)</span>
                    </div>
                  </div>
                </div>

                {/* Next Module Recommendation */}
                <div className="luxury-card rounded-xl p-4">
                  <h4 className="text-base font-bold gold-leaf-text mb-2">Next Steps</h4>
                  <p className="text-sm executive-text mb-3">Start with Module 1.1</p>
                  <div className="text-xs text-text-wood mb-2">Estimated: 15 minutes</div>
                  <Link href="/units">
                    <button className="executive-button w-full px-4 py-2 rounded-lg text-sm font-bold">
                      BEGIN LEARNING
                    </button>
                  </Link>
                </div>

                {/* Learning Goals */}
                <div className="luxury-card rounded-xl p-4">
                  <h4 className="text-base font-bold gold-leaf-text mb-2">Weekly Goal</h4>
                  <div className="text-sm executive-text mb-2">Complete 3 modules</div>
                  <div className="wood-accent rounded-full h-2 border border-gold-leaf">
                    <div className="bg-gold-leaf h-2 rounded-full" style={{width: '0%'}}></div>
                  </div>
                  <div className="text-xs text-text-wood mt-1">0 of 3 completed</div>
                </div>
              </div>

              {/* Center Desk Area - Main Journey Display */}
              <div className="lg:col-span-6 text-center">
                {/* Executive Title Header */}
                <div className="mb-4">
                  <h1 className="font-display text-2xl font-bold gold-leaf-text mb-2">Leadership Journey</h1>
                  <p className="text-base executive-text">Navigate the four dimensions of inclusive leadership</p>
                </div>

                {/* Hero Star Component */}
                <div className="mb-4 flex justify-center">
                  <div className="scale-60">
                    <HeroStar />
                  </div>
                </div>

                {/* Progress Overview */}
                <div className="luxury-card rounded-xl p-4 wood-accent mb-4">
                  <div className="grid grid-cols-3 gap-3 text-center mb-3">
                    <div className="luxury-card p-3 rounded-lg">
                      <div className="text-xl font-bold gold-leaf-text">0</div>
                      <div className="text-xs executive-text">Completed</div>
                    </div>
                    <div className="luxury-card p-3 rounded-lg">
                      <div className="text-xl font-bold gold-leaf-text">{units.length * 8}</div>
                      <div className="text-xs executive-text">Total</div>
                    </div>
                    <div className="luxury-card p-3 rounded-lg">
                      <div className="text-xl font-bold gold-leaf-text">0%</div>
                      <div className="text-xs executive-text">Progress</div>
                    </div>
                  </div>
                  <div className="wood-accent rounded-full h-2 border border-gold-leaf cursor-pointer" 
                       onClick={() => handleOpenModal('microObjectives')}
                       title="Click for detailed progress">
                    <div className="bg-gradient-to-r from-gold-leaf via-gold-leaf-light to-gold-leaf h-2 rounded-full" style={{width: '0%'}}></div>
                  </div>
                </div>

                {/* Quick Access Actions */}
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => handleOpenModal('microObjectives')}
                    className="executive-button px-4 py-2 rounded-lg flex items-center gap-2 justify-center"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span className="font-semibold text-sm">Objectives</span>
                  </button>
                  <button 
                    onClick={() => handleOpenModal('socialShare')}
                    className="executive-button px-4 py-2 rounded-lg flex items-center gap-2 justify-center"
                  >
                    <Share2 className="w-4 h-4" />
                    <span className="font-semibold text-sm">Share</span>
                  </button>
                </div>
              </div>

              {/* Right Desk Area - Activity & Tools */}
              <div className="lg:col-span-3 space-y-4">
                {/* Achievement Milestones */}
                <div className="luxury-card rounded-xl p-4">
                  <h4 className="text-base font-bold gold-leaf-text mb-3">Achievements</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 p-2 opacity-40">
                      <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center">
                        <span className="text-xs">🌟</span>
                      </div>
                      <span className="text-xs executive-text">First Module</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 opacity-40">
                      <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center">
                        <span className="text-xs">🎯</span>
                      </div>
                      <span className="text-xs executive-text">Unit Complete</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 opacity-40">
                      <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center">
                        <span className="text-xs">👑</span>
                      </div>
                      <span className="text-xs executive-text">Leadership Pro</span>
                    </div>
                  </div>
                </div>

                {/* Recent Activity Feed */}
                <div className="luxury-card rounded-xl p-4">
                  <h4 className="text-base font-bold gold-leaf-text mb-3">Recent Activity</h4>
                  <div className="space-y-2">
                    <div className="text-xs text-text-wood">
                      No recent activity.
                    </div>
                    <div className="text-xs text-text-wood opacity-60">
                      Start your first module to see updates here.
                    </div>
                  </div>
                </div>

                {/* Quick Tools */}
                <div className="luxury-card rounded-xl p-4">
                  <h4 className="text-base font-bold gold-leaf-text mb-3">Quick Tools</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => handleOpenModal('sensoryLessons')}
                      className="executive-button p-2 rounded-lg flex flex-col items-center gap-1"
                    >
                      <Brain className="w-4 h-4" />
                      <span className="text-xs">Focus</span>
                    </button>
                    <button 
                      className="executive-button p-2 rounded-lg flex flex-col items-center gap-1"
                      title="Bookmarks (Coming Soon)"
                    >
                      <Heart className="w-4 h-4" />
                      <span className="text-xs">Saved</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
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