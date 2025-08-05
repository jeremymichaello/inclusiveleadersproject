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

import LeadershipAssessment from "@/components/leadership-assessment";


import UnitNavigationSection from "@/components/unit-navigation-section";
import CompassParticles from "@/components/compass-particles";
import compassRoseImage from '@assets/image_1754383520211.png';
import northNameplate from '@assets/image_1754357215697.png';
import eastNameplate from '@assets/image_1754358300549.png';
import southNameplate from '@assets/image_1754358352193.png';
import westNameplate from '@assets/image_1754358209430.png';
import inclusiveTitle from "@assets/image_1754386892618.png";
import leadersTitle from "@assets/image_1754386907341.png";
import projectTitle from "@assets/image_1754386946787.png";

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
    <div className="leather-book-container h-screen max-h-screen overflow-hidden flex flex-col">
      {/* Leather Book Spine and Binding */}
      <div className="leather-book-spine-left"></div>
      <div className="leather-book-spine-right"></div>
      
      {/* Main Book Page Container */}
      <div className="leather-book-page flex flex-col h-full overflow-hidden relative">
        
        {/* Ornate Victorian Title - Compact Header */}
        <div className="leather-title-section flex justify-center items-center py-3 z-30">
          <div className="ornate-title-images-compact flex flex-col items-center gap-0">
            <img 
              src={inclusiveTitle}
              alt="INCLUSIVE"
              className="title-image-cropped h-[45px] w-auto object-contain"
              style={{
                filter: 'drop-shadow(0 2px 6px rgba(139,69,19,0.6)) brightness(1.1) contrast(1.1)',
                clipPath: 'inset(15% 5% 15% 5%)'
              }}
            />
            <img 
              src={leadersTitle}
              alt="LEADERS"
              className="title-image-cropped h-[45px] w-auto object-contain"
              style={{
                filter: 'drop-shadow(0 2px 6px rgba(139,69,19,0.6)) brightness(1.1) contrast(1.1)',
                clipPath: 'inset(15% 5% 15% 5%)'
              }}
            />
            <img 
              src={projectTitle}
              alt="PROJECT"
              className="title-image-cropped h-[45px] w-auto object-contain"
              style={{
                filter: 'drop-shadow(0 2px 6px rgba(139,69,19,0.6)) brightness(1.1) contrast(1.1)',
                clipPath: 'inset(15% 5% 15% 5%)'
              }}
            />
          </div>
        </div>

        {/* Main Content Area with Compass - Optimized for viewport */}
        <div className="flex-1 flex items-center justify-center relative z-10 px-4 pb-4">
          <div className="relative w-full max-w-lg mx-auto aspect-square max-h-[calc(100vh-200px)]">
            {/* Center - Compass Rose Star */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <img 
                src={compassRoseImage} 
                alt="SSD Compass Rose" 
                className="w-full h-full max-w-96 max-h-96 object-contain"
                style={{
                  backgroundColor: 'transparent'
                }}
              />
            </div>
            
            {/* NORTH - Positioned at the tip of the north star point */}
            <div className="absolute top-[8%] left-1/2 transform -translate-x-1/2 z-20">
              <div className="w-28 sm:w-32 md:w-36 h-12 sm:h-14 md:h-16">
                <Link href="/unit/north">
                  <button
                    type="button"
                    className="leather-navigation-button relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-amber-400/50 focus:ring-offset-2 focus:ring-offset-amber-100 rounded-lg hover:scale-105 hover:shadow-lg"
                  >
                    <img 
                      src={northNameplate} 
                      alt="NORTH - Sense" 
                      className="absolute inset-0 w-full h-full object-contain rounded-lg"
                      style={{
                        filter: 'drop-shadow(0 3px 6px rgba(139,69,19,0.8)) brightness(1.1) contrast(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>
            
            {/* EAST - Positioned at the tip of the east star point */}
            <div className="absolute right-[8%] top-1/2 transform -translate-y-1/2 z-20">
              <div className="w-28 sm:w-32 md:w-36 h-12 sm:h-14 md:h-16">
                <Link href="/unit/east">
                  <button
                    type="button"
                    className="leather-navigation-button relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-amber-400/50 focus:ring-offset-2 focus:ring-offset-amber-100 rounded-lg hover:scale-105 hover:shadow-lg"
                  >
                    <img 
                      src={eastNameplate} 
                      alt="EAST - Track" 
                      className="absolute inset-0 w-full h-full object-contain rounded-lg"
                      style={{
                        filter: 'drop-shadow(0 3px 6px rgba(139,69,19,0.8)) brightness(1.1) contrast(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>
            
            {/* SOUTH - Positioned at the tip of the south star point */}
            <div className="absolute bottom-[8%] left-1/2 transform -translate-x-1/2 z-20">
              <div className="w-28 sm:w-32 md:w-36 h-12 sm:h-14 md:h-16">
                <Link href="/unit/south">
                  <button
                    type="button"
                    className="leather-navigation-button relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-amber-400/50 focus:ring-offset-2 focus:ring-offset-amber-100 rounded-lg hover:scale-105 hover:shadow-lg"
                  >
                    <img 
                      src={southNameplate} 
                      alt="SOUTH - Align" 
                      className="absolute inset-0 w-full h-full object-contain rounded-lg"
                      style={{
                        filter: 'drop-shadow(0 3px 6px rgba(139,69,19,0.8)) brightness(1.1) contrast(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>
            
            {/* WEST - Positioned at the tip of the west star point */}
            <div className="absolute left-[8%] top-1/2 transform -translate-y-1/2 z-20">
              <div className="w-28 sm:w-32 md:w-36 h-12 sm:h-14 md:h-16">
                <Link href="/unit/west">
                  <button
                    type="button"
                    className="leather-navigation-button relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-amber-400/50 focus:ring-offset-2 focus:ring-offset-amber-100 rounded-lg hover:scale-105 hover:shadow-lg"
                  >
                    <img 
                      src={westNameplate} 
                      alt="WEST - Repair, Restore, Rejoice" 
                      className="absolute inset-0 w-full h-full object-contain rounded-lg"
                      style={{
                        filter: 'drop-shadow(0 3px 6px rgba(139,69,19,0.8)) brightness(1.1) contrast(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      
        {/* Bottom Navigation - Leather Book Style */}
        <div className="leather-bottom-navigation absolute bottom-0 left-0 right-0 z-50 py-2">
          <div className="w-full px-6">
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <button
                onClick={() => setShowJoinTeam(true)}
                className="leather-nav-link text-sm font-medium"
              >
                Join
              </button>
              
              <button 
                onClick={() => window.location.href = "/api/logout"}
                className="leather-nav-link text-sm font-medium"
              >
                Logout
              </button>
              
              <Link href="/analytics">
                <span className="leather-nav-link text-sm font-medium cursor-pointer">
                  Analytics
                </span>
              </Link>
              
              <button 
                onClick={() => handleOpenModal('socialShare')}
                className="leather-nav-link text-sm font-medium"
              >
                Share
              </button>
              
              <button 
                onClick={() => handleOpenModal('sensoryLessons')}
                className="leather-nav-link text-sm font-medium"
              >
                Mindfulness
              </button>
              
              <button 
                onClick={() => handleOpenModal('accessibility')}
                className="leather-nav-link text-sm font-medium"
              >
                Accessibility
              </button>
              
              <button 
                onClick={() => handleOpenModal('notifications')}
                className="leather-nav-link text-sm font-medium relative"
                title="Notifications"
              >
                Notifications
                <span className="absolute -top-1 -right-2 w-2 h-2 bg-red-600 text-white text-xs font-bold rounded-full"></span>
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
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-end p-2">
          <div className="w-full max-w-sm bg-gray-900 border border-gray-700 rounded-lg mt-4 mr-2">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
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
              
              <div className="mt-4 pt-3 border-t border-gray-700">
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
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-2">
          <div className="bg-slate-900 rounded-lg w-full max-w-3xl max-h-[95vh] overflow-auto shadow-2xl border border-gold-leaf/20">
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
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-2">
          <div className="bg-slate-900 rounded-lg p-4 w-full max-w-sm shadow-2xl border border-gold-leaf/20">
            <h3 className="text-base font-semibold text-gold-leaf mb-2">Retake Leadership Assessment?</h3>
            <p className="text-sm text-gray-300 mb-4">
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