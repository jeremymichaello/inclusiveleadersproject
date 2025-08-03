import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { BookOpen, Eye, Share2, Brain, BarChart3, Bell, Compass, Target, Heart, Lightbulb, TrendingUp, AlertTriangle, ChevronLeft, ChevronRight, TrendingUp as TrendingUpIcon, BarChart, PieChart, Activity } from "lucide-react";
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
  const [currentSlide, setCurrentSlide] = useState(0);
  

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

  const { data: leadershipProfile } = useQuery<{
    id: string;
    profileType: string;
    strengths: string[];
    communicationStyle: string;
    traits: string[];
    leadershipPhilosophy: string;
    growthAreas: string[];
    stressResponses: string[];
    updatedAt: string;
  }>({
    queryKey: ["/api/profile/leadership"],
    retry: false,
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
          {/* Main Title Section */}
          <div className="text-center mb-3">
          </div>

          {/* Leadership Profile Horizontal Slider */}
          <div className="relative mb-4">
            {leadershipProfile && (
              <div className="flex items-center justify-center gap-4 mb-4">
                <button 
                  onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
                  className="luxury-card w-8 h-8 rounded-full flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
                  disabled={currentSlide === 0}
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                </button>
                
                <div className="flex space-x-2">
                  {[0, 1, 2, 3, 4].map((index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-200 ${
                        currentSlide === index 
                          ? 'bg-gold-leaf shadow-lg' 
                          : 'bg-surface-tertiary hover:bg-gold-leaf/50'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>

                <button 
                  onClick={() => setCurrentSlide((prev) => Math.min(4, prev + 1))}
                  className="luxury-card w-8 h-8 rounded-full flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
                  disabled={currentSlide === 4}
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                </button>
              </div>
            )}

            <div className="overflow-hidden rounded-lg">
              <div 
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {leadershipProfile ? (
                  <>
                    {/* Slide 1: Profile Overview */}
                    <div className="w-full flex-shrink-0">
                      <div className="luxury-card p-4 rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-gold-leaf to-gold-leaf-light rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-xs font-bold text-surface-primary">{userInitials}</span>
                          </div>
                          <div>
                            <h3 className="font-bold text-sm executive-text">{leadershipProfile.profileType} Leader</h3>
                            <div className="flex items-center gap-1">
                              <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                              <span className="text-xs text-surface-secondary">Profile Active</span>
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center gap-1">
                            <Target className="w-3 h-3 text-gold-leaf" />
                            <span className="executive-text">{leadershipProfile.strengths?.length || 0} Strengths</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="w-3 h-3 text-blue-400" />
                            <span className="executive-text">{leadershipProfile.growthAreas?.length || 0} Growth Areas</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className="w-3 h-3 text-red-400" />
                            <span className="executive-text">{leadershipProfile.communicationStyle || 'Unknown'}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-orange-400" />
                            <span className="executive-text">{leadershipProfile.stressResponses?.length || 0} Stress Patterns</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Slide 2: Strengths */}
                    <div className="w-full flex-shrink-0">
                      <div className="luxury-card p-4 rounded-lg">
                        <div className="flex items-center gap-2 mb-3">
                          <Target className="w-4 h-4 text-gold-leaf" />
                          <h3 className="font-bold text-sm executive-text">Core Strengths</h3>
                        </div>
                        <div className="space-y-2">
                          {(leadershipProfile.strengths || []).slice(0, 3).map((strength, index) => (
                            <div key={index} className="flex items-center gap-2 text-xs">
                              <div className="w-1 h-1 bg-gold-leaf rounded-full"></div>
                              <span className="executive-text">{strength}</span>
                            </div>
                          ))}
                        </div>
                        {(leadershipProfile.strengths?.length || 0) > 3 && (
                          <div className="mt-2 text-xs text-surface-secondary">
                            +{(leadershipProfile.strengths?.length || 0) - 3} more strengths
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Slide 3: Communication Style */}
                    <div className="w-full flex-shrink-0">
                      <div className="luxury-card p-4 rounded-lg">
                        <div className="flex items-center gap-2 mb-3">
                          <Heart className="w-4 h-4 text-red-400" />
                          <h3 className="font-bold text-sm executive-text">Communication Style</h3>
                        </div>
                        <div className="text-center">
                          <div className="inline-flex px-3 py-1 rounded-full bg-gradient-to-r from-red-100 to-pink-100 border border-red-200 mb-2">
                            <span className="text-xs font-medium text-red-800">{leadershipProfile.communicationStyle}</span>
                          </div>
                          <div className="text-xs text-surface-secondary">
                            Your primary communication approach
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Slide 4: Growth Areas */}
                    <div className="w-full flex-shrink-0">
                      <div className="luxury-card p-4 rounded-lg">
                        <div className="flex items-center gap-2 mb-3">
                          <TrendingUp className="w-4 h-4 text-blue-400" />
                          <h3 className="font-bold text-sm executive-text">Growth Opportunities</h3>
                        </div>
                        <div className="space-y-2">
                          {(leadershipProfile.growthAreas || []).slice(0, 3).map((area, index) => (
                            <div key={index} className="flex items-center gap-2 text-xs">
                              <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                              <span className="executive-text">{area}</span>
                            </div>
                          ))}
                        </div>
                        {(leadershipProfile.growthAreas?.length || 0) > 3 && (
                          <div className="mt-2 text-xs text-surface-secondary">
                            +{(leadershipProfile.growthAreas?.length || 0) - 3} more areas
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Slide 5: Leadership Philosophy */}
                    <div className="w-full flex-shrink-0">
                      <div className="luxury-card p-4 rounded-lg">
                        <div className="flex items-center gap-2 mb-3">
                          <Lightbulb className="w-4 h-4 text-yellow-400" />
                          <h3 className="font-bold text-sm executive-text">Leadership Philosophy</h3>
                        </div>
                        <div className="text-xs executive-text leading-relaxed">
                          {leadershipProfile.leadershipPhilosophy || 'Your personal leadership philosophy will be developed through the program.'}
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="w-full flex-shrink-0">
                    <div className="luxury-card p-4 rounded-lg text-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-gold-leaf to-gold-leaf-light rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-lg font-bold text-surface-primary">{userInitials}</span>
                      </div>
                      <h3 className="font-bold text-sm executive-text mb-2">Welcome to Your Leadership Journey</h3>
                      <p className="text-xs text-surface-secondary mb-3">
                        Complete your leadership assessment to unlock personalized insights and recommendations.
                      </p>
                      <Link href="/profile/leadership">
                        <button className="luxury-card px-3 py-1 rounded text-xs font-medium gold-leaf-text hover:bg-gold-leaf hover:text-surface-primary transition-all duration-200">
                          Take Assessment
                        </button>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </main>
      {/* Window Sill - Primary Actions with Progress Stats, Status & Tools */}
      <div className="bottom-0 left-0 right-0 bg-gradient-to-b from-amber-100 to-amber-200 border-t-8 border-amber-900 shadow-[0_-6px_12px_rgba(0,0,0,0.3),0_2px_4px_rgba(139,69,19,0.2),inset_0_-1px_0_rgba(255,255,255,0.4)] relative before:absolute before:top-0 before:left-0 before:right-0 before:h-2 before:bg-gradient-to-b before:from-amber-700 before:to-amber-800 before:shadow-[0_-4px_8px_rgba(0,0,0,0.4)] z-40 mt-[0px] mb-[0px]">
        <div className="max-w-3xl mx-auto px-2 pt-2 pb-1">
          <div className="flex items-center justify-between">
              <Link href="/units">
                <button className="luxury-card h-8 px-3 rounded flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group">
                  <BookOpen className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                  <span className="font-semibold text-xs gold-leaf-text group-hover:text-gold-leaf-light transition-colors ml-1">Start Learning</span>
                </button>
              </Link>
              
              <button 
                onClick={() => handleOpenModal('microObjectives')}
                className="luxury-card h-8 px-3 rounded flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
              >
                <Eye className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                <span className="font-semibold text-xs gold-leaf-text group-hover:text-gold-leaf-light transition-colors ml-1">View Objectives</span>
              </button>

              <div className="luxury-card h-8 px-3 rounded flex items-center justify-center shadow-medium hover:shadow-elevated transition-all duration-200">
                <span className="text-sm font-bold gold-leaf-text">0</span>
                <span className="text-xs executive-text opacity-80 ml-1">Completed</span>
              </div>

              <div className="luxury-card h-8 px-3 rounded flex items-center justify-center shadow-medium hover:shadow-elevated transition-all duration-200">
                <span className="text-sm font-bold gold-leaf-text">{units.length * 8}</span>
                <span className="text-xs executive-text opacity-80 ml-1">Total</span>
              </div>

              {teams.length === 0 && (
                <div className="luxury-card h-8 px-3 rounded flex items-center justify-center shadow-medium hover:shadow-elevated transition-all duration-200">
                  <div className="w-1 h-1 bg-gold-leaf rounded-full shadow-lg"></div>
                  <span className="text-xs gold-leaf-text font-bold ml-1">Individual</span>
                </div>
              )}

              <Link href="/analytics">
                <button className="luxury-card h-8 w-8 rounded flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group" title="Analytics">
                  <BarChart3 className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                </button>
              </Link>
              
              <button 
                onClick={() => handleOpenModal('socialShare')}
                className="luxury-card h-8 w-8 rounded flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
                title="Share"
              >
                <Share2 className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
              </button>
              
              <button 
                onClick={() => handleOpenModal('sensoryLessons')}
                className="luxury-card h-8 w-8 rounded flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
                title="Focus"
              >
                <Brain className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
              </button>
              
              <button 
                onClick={() => handleOpenModal('accessibility')}
                className="luxury-card h-8 w-8 rounded flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
                title="Access"
              >
                <Eye className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
              </button>
              
              <button 
                onClick={() => handleOpenModal('notifications')}
                className="luxury-card h-8 w-8 rounded flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group relative"
                title="Notifications"
              >
                <Bell className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center border border-surface-primary shadow-lg">2</span>
              </button>
          </div>
        </div>
      </div>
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