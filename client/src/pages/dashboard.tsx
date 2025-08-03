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
            <p className="text-xs executive-text opacity-90">Navigate your path through the four dimensions of inclusive leadership</p>
          </div>

            {/* Leadership Profile Horizontal Slider */}
            <div className="p-3 bg-gradient-to-b from-amber-100 to-amber-200 border-t-4 border-amber-900 border-b-8 border-l-2 border-r-2 border-amber-800 shadow-[0_6px_12px_rgba(0,0,0,0.3),0_-2px_4px_rgba(139,69,19,0.2),inset_0_1px_0_rgba(255,255,255,0.4)] relative before:absolute before:-bottom-2 before:left-0 before:right-0 before:h-2 before:bg-gradient-to-b before:from-amber-700 before:to-amber-800 before:shadow-[0_4px_8px_rgba(0,0,0,0.4)] after:absolute after:inset-x-0 after:top-0 after:h-1 after:bg-gradient-to-r after:from-amber-200 after:via-amber-50 after:to-amber-200 transition-all duration-300">
              <div className="text-center mb-3 bg-gradient-to-b from-stone-200 to-stone-300 border-t-2 border-stone-100 border-b border-stone-400 shadow-[0_4px_8px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.5)] rounded-t-sm px-4 py-3 relative before:absolute before:inset-x-0 before:-bottom-1 before:h-1 before:bg-gradient-to-b before:from-stone-400 before:to-stone-500 before:shadow-sm">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Compass className="w-4 h-4 text-slate-700" />
                  <h2 className="font-display text-sm font-bold text-slate-800 drop-shadow-sm">Your Evolving Leadership Profile</h2>
                </div>
                <p className="text-xs text-slate-700 opacity-90 leading-relaxed">
                  Leadership is contextual and adaptive. Your profile represents patterns and tendencies, not fixed traits. 
                  As you engage with training modules, <strong className="text-slate-800">every aspect evolves</strong> — your strengths deepen, 
                  new traits emerge, and your philosophy matures.
                </p>
              </div>
              
              {/* Horizontal Slider Container */}
              <div className="relative">
                {/* Slides Container */}
                <div className="overflow-hidden">
                  <div 
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  >
                    {/* Slide 1: Enhanced Leadership Overview */}
                    <div className="w-full flex-shrink-0 px-2">
                      <div className="space-y-3">
                        {/* Contextual Leadership Profile */}
                        <div className="rounded p-4 bg-blue-950/80 border border-blue-800/60 shadow-md">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <Compass className="w-4 h-4 text-blue-400" />
                              <span className="text-sm font-semibold text-blue-200">Your Leadership Context</span>
                            </div>
                            <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full font-semibold">
                              {leadershipProfile?.profileType || 'Discovering'}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3 mb-3">
                            <div className="bg-blue-900/60 rounded p-2">
                              <div className="text-xs text-blue-300 mb-1">Primary Style</div>
                              <div className="text-sm font-bold text-blue-100">{leadershipProfile?.profileType || 'Adaptive'}</div>
                              <div className="text-xs text-blue-200 mt-1">
                                {leadershipProfile?.strengths?.length || 0} core strengths identified
                              </div>
                            </div>
                            <div className="bg-blue-900/60 rounded p-2">
                              <div className="text-xs text-blue-300 mb-1">Contextual Range</div>
                              <div className="flex items-center gap-1 mb-1">
                                <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                                <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                                <div className="w-1 h-1 bg-teal-400 rounded-full"></div>
                                <div className="w-1 h-1 bg-amber-400 rounded-full"></div>
                              </div>
                              <div className="text-xs text-blue-200">Multi-directional adaptability</div>
                            </div>
                          </div>
                          
                          <p className="text-xs text-blue-100 leading-relaxed">
                            Your <strong>{leadershipProfile?.profileType || 'leadership style'}</strong> adapts across situations. 
                            {leadershipProfile?.traits?.length ? 
                              ` Key traits: ${leadershipProfile.traits.slice(0, 2).join(', ')}.` : 
                              ' Context shapes your leadership approach naturally.'
                            }
                          </p>
                        </div>

                        {/* Dynamic Growth & Evolution */}
                        <div className="rounded p-4 bg-indigo-950/80 border border-indigo-800/60 shadow-md">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-purple-400" />
                              <span className="text-sm font-semibold text-purple-200">Evolution Tracking</span>
                            </div>
                            <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded-full font-semibold">
                              Active
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3 mb-3">
                            <div className="bg-indigo-900/60 rounded p-2">
                              <div className="text-xs text-purple-300 mb-1">Growth Areas</div>
                              <div className="text-sm font-bold text-purple-100">
                                {leadershipProfile?.growthAreas?.length || 2}
                              </div>
                              <div className="text-xs text-purple-200 mt-1">
                                {leadershipProfile?.growthAreas?.[0] || 'Communication clarity'}
                              </div>
                            </div>
                            <div className="bg-indigo-900/60 rounded p-2">
                              <div className="text-xs text-purple-300 mb-1">Last Updated</div>
                              <div className="text-sm font-bold text-purple-100">
                                {leadershipProfile?.updatedAt ? 
                                  new Date(leadershipProfile.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) :
                                  'Today'
                                }
                              </div>
                              <div className="text-xs text-purple-200 mt-1">Profile refresh</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <p className="text-xs text-purple-100 leading-relaxed flex-1">
                              {leadershipProfile?.communicationStyle ? 
                                `Your ${leadershipProfile.communicationStyle.toLowerCase()} approach evolves through module insights and peer feedback.` :
                                'Each assessment and reflection refines your leadership identity and capabilities.'
                              }
                            </p>
                            <div className="flex items-end gap-1 ml-3">
                              {[65, 75, 85, 90, 95].map((height, i) => (
                                <div key={i} className={`bg-gradient-to-t from-purple-400 to-green-400 rounded-sm w-1.5`} style={{height: `${height/5}px`}}></div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Slide 2: Primary Strengths */}
                    <div className="w-full flex-shrink-0 px-2">
                      <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md h-full">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Target className="w-4 h-4 text-orange-400" />
                            <span className="text-sm font-semibold text-orange-200">Primary Strengths</span>
                          </div>
                          <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded-full font-semibold">Evolving</span>
                        </div>
                        <p className="text-xs text-orange-100 mb-3">Most prominent in {leadershipProfile?.profileType || 'leadership'} scenarios</p>
                        
                        {/* Strengths with metrics */}
                        <div className="space-y-3">
                          {(leadershipProfile?.strengths || ['Team building', 'Strategic thinking', 'Conflict resolution']).slice(0, 3).map((strength, index) => (
                            <div key={index} className="bg-orange-800/30 rounded p-2">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-orange-50 font-medium">✦ {strength}</span>
                                <span className="text-xs text-orange-300">{85 + index * 5}%</span>
                              </div>
                              <div className="w-full bg-orange-900/50 rounded-full h-1">
                                <div 
                                  className="bg-gradient-to-r from-orange-400 to-red-400 h-1 rounded-full"
                                  style={{width: `${85 + index * 5}%`}}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        {/* Radar Chart Representation */}
                        <div className="flex justify-center mt-4">
                          <div className="relative w-20 h-20">
                            <svg className="w-full h-full" viewBox="0 0 80 80">
                              <polygon points="40,10 65,30 55,60 25,60 15,30" className="fill-orange-400/20 stroke-orange-400 stroke-1" />
                              <circle cx="40" cy="40" r="5" className="fill-orange-400" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Slide 3: Communication Style */}
                    <div className="w-full flex-shrink-0 px-2">
                      <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md h-full">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Heart className="w-4 h-4 text-purple-400" />
                            <span className="text-sm font-semibold text-purple-200">Communication Style</span>
                          </div>
                          <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded-full font-semibold">Evolving</span>
                        </div>
                        
                        <div className="bg-purple-800/40 rounded p-3 mt-3 mb-4">
                          <p className="text-xs text-purple-100 italic text-center">
                            {leadershipProfile?.communicationStyle || 'Your communication style refines through feedback and module insights'}
                          </p>
                        </div>
                        
                        {/* Communication Metrics */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-center">
                            <div className="relative w-16 h-16 mx-auto mb-2">
                              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 64 64">
                                <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" className="text-purple-900/30" />
                                <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="175" strokeDashoffset="45" className="text-purple-400" />
                              </svg>
                              <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-xs font-bold text-purple-300">75%</span>
                              </div>
                            </div>
                            <span className="text-xs text-purple-200">Clarity</span>
                          </div>
                          <div className="text-center">
                            <div className="relative w-16 h-16 mx-auto mb-2">
                              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 64 64">
                                <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" className="text-purple-900/30" />
                                <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="175" strokeDashoffset="35" className="text-blue-400" />
                              </svg>
                              <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-xs font-bold text-blue-300">80%</span>
                              </div>
                            </div>
                            <span className="text-xs text-blue-200">Empathy</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Slide 4: Contextual Traits */}
                    <div className="w-full flex-shrink-0 px-2">
                      <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md h-full">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Brain className="w-4 h-4 text-blue-400" />
                            <span className="text-sm font-semibold text-blue-200">Contextual Traits</span>
                          </div>
                          <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded-full font-semibold">Evolving</span>
                        </div>
                        <p className="text-xs text-blue-100 mb-3">Emerge most in certain situations</p>
                        
                        <div className="space-y-2">
                          {(leadershipProfile?.traits || ['People-focused', 'Organized', 'Dependable', 'Patient']).slice(0, 4).map((trait, index) => (
                            <div key={index} className="bg-blue-800/40 rounded p-2 flex items-center justify-between">
                              <span className="text-xs text-blue-100">● {trait}</span>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <div key={i} className={`w-1 h-1 rounded-full ${
                                    i < (4 - index) ? 'bg-blue-400' : 'bg-blue-800'
                                  }`}></div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        {/* Trait Distribution Chart */}
                        <div className="mt-4 flex justify-center">
                          <div className="relative w-20 h-20">
                            <PieChart className="w-full h-full text-blue-400" />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Slide 5: Leadership Philosophy */}
                    <div className="w-full flex-shrink-0 px-2">
                      <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md h-full">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Lightbulb className="w-4 h-4 text-amber-400" />
                            <span className="text-sm font-semibold text-amber-200">Leadership Philosophy</span>
                          </div>
                          <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded-full font-semibold">Evolving</span>
                        </div>
                        
                        <div className="bg-amber-800/40 rounded p-3 mt-3 mb-4">
                          <p className="text-xs text-amber-100 italic text-center leading-relaxed">
                            {leadershipProfile?.leadershipPhilosophy || 'This philosophy grows and adapts based on your module reflections and feedback'}
                          </p>
                        </div>
                        
                        {/* Philosophy Strength Indicators */}
                        <div className="grid grid-cols-3 gap-2 mt-4">
                          <div className="text-center">
                            <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-amber-400/20 border border-amber-400/50 flex items-center justify-center">
                              <BarChart className="w-4 h-4 text-amber-400" />
                            </div>
                            <span className="text-xs text-amber-200">Vision</span>
                          </div>
                          <div className="text-center">
                            <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-amber-400/20 border border-amber-400/50 flex items-center justify-center">
                              <Heart className="w-4 h-4 text-amber-400" />
                            </div>
                            <span className="text-xs text-amber-200">Values</span>
                          </div>
                          <div className="text-center">
                            <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-amber-400/20 border border-amber-400/50 flex items-center justify-center">
                              <Target className="w-4 h-4 text-amber-400" />
                            </div>
                            <span className="text-xs text-amber-200">Action</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Slide 6: Growth Areas & Stress Responses */}
                    <div className="w-full flex-shrink-0 px-2">
                      <div className="grid grid-rows-2 gap-2 h-full">
                        {/* Growth Areas */}
                        <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-teal-400" />
                              <span className="text-sm font-semibold text-teal-200">Growth Areas</span>
                            </div>
                            <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded-full font-semibold">Evolving</span>
                          </div>
                          <p className="text-xs text-teal-100 mb-2">Identified through module insights</p>
                          <div className="text-xs text-teal-100">
                            🌱 {(leadershipProfile?.growthAreas || ['Communication clarity', 'Decision confidence']).join(', ') || 'New growth opportunities identified as you progress through modules'}
                          </div>
                          
                          {/* Growth Trend */}
                          <div className="flex items-end justify-center gap-1 mt-2">
                            <Activity className="w-8 h-4 text-teal-400" />
                          </div>
                        </div>
                        
                        {/* Stress Responses */}
                        <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4 text-rose-400" />
                              <span className="text-sm font-semibold text-rose-200">Stress Responses</span>
                            </div>
                            <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded-full font-semibold">Evolving</span>
                          </div>
                          <p className="text-xs text-rose-100 mb-2">How you typically respond under pressure</p>
                          <div className="text-xs text-rose-100">
                            🔄 {(leadershipProfile?.stressResponses || ['Seek consensus', 'Analyze options']).join(', ') || 'These responses adapt as you learn better coping strategies through training'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Navigation Controls - Bottom */}
                <div className="flex items-center justify-center mt-3 gap-4">
                  {/* Left Navigation Button */}
                  <button 
                    onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                    disabled={currentSlide === 0}
                    className="bg-slate-800/60 border border-slate-600/40 w-8 h-8 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4 text-gold-leaf" />
                  </button>
                  
                  {/* Slide Indicators */}
                  <div className="flex justify-center gap-1">
                    {[...Array(6)].map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-200 ${
                          currentSlide === index 
                            ? 'bg-gold-leaf shadow-lg' 
                            : 'bg-gold-leaf/30 hover:bg-gold-leaf/50'
                        }`}
                      />
                    ))}
                  </div>
                  
                  {/* Right Navigation Button */}
                  <button 
                    onClick={() => setCurrentSlide(Math.min(5, currentSlide + 1))}
                    disabled={currentSlide === 5}
                    className="bg-slate-800/60 border border-slate-600/40 w-8 h-8 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-4 h-4 text-gold-leaf" />
                  </button>
                </div>
              </div>
              
              {leadershipProfile?.updatedAt && (
                <div className="text-center mt-3 pt-2 border-t border-gold-leaf/20">
                  <p className="text-xs gold-leaf-text font-medium">
                    Profile last evolved: {new Date(leadershipProfile.updatedAt).toLocaleDateString('en-US', { 
                      weekday: 'short', month: 'short', day: 'numeric' 
                    })}
                  </p>
                </div>
              )}
            </div>

        </div>
      </main>
      
      {/* Window Sill - Primary Actions with Progress Stats, Status & Tools */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-b from-amber-100 to-amber-200 border-t-8 border-amber-900 border-b-4 border-amber-800 shadow-[0_-6px_12px_rgba(0,0,0,0.3),0_2px_4px_rgba(139,69,19,0.2),inset_0_-1px_0_rgba(255,255,255,0.4)] relative before:absolute before:top-0 before:left-0 before:right-0 before:h-2 before:bg-gradient-to-b before:from-amber-700 before:to-amber-800 before:shadow-[0_-4px_8px_rgba(0,0,0,0.4)] after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:bg-gradient-to-r after:from-amber-200 after:via-amber-50 after:to-amber-200 z-40">
        <div className="max-w-3xl mx-auto px-2 py-3">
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