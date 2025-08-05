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
import compassRoseImage from '@assets/generated_images/golden_compass_rose_transparent_136330f8.png';

import UnitNavigationSection from "@/components/unit-navigation-section";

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
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 flex flex-col">
      {/* Professional Navigation Header with Star Logo */}
      <DashboardHeader 
        user={user}
        teams={teams}
        onOpenModal={handleOpenModal}
      />


      {/* Main Leadership Journey Display */}
      <main className="relative z-10 flex-1 overflow-y-auto px-4 pt-20 pb-20">
        <div className="max-w-4xl mx-auto">
          
          {/* Central Journey Display */}
          <div className="space-y-6">


            {/* Page 1 - SSD STAR Compass Layout */}
            <div className="w-full flex items-center justify-center min-h-[calc(100vh-200px)]">
              <div className="relative rounded-lg p-12 overflow-hidden border-2 border-slate-700/70 shadow-2xl bg-slate-900/50 backdrop-blur-sm max-w-5xl w-full">
                {/* Starry Night Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 rounded-lg">
                  {/* Static Stars */}
                  <div className="absolute inset-0">
                    <div className="absolute top-[10%] left-[15%] w-1 h-1 bg-white rounded-full opacity-70 animate-twinkle"></div>
                    <div className="absolute top-[20%] left-[80%] w-1 h-1 bg-white rounded-full opacity-60 animate-twinkle animation-delay-1000"></div>
                    <div className="absolute top-[35%] left-[25%] w-0.5 h-0.5 bg-white rounded-full opacity-80 animate-twinkle animation-delay-2000"></div>
                    <div className="absolute top-[15%] left-[60%] w-1.5 h-1.5 bg-white rounded-full opacity-50 animate-twinkle animation-delay-500"></div>
                    <div className="absolute top-[70%] left-[85%] w-0.5 h-0.5 bg-white rounded-full opacity-70 animate-twinkle animation-delay-1500"></div>
                    <div className="absolute top-[80%] left-[20%] w-1 h-1 bg-white rounded-full opacity-60 animate-twinkle animation-delay-2500"></div>
                    <div className="absolute top-[50%] left-[90%] w-0.5 h-0.5 bg-white rounded-full opacity-80 animate-twinkle"></div>
                    <div className="absolute top-[60%] left-[40%] w-1 h-1 bg-white rounded-full opacity-50 animate-twinkle animation-delay-1000"></div>
                    <div className="absolute top-[25%] left-[50%] w-0.5 h-0.5 bg-white rounded-full opacity-70 animate-twinkle animation-delay-2000"></div>
                    <div className="absolute top-[85%] left-[70%] w-1 h-1 bg-white rounded-full opacity-60 animate-twinkle animation-delay-500"></div>
                    <div className="absolute top-[45%] left-[10%] w-0.5 h-0.5 bg-white rounded-full opacity-80 animate-twinkle animation-delay-1500"></div>
                    <div className="absolute top-[90%] left-[50%] w-1 h-1 bg-white rounded-full opacity-50 animate-twinkle animation-delay-2500"></div>
                  </div>
                  {/* Shooting Stars */}
                  <div className="absolute top-[20%] left-[10%] w-[2px] h-[2px] bg-white rounded-full animate-shooting-star"></div>
                  <div className="absolute top-[40%] right-[20%] w-[2px] h-[2px] bg-white rounded-full animate-shooting-star animation-delay-3000"></div>
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  <h2 className="text-4xl font-bold text-center text-white mb-12 tracking-wide drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
                    SSD STAR Leadership Compass
                  </h2>
                  
                  {/* Compass Layout Container */}
                  <div className="relative w-full max-w-4xl mx-auto">
                  {/* Compass Grid Layout with STAR in center */}
                  <div className="relative grid grid-cols-3 grid-rows-3 gap-8 w-full max-w-4xl mx-auto min-h-[700px] items-center place-items-center">
                    {/* Empty Top Left */}
                    <div></div>
                    
                    {/* NORTH - Top Center */}
                    <div className="flex items-center justify-center z-20">
                      <div className="w-52 h-24">
                        <Link href="/unit/north">
                          <button
                            type="button"
                            className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg hover:scale-105 hover:shadow-lg"
                          >
                            <div className="absolute inset-0 w-full h-full rounded-lg border-4 border-yellow-600 flex flex-col items-center justify-center text-center p-2 overflow-hidden
                              bg-gradient-to-br from-yellow-400 via-amber-500 via-yellow-500 via-amber-600 to-yellow-700
                              shadow-[inset_0_6px_12px_rgba(0,0,0,0.7),inset_0_-6px_12px_rgba(0,0,0,0.9),inset_2px_2px_6px_rgba(255,255,255,0.3),inset_-2px_-2px_6px_rgba(0,0,0,0.5),0_4px_8px_rgba(0,0,0,0.8)]
                              hover:shadow-[inset_0_8px_16px_rgba(0,0,0,0.8),inset_0_-8px_16px_rgba(0,0,0,1),inset_3px_3px_8px_rgba(255,255,255,0.4),inset_-3px_-3px_8px_rgba(0,0,0,0.6),0_6px_12px_rgba(0,0,0,0.9)]
                              transition-all duration-300
                              before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-yellow-300/20 before:to-transparent before:skew-x-12 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-1000
                              after:absolute after:inset-[3px] after:rounded-md after:bg-gradient-to-br after:from-yellow-300/30 after:via-transparent after:via-amber-500/20 after:to-yellow-800/40 after:pointer-events-none
                              [background-image:radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.2)_0%,transparent_50%),radial-gradient(circle_at_80%_70%,rgba(0,0,0,0.1)_0%,transparent_50%),linear-gradient(45deg,rgba(255,215,0,0.1)_0%,transparent_25%,rgba(255,215,0,0.1)_50%,transparent_75%)]
                              [background-size:100px_100px,150px_150px,50px_50px]">
                              <Compass className="w-6 h-6 text-yellow-100 mb-1 relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] filter brightness-110" />
                              <div className="font-bold text-lg text-yellow-100 mb-1 relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-wider">NORTH</div>
                              <div className="text-sm text-yellow-200 leading-tight px-1 relative z-10 drop-shadow-[0_2px_2px_rgba(0,0,0,0.7)] font-medium">Sense</div>
                            </div>
                          </button>
                        </Link>
                      </div>
                    </div>
                    
                    {/* Empty Top Right */}
                    <div></div>
                    
                    {/* WEST - Middle Left */}
                    <div className="flex items-center justify-center z-20">
                      <div className="w-52 h-24">
                        <Link href="/unit/west">
                          <button
                            type="button"
                            className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg hover:scale-105 hover:shadow-lg"
                          >
                            <div className="absolute inset-0 w-full h-full rounded-lg border-4 border-yellow-600 flex flex-col items-center justify-center text-center p-2 overflow-hidden
                              bg-gradient-to-br from-yellow-400 via-amber-500 via-yellow-500 via-amber-600 to-yellow-700
                              shadow-[inset_0_6px_12px_rgba(0,0,0,0.7),inset_0_-6px_12px_rgba(0,0,0,0.9),inset_2px_2px_6px_rgba(255,255,255,0.3),inset_-2px_-2px_6px_rgba(0,0,0,0.5),0_4px_8px_rgba(0,0,0,0.8)]
                              hover:shadow-[inset_0_8px_16px_rgba(0,0,0,0.8),inset_0_-8px_16px_rgba(0,0,0,1),inset_3px_3px_8px_rgba(255,255,255,0.4),inset_-3px_-3px_8px_rgba(0,0,0,0.6),0_6px_12px_rgba(0,0,0,0.9)]
                              transition-all duration-300
                              before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-yellow-300/20 before:to-transparent before:skew-x-12 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-1000
                              after:absolute after:inset-[3px] after:rounded-md after:bg-gradient-to-br after:from-yellow-300/30 after:via-transparent after:via-amber-500/20 after:to-yellow-800/40 after:pointer-events-none
                              [background-image:radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.2)_0%,transparent_50%),radial-gradient(circle_at_80%_70%,rgba(0,0,0,0.1)_0%,transparent_50%),linear-gradient(45deg,rgba(255,215,0,0.1)_0%,transparent_25%,rgba(255,215,0,0.1)_50%,transparent_75%)]
                              [background-size:100px_100px,150px_150px,50px_50px]">
                              <Star className="w-6 h-6 text-yellow-100 mb-1 relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] filter brightness-110" />
                              <div className="font-bold text-lg text-yellow-100 mb-1 relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-wider">WEST</div>
                              <div className="text-sm text-yellow-200 leading-tight px-1 relative z-10 drop-shadow-[0_2px_2px_rgba(0,0,0,0.7)] font-medium">Repair, Restore, Rejoice</div>
                            </div>
                          </button>
                        </Link>
                      </div>
                    </div>
                    
                    {/* Center - Compass Rose Star */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                      <img 
                        src={compassRoseImage} 
                        alt="SSD Compass Rose" 
                        className="w-[600px] h-[600px] object-contain"
                        style={{
                          filter: 'drop-shadow(0 0 40px rgba(255, 215, 0, 0.6)) drop-shadow(0 0 80px rgba(255, 215, 0, 0.4)) drop-shadow(0 0 120px rgba(255, 215, 0, 0.2)) brightness(1.1) contrast(1.2)',
                          backgroundColor: 'transparent',
                          mixBlendMode: 'screen'
                        }}
                      />
                    </div>
                    
                    {/* Center - Empty for grid */}
                    <div></div>
                    
                    {/* EAST - Middle Right */}
                    <div className="flex items-center justify-center z-20">
                      <div className="w-52 h-24">
                        <Link href="/unit/east">
                          <button
                            type="button"
                            className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg hover:scale-105 hover:shadow-lg"
                          >
                            <div className="absolute inset-0 w-full h-full rounded-lg border-4 border-yellow-600 flex flex-col items-center justify-center text-center p-2 overflow-hidden
                              bg-gradient-to-br from-yellow-400 via-amber-500 via-yellow-500 via-amber-600 to-yellow-700
                              shadow-[inset_0_6px_12px_rgba(0,0,0,0.7),inset_0_-6px_12px_rgba(0,0,0,0.9),inset_2px_2px_6px_rgba(255,255,255,0.3),inset_-2px_-2px_6px_rgba(0,0,0,0.5),0_4px_8px_rgba(0,0,0,0.8)]
                              hover:shadow-[inset_0_8px_16px_rgba(0,0,0,0.8),inset_0_-8px_16px_rgba(0,0,0,1),inset_3px_3px_8px_rgba(255,255,255,0.4),inset_-3px_-3px_8px_rgba(0,0,0,0.6),0_6px_12px_rgba(0,0,0,0.9)]
                              transition-all duration-300
                              before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-yellow-300/20 before:to-transparent before:skew-x-12 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-1000
                              after:absolute after:inset-[3px] after:rounded-md after:bg-gradient-to-br after:from-yellow-300/30 after:via-transparent after:via-amber-500/20 after:to-yellow-800/40 after:pointer-events-none
                              [background-image:radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.2)_0%,transparent_50%),radial-gradient(circle_at_80%_70%,rgba(0,0,0,0.1)_0%,transparent_50%),linear-gradient(45deg,rgba(255,215,0,0.1)_0%,transparent_25%,rgba(255,215,0,0.1)_50%,transparent_75%)]
                              [background-size:100px_100px,150px_150px,50px_50px]">
                              <Sun className="w-6 h-6 text-yellow-100 mb-1 relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] filter brightness-110" />
                              <div className="font-bold text-lg text-yellow-100 mb-1 relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-wider">EAST</div>
                              <div className="text-sm text-yellow-200 leading-tight px-1 relative z-10 drop-shadow-[0_2px_2px_rgba(0,0,0,0.7)] font-medium">Track</div>
                            </div>
                          </button>
                        </Link>
                      </div>
                    </div>
                    
                    {/* Empty Bottom Left */}
                    <div></div>
                    
                    {/* SOUTH - Bottom Center */}
                    <div className="flex items-center justify-center z-20">
                      <div className="w-52 h-24">
                        <Link href="/unit/south">
                          <button
                            type="button"
                            className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg hover:scale-105 hover:shadow-lg"
                          >
                            <div className="absolute inset-0 w-full h-full rounded-lg border-4 border-yellow-600 flex flex-col items-center justify-center text-center p-2 overflow-hidden
                              bg-gradient-to-br from-yellow-400 via-amber-500 via-yellow-500 via-amber-600 to-yellow-700
                              shadow-[inset_0_6px_12px_rgba(0,0,0,0.7),inset_0_-6px_12px_rgba(0,0,0,0.9),inset_2px_2px_6px_rgba(255,255,255,0.3),inset_-2px_-2px_6px_rgba(0,0,0,0.5),0_4px_8px_rgba(0,0,0,0.8)]
                              hover:shadow-[inset_0_8px_16px_rgba(0,0,0,0.8),inset_0_-8px_16px_rgba(0,0,0,1),inset_3px_3px_8px_rgba(255,255,255,0.4),inset_-3px_-3px_8px_rgba(0,0,0,0.6),0_6px_12px_rgba(0,0,0,0.9)]
                              transition-all duration-300
                              before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-yellow-300/20 before:to-transparent before:skew-x-12 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-1000
                              after:absolute after:inset-[3px] after:rounded-md after:bg-gradient-to-br after:from-yellow-300/30 after:via-transparent after:via-amber-500/20 after:to-yellow-800/40 after:pointer-events-none
                              [background-image:radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.2)_0%,transparent_50%),radial-gradient(circle_at_80%_70%,rgba(0,0,0,0.1)_0%,transparent_50%),linear-gradient(45deg,rgba(255,215,0,0.1)_0%,transparent_25%,rgba(255,215,0,0.1)_50%,transparent_75%)]
                              [background-size:100px_100px,150px_150px,50px_50px]">
                              <Users className="w-6 h-6 text-yellow-100 mb-1 relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] filter brightness-110" />
                              <div className="font-bold text-lg text-yellow-100 mb-1 relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-wider">SOUTH</div>
                              <div className="text-sm text-yellow-200 leading-tight px-1 relative z-10 drop-shadow-[0_2px_2px_rgba(0,0,0,0.7)] font-medium">Align</div>
                            </div>
                          </button>
                        </Link>
                      </div>
                    </div>
                    
                    {/* Empty Bottom Right */}
                    <div></div>
                  </div>

                  {/* Compass Direction Labels */}
                  <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
                    <div className="text-lg font-bold text-slate-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">N</div>
                  </div>
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                    <div className="text-lg font-bold text-slate-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">S</div>
                  </div>
                  <div className="absolute left-8 top-1/2 transform -translate-y-1/2">
                    <div className="text-lg font-bold text-slate-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">W</div>
                  </div>
                  <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
                    <div className="text-lg font-bold text-slate-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">E</div>
                  </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Window Sill - Primary Actions with Progress Stats, Status & Tools */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-b from-amber-100 to-amber-200 border-t-4 sm:border-t-8 border-amber-900 shadow-[0_-6px_12px_rgba(0,0,0,0.3),0_2px_4px_rgba(139,69,19,0.2),inset_0_-1px_0_rgba(255,255,255,0.4)] before:absolute before:top-0 before:left-0 before:right-0 before:h-1 sm:before:h-2 before:bg-gradient-to-b before:from-amber-700 before:to-amber-800 before:shadow-[0_-4px_8px_rgba(0,0,0,0.4)] z-50 sm:pt-3 sm:pb-3 pt-[23px] pb-[23px]">
        <div className="w-full px-2 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-evenly gap-1 sm:gap-2 flex-wrap">
            <button
              onClick={() => setShowJoinTeam(true)}
              className="luxury-card h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group whitespace-nowrap flex-shrink-0"
            >
              <span className="font-semibold text-xs sm:text-sm gold-leaf-text group-hover:text-gold-leaf-light transition-colors">Join</span>
            </button>
            
            <button 
              onClick={() => window.location.href = "/api/logout"}
              className="luxury-card h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group whitespace-nowrap flex-shrink-0"
            >
              <span className="font-semibold text-xs sm:text-sm gold-leaf-text group-hover:text-gold-leaf-light transition-colors">Logout</span>
            </button>
            
            <Link href="/analytics">
              <button className="luxury-card h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group whitespace-nowrap flex-shrink-0">
                <BarChart3 className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                <span className="font-semibold text-xs sm:text-sm gold-leaf-text group-hover:text-gold-leaf-light transition-colors ml-1 hidden sm:inline">Analytics</span>
              </button>
            </Link>
            
            <button 
              onClick={() => handleOpenModal('socialShare')}
              className="luxury-card h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group whitespace-nowrap flex-shrink-0"
            >
              <Share2 className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
              <span className="font-semibold text-xs sm:text-sm gold-leaf-text group-hover:text-gold-leaf-light transition-colors ml-1 hidden sm:inline">Share</span>
            </button>
            
            <button 
              onClick={() => handleOpenModal('sensoryLessons')}
              className="luxury-card h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group whitespace-nowrap flex-shrink-0"
            >
              <Brain className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
              <span className="font-semibold text-xs sm:text-sm gold-leaf-text group-hover:text-gold-leaf-light transition-colors ml-1 hidden sm:inline">Mindfulness</span>
            </button>
            
            <button 
              onClick={() => handleOpenModal('accessibility')}
              className="luxury-card h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group whitespace-nowrap flex-shrink-0"
            >
              <Eye className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
              <span className="font-semibold text-xs sm:text-sm gold-leaf-text group-hover:text-gold-leaf-light transition-colors ml-1 hidden sm:inline">Accessibility</span>
            </button>
            
            <button 
              onClick={() => handleOpenModal('notifications')}
              className="luxury-card h-7 sm:h-8 px-2 sm:px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group relative whitespace-nowrap flex-shrink-0"
              title="Notifications"
            >
              <Bell className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
              <span className="font-semibold text-xs sm:text-sm gold-leaf-text group-hover:text-gold-leaf-light transition-colors ml-1 hidden sm:inline">Notifications</span>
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
                <h2 className="text-xl font-bold gradient-text">Notifications</h2>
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
  );
}