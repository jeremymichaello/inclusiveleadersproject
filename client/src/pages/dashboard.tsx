import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { BookOpen, Eye, ChevronLeft, ChevronRight, Brain, BarChart3, Compass, Sun, Users, Star } from "lucide-react";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import AccessibilityMenu from "@/components/accessibility-menu";
import SensoryRegulationLessons from "@/components/sensory-regulation-lessons";

import LeadershipAssessment from "@/components/leadership-assessment";


import UnitNavigationSection from "@/components/unit-navigation-section";
import CompassParticles from "@/components/compass-particles";
import compassRoseImage from '@assets/image_1754383520211.png';
import northNameplate from '@assets/image_1754357215697.png';
import eastNameplate from '@assets/image_1754358300549.png';
import southNameplate from '@assets/image_1754358352193.png';
import westNameplate from '@assets/image_1754358209430.png';
import leatherTexture from '@assets/image_1754388545134.png';
import inclusiveTitle from "@assets/image_1754386892618.png";
import leadersTitle from "@assets/image_1754386907341.png";
import projectTitle from "@assets/image_1754386946787.png";
import mindfulnessImage from "@assets/image_1754392074888.png";
import leadershipImage1 from "@assets/image_1754392100977.png";
import accessibilityImage from "@assets/image_1754392860432.png";


import TeamCodeModal from "@/components/team-code-modal";

import { User, Team } from '@/types/dashboard';
import { Unit } from '@shared/schema';

export default function Dashboard() {
  const { user, isLoading } = useAuth() as { user: User | null; isLoading: boolean };
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [isAccessibilityMenuOpen, setIsAccessibilityMenuOpen] = useState(false);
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
    }
  };


  return (
    <div className="leather-book-container h-screen max-h-screen overflow-hidden flex flex-col">
      {/* Leather Book Spine and Binding */}
      <div className="leather-book-spine-left"></div>
      <div className="leather-book-spine-right"></div>
      
      {/* Main Book Page Container */}
      <div className="leather-book-page flex flex-col h-full overflow-hidden relative"
           style={{
             background: `
               linear-gradient(rgba(20, 15, 10, 0.4), rgba(20, 15, 10, 0.4)),
               url(${leatherTexture}) center center / cover no-repeat
             `
           }}>
        
        {/* Title Images Overlay */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex items-center justify-center gap-6 sm:gap-4 z-20">
          <img 
            src={inclusiveTitle}
            alt="INCLUSIVE"
            className="h-[35px] sm:h-[28px] xs:h-[22px] w-auto object-contain"
            style={{
              filter: 'drop-shadow(0 2px 6px rgba(139,69,19,0.6)) brightness(1.1) contrast(1.1)'
            }}
          />
          <img 
            src={leadersTitle}
            alt="LEADERS"
            className="h-[35px] sm:h-[28px] xs:h-[22px] w-auto object-contain"
            style={{
              filter: 'drop-shadow(0 2px 6px rgba(139,69,19,0.6)) brightness(1.1) contrast(1.1)'
            }}
          />
          <img 
            src={projectTitle}
            alt="PROJECT"
            className="h-[35px] sm:h-[28px] xs:h-[22px] w-auto object-contain"
            style={{
              filter: 'drop-shadow(0 2px 6px rgba(139,69,19,0.6)) brightness(1.1) contrast(1.1)'
            }}
          />
        </div>

        {/* Main Content Area with Compass - Optimized for viewport */}
        <div className="flex-1 flex items-center justify-center relative z-10 px-4 pb-4 pt-16">
          <div className="relative w-full max-w-lg mx-auto aspect-square max-h-[calc(100vh-140px)]">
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
      
        {/* Bottom Navigation - Image-based Links */}
        <div className="absolute bottom-4 left-0 right-0 z-50">
          <div className="flex items-center justify-center gap-8 px-6">
            <button 
              onClick={() => handleOpenModal('sensoryLessons')}
              className="transition-all duration-200 hover:scale-105 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50 rounded"
            >
              <img 
                src={mindfulnessImage} 
                alt="Mindfulness - Open mindfulness and sensory regulation lessons" 
                className="h-8 object-contain"
                style={{ 
                  backgroundColor: 'transparent',
                  filter: 'sepia(25%) saturate(75%) hue-rotate(25deg) brightness(1.3) contrast(0.85)'
                }}
              />
            </button>
            
            <Link href="/analytics">
              <button className="transition-all duration-200 hover:scale-105 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50 rounded">
                <img 
                  src={leadershipImage1} 
                  alt="Leadership - Take or retake the leadership assessment to discover your profile" 
                  className="h-8 object-contain"
                  style={{ 
                    backgroundColor: 'transparent',
                    filter: 'sepia(25%) saturate(75%) hue-rotate(25deg) brightness(1.3) contrast(0.85)'
                  }}
                />
              </button>
            </Link>
            
            <button 
              onClick={() => handleOpenModal('accessibility')}
              className="transition-all duration-200 hover:scale-105 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50 rounded"
            >
              <img 
                src={accessibilityImage} 
                alt="Accessibility - Open accessibility options and settings" 
                className="h-8 object-contain"
                style={{ 
                  backgroundColor: 'transparent',
                  filter: 'sepia(25%) saturate(75%) hue-rotate(25deg) brightness(1.3) contrast(0.85)'
                }}
              />
            </button>
          </div>
        </div>
      {/* Accessibility Menu */}
      <AccessibilityMenu 
        isOpen={isAccessibilityMenuOpen} 
        onClose={() => setIsAccessibilityMenuOpen(false)} 
      />
      {/* Sensory Regulation Lessons */}
      <SensoryRegulationLessons 
        isOpen={isSensoryLessonsOpen}
        onClose={() => setIsSensoryLessonsOpen(false)}
        currentStressLevel="medium"
      />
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