import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { BookOpen, Eye, Share2, Bell, ChevronLeft, ChevronRight, Brain, BarChart3, Compass, Sun, Users, Star } from "lucide-react";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import AccessibilityMenu from "@/components/accessibility-menu";
import SocialMediaShare from "@/components/social-media-share";
import SensoryRegulationLessons from "@/components/sensory-regulation-lessons";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import LeadershipAssessment from "@/components/leadership-assessment";


import UnitNavigationSection from "@/components/unit-navigation-section";
import CompassParticles from "@/components/compass-particles";
import compassRoseImage from '@assets/image_1754383520211.png';
import northNameplate from '@assets/image_1754357215697.png';
import eastNameplate from '@assets/image_1754358300549.png';
import southNameplate from '@assets/image_1754358352193.png';
import westNameplate from '@assets/image_1754358209430.png';

import TeamCodeModal from "@/components/team-code-modal";

import { User, Team } from '@/types/dashboard';
import { Unit } from '@shared/schema';

export default function Dashboard() {
  const { user, isLoading } = useAuth() as { user: User | null; isLoading: boolean };
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [isAccessibilityMenuOpen, setIsAccessibilityMenuOpen] = useState(false);
  const [isSocialShareOpen, setIsSocialShareOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSensoryLessonsOpen, setIsSensoryLessonsOpen] = useState(false);
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [showRetakeConfirmation, setShowRetakeConfirmation] = useState(false);

  const [showJoinTeam, setShowJoinTeam] = useState(false);
  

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
      case 'socialShare':
        setIsSocialShareOpen(true);
        break;
      case 'notifications':
        setIsNotificationsOpen(true);
        break;
    }
  };


  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#1a0f08' }}>
      {/* Leather Book Side Panels */}
      <div className="leather-book-left"></div>
      <div className="leather-book-right"></div>
      
      {/* Book Cover Container */}
      <div className="book-cover-container flex flex-col">
        {/* Professional Navigation Header with Star Logo */}
        <DashboardHeader 
          user={user}
          teams={teams}
          onOpenModal={handleOpenModal}
        />

        {/* Main Content Area with Hero Star */}
        <div className="flex-1 flex items-center justify-center min-h-[700px] relative z-10">
          <div className="relative w-full max-w-4xl mx-auto">
            {/* Center - Compass Rose Star */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <img 
                src={compassRoseImage} 
                alt="SSD Compass Rose" 
                className="w-[600px] h-[600px] object-contain"
                style={{
                  backgroundColor: 'transparent'
                }}
              />
            </div>
            
            {/* NORTH - Positioned at the tip of the north star point */}
            <div className="absolute top-[5%] left-1/2 transform -translate-x-1/2 z-20">
              <div className="w-52 h-24">
                <Link href="/unit/north">
                  <button
                    type="button"
                    className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg hover:scale-105 hover:shadow-lg"
                  >
                    <img 
                      src={northNameplate} 
                      alt="NORTH - Sense" 
                      className="absolute inset-0 w-full h-full object-contain rounded-lg"
                      style={{
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8)) brightness(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>
            
            {/* EAST - Positioned at the tip of the east star point */}
            <div className="absolute right-[5%] top-1/2 transform -translate-y-1/2 z-20">
              <div className="w-52 h-24">
                <Link href="/unit/east">
                  <button
                    type="button"
                    className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg hover:scale-105 hover:shadow-lg"
                  >
                    <img 
                      src={eastNameplate} 
                      alt="EAST - Track" 
                      className="absolute inset-0 w-full h-full object-contain rounded-lg"
                      style={{
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8)) brightness(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>
            
            {/* SOUTH - Positioned at the tip of the south star point */}
            <div className="absolute bottom-[5%] left-1/2 transform -translate-x-1/2 z-20">
              <div className="w-52 h-24">
                <Link href="/unit/south">
                  <button
                    type="button"
                    className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg hover:scale-105 hover:shadow-lg"
                  >
                    <img 
                      src={southNameplate} 
                      alt="SOUTH - Align" 
                      className="absolute inset-0 w-full h-full object-contain rounded-lg"
                      style={{
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8)) brightness(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>
            
            {/* WEST - Positioned at the tip of the west star point */}
            <div className="absolute left-[5%] top-1/2 transform -translate-y-1/2 z-20">
              <div className="w-52 h-24">
                <Link href="/unit/west">
                  <button
                    type="button"
                    className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg hover:scale-105 hover:shadow-lg"
                  >
                    <img 
                      src={westNameplate} 
                      alt="WEST - Repair, Restore, Rejoice" 
                      className="absolute inset-0 w-full h-full object-contain rounded-lg"
                      style={{
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8)) brightness(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      
      {/* Leather Book Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 leather-book-bottom z-50 py-4">
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="flex items-center justify-evenly gap-1 sm:gap-2 flex-wrap">
            <button
              onClick={() => setShowJoinTeam(true)}
              className="leather-button h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group whitespace-nowrap flex-shrink-0"
            >
              <span className="font-semibold text-xs sm:text-sm text-yellow-200 group-hover:text-yellow-100 transition-colors">Join</span>
            </button>
            
            <button 
              onClick={() => window.location.href = "/api/logout"}
              className="leather-button h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group whitespace-nowrap flex-shrink-0"
            >
              <span className="font-semibold text-xs sm:text-sm text-yellow-200 group-hover:text-yellow-100 transition-colors">Logout</span>
            </button>
            
            <Link href="/analytics">
              <button className="leather-button h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group whitespace-nowrap flex-shrink-0">
                <BarChart3 className="w-3 h-3 text-yellow-300 group-hover:text-yellow-100 transition-colors" />
                <span className="font-semibold text-xs sm:text-sm text-yellow-200 group-hover:text-yellow-100 transition-colors ml-1 hidden sm:inline">Analytics</span>
              </button>
            </Link>
            
            <button 
              onClick={() => handleOpenModal('socialShare')}
              className="leather-button h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group whitespace-nowrap flex-shrink-0"
            >
              <Share2 className="w-3 h-3 text-yellow-300 group-hover:text-yellow-100 transition-colors" />
              <span className="font-semibold text-xs sm:text-sm text-yellow-200 group-hover:text-yellow-100 transition-colors ml-1 hidden sm:inline">Share</span>
            </button>
            
            <button 
              onClick={() => handleOpenModal('sensoryLessons')}
              className="leather-button h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group whitespace-nowrap flex-shrink-0"
            >
              <Brain className="w-3 h-3 text-yellow-300 group-hover:text-yellow-100 transition-colors" />
              <span className="font-semibold text-xs sm:text-sm text-yellow-200 group-hover:text-yellow-100 transition-colors ml-1 hidden sm:inline">Mindfulness</span>
            </button>
            
            <button 
              onClick={() => handleOpenModal('accessibility')}
              className="leather-button h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group whitespace-nowrap flex-shrink-0"
            >
              <Eye className="w-3 h-3 text-yellow-300 group-hover:text-yellow-100 transition-colors" />
              <span className="font-semibold text-xs sm:text-sm text-yellow-200 group-hover:text-yellow-100 transition-colors ml-1 hidden sm:inline">Accessibility</span>
            </button>
            
            <button 
              onClick={() => handleOpenModal('notifications')}
              className="leather-button h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group relative whitespace-nowrap flex-shrink-0"
              title="Notifications"
            >
              <Bell className="w-3 h-3 text-yellow-300 group-hover:text-yellow-100 transition-colors" />
              <span className="font-semibold text-xs sm:text-sm text-yellow-200 group-hover:text-yellow-100 transition-colors ml-1 hidden sm:inline">Notifications</span>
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
        teamName={teams?.length > 0 ? teams[0]?.name : "Your Team"}
        isOpen={isSocialShareOpen}
        onClose={() => setIsSocialShareOpen(false)}
      />
      {/* Sensory Regulation Lessons */}
      <SensoryRegulationLessons 
        isOpen={isSensoryLessonsOpen}
        onClose={() => setIsSensoryLessonsOpen(false)}
        currentStressLevel="medium"
      />
      {/* Notifications Panel */}
      {isNotificationsOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-end p-4">
          <div className="w-full max-w-md bg-gray-900 border border-gray-700 rounded-lg mt-16 mr-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gold-leaf">Notifications</h2>
                <button 
                  onClick={() => setIsNotificationsOpen(false)}
                  className="text-gray-400 hover:text-orange-400 text-xl font-bold transition-colors rounded-full p-2 hover:bg-gray-800 flex-shrink-0"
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
                <button className="w-full text-center text-sm text-orange-400 hover:text-orange-300 transition-colors rounded-lg px-4 py-2 hover:bg-gray-800 whitespace-nowrap">
                  View All Notifications
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Leadership Assessment Modal */}
      {isAssessmentOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl border border-gold-leaf/20">
            <LeadershipAssessment
              onComplete={() => {
                setIsAssessmentOpen(false);
                toast({
                  title: "Assessment Complete!",
                  description: "Your leadership profile has been updated.",
                });
                // Refresh the leadership profile data
                queryClient.invalidateQueries({ queryKey: ["/api/profile/leadership"] });
              }}
              onCancel={() => setIsAssessmentOpen(false)}
            />
          </div>
        </div>
      )}
      {/* Retake Confirmation Dialog */}
      {showRetakeConfirmation && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-lg p-6 w-full max-w-md shadow-2xl border border-gold-leaf/20">
            <h3 className="text-lg font-semibold text-gold-leaf mb-3">Retake Leadership Assessment?</h3>
            <p className="text-sm text-gray-300 mb-6">
              Taking the assessment again will update your current leadership profile. Your previous results will be saved in your assessment history.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowRetakeConfirmation(false)}
                className="px-4 py-2 text-sm bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
        {/* Team Code Modal for Join functionality */}
        <TeamCodeModal 
          isOpen={showJoinTeam} 
          onClose={() => setShowJoinTeam(false)}
        />
      </div>
    </div>
  );
}