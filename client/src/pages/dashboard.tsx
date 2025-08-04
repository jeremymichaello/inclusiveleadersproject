import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { BookOpen, Eye, Share2, Brain, BarChart3, Bell, Compass, Target, Heart, Lightbulb, TrendingUp, AlertTriangle, ChevronLeft, ChevronRight, TrendingUp as TrendingUpIcon, BarChart, PieChart, Activity, RefreshCw, Star, Users, Zap, Award, Shield, Gauge, CircleDot, ArrowUp, ArrowDown, Clock, CheckCircle, Sun } from "lucide-react";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import AccessibilityMenu from "@/components/accessibility-menu";
import SocialMediaShare from "@/components/social-media-share";
import SensoryRegulationLessons from "@/components/sensory-regulation-lessons";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StarCompassAssessment from "@/components/leadership-assessment";
import ErrorBoundary from "@/components/error-boundary";
import DashboardLoadingSkeleton from "@/components/dashboard-loading-skeleton";
import { TooltipTerm } from "@/components/tooltip-term";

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

  const { data: leadershipProfile, isLoading: isProfileLoading, error: profileError } = useQuery<{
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
      <main className="relative z-10 flex-1 overflow-y-auto px-4 mt-[9px] mb-[9px] pt-[18px] pb-[18px]">
        <div className="max-w-4xl mx-auto pb-32">
          
          {/* Central Journey Display */}
          <div className="space-y-6">
            {/* Unit Navigation */}
            <div className="w-full">
              <div className="rounded-lg p-4 bg-slate-800/40 border border-slate-600/50 shadow-md">
                <div className="flex items-center justify-center gap-3 sm:gap-4 md:gap-6">
                  {[
                    {
                      id: 'north',
                      name: 'NORTH',
                      description: 'Sense',
                      definition: 'Discover your foundational identity and build authentic team connections through shared values and storytelling.',
                      icon: Compass,
                      textColor: 'text-orange-400',
                      bgGradient: 'from-orange-500/30 to-orange-600/30',
                      borderColor: 'border-orange-400/50'
                    },
                    {
                      id: 'east',
                      name: 'EAST', 
                      description: 'Track',
                      definition: 'Master systematic tracking and process optimization to enhance organizational effectiveness and flow.',
                      icon: Sun,
                      textColor: 'text-green-400',
                      bgGradient: 'from-green-500/30 to-green-600/30',
                      borderColor: 'border-green-400/50'
                    },
                    {
                      id: 'south',
                      name: 'SOUTH',
                      description: 'Align', 
                      definition: 'Align resources and stakeholders to create sustainable organizational change and lasting impact.',
                      icon: Users,
                      textColor: 'text-orange-400',
                      bgGradient: 'from-orange-500/30 to-red-600/30',
                      borderColor: 'border-orange-400/50'
                    },
                    {
                      id: 'west',
                      name: 'WEST',
                      description: 'Repair, Restore, Rejoice',
                      definition: 'Integrate learnings, restore balance, and celebrate achievements while seeding future growth.',
                      icon: Star,
                      textColor: 'text-purple-400',
                      bgGradient: 'from-purple-500/30 to-purple-600/30', 
                      borderColor: 'border-purple-400/50'
                    }
                  ].map((unit) => {
                    const IconComponent = unit.icon;
                    
                    return (
                      <div
                        key={unit.id}
                        className="relative flex-1 min-w-0 h-[70px] sm:h-[80px] max-w-[220px]"
                      >
                        <Link href={`/unit/${unit.id}`}>
                          <button
                            type="button"
                            className={`
                              relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-xl
                              hover:scale-105 hover:shadow-lg
                            `}
                          >
                            <div
                              className={`
                                absolute inset-0 w-full h-full rounded-xl border-2 
                                bg-gradient-to-br ${unit.bgGradient} ${unit.borderColor}
                                flex flex-col items-center justify-center text-center p-2
                                shadow-[inset_0_2px_4px_rgba(0,0,0,0.6),inset_0_-2px_4px_rgba(255,255,255,0.1),0_1px_2px_rgba(0,0,0,0.8)] 
                                hover:shadow-[inset_0_3px_6px_rgba(0,0,0,0.7),inset_0_-3px_6px_rgba(255,255,255,0.15),0_1px_3px_rgba(0,0,0,0.9)] 
                                transition-all duration-200 transform translate-y-[1px]
                              `}
                            >
                              <IconComponent className={`w-5 h-5 sm:w-6 sm:h-6 ${unit.textColor} mb-1`} />
                              <div className={`font-bold text-xs sm:text-sm ${unit.textColor} mb-1`}>{unit.name}</div>
                              <div className="text-[10px] sm:text-xs text-slate-300 opacity-80 leading-tight px-1 truncate max-w-full">{unit.description}</div>
                            </div>
                          </button>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            
            {/* Enhanced Leadership Overview */}
            <div className="w-full">
              <ErrorBoundary>
                    {isProfileLoading ? (
                      <DashboardLoadingSkeleton />
                    ) : profileError ? (
                      <div className="rounded p-4 bg-red-950/80 border border-red-800/60 shadow-md text-center">
                        <div className="text-red-400 mb-2">Unable to load profile data</div>
                        <button 
                          onClick={() => queryClient.invalidateQueries({ queryKey: ["/api/profile/leadership"] })}
                          className="text-sm text-red-300 hover:text-red-200 underline"
                        >
                          Try again
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-4">
                        {/* Leadership Archetype Profile - Left Column */}
                        <div className="lg:col-span-1">
                          <div className="rounded p-3 bg-blue-950/80 border border-blue-800/60 shadow-md h-full">
                            <div className="mb-3">
                              <span className="text-sm font-semibold text-blue-200">
                                <TooltipTerm content="Your primary leadership archetype - the foundational pattern that shapes your approach to leading others">
                                  Your Leadership Archetype
                                </TooltipTerm>
                              </span>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-lg font-bold text-blue-100">{leadershipProfile?.profileType || 'Adaptive Leader'}</span>
                                <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full font-semibold">
                                  Primary
                                </span>
                              </div>
                            </div>
                            
                            {/* Archetype Description */}
                            <div className="bg-blue-900/40 rounded-lg p-4 mb-3">
                              <div className="space-y-3">
                                <p className="text-xs text-blue-100 leading-relaxed">
                                  {leadershipProfile?.profileType === 'Visionary' ? 
                                    'As a Visionary leader, you excel at seeing the big picture and inspiring others toward compelling futures. You naturally think strategically, communicate purpose effectively, and mobilize teams around shared goals. Your strength lies in articulating compelling visions that motivate others to achieve extraordinary results.' :
                                   leadershipProfile?.profileType === 'Collaborator' ? 
                                    'As a Collaborator, you thrive on building consensus and leveraging collective intelligence. You excel at facilitating teamwork, managing diverse perspectives, and creating inclusive environments where everyone contributes. Your collaborative approach transforms individual talents into collective excellence.' :
                                   leadershipProfile?.profileType === 'Strategist' ? 
                                    'As a Strategist, you bring analytical depth and systematic thinking to leadership challenges. You excel at breaking down complex problems, developing robust plans, and optimizing processes for maximum effectiveness. Your strategic mindset enables you to navigate uncertainty with clarity and precision.' :
                                   leadershipProfile?.profileType === 'Executor' ? 
                                    'As an Executor, you excel at turning vision into reality through disciplined action. You bring focus, accountability, and results-oriented thinking that drives consistent progress toward goals. Your execution excellence ensures that great ideas become tangible outcomes.' :
                                    'Your adaptive leadership style allows you to fluidly shift between different approaches based on situational needs. This flexibility is a significant strength in today\'s dynamic environments, enabling you to meet diverse challenges with appropriate responses.'
                                  }
                                </p>
                                <div className="border-t border-blue-800/50 pt-2">
                                  <p className="text-xs text-blue-200 leading-relaxed italic">
                                    {leadershipProfile?.profileType === 'Visionary' ? 
                                      'Your visionary approach is particularly effective in transformation initiatives, strategic planning, and inspiring organizational change. You naturally see possibilities others might miss.' :
                                     leadershipProfile?.profileType === 'Collaborator' ? 
                                      'Your collaborative strengths shine in cross-functional projects, conflict resolution, and building high-performing teams. You create environments where innovation flourishes through diverse perspectives.' :
                                     leadershipProfile?.profileType === 'Strategist' ? 
                                      'Your strategic capabilities are invaluable in complex problem-solving, risk management, and long-term planning. You excel at identifying patterns and creating systematic solutions.' :
                                     leadershipProfile?.profileType === 'Executor' ? 
                                      'Your execution strengths are crucial in implementation phases, operational excellence, and delivering consistent results. You transform plans into measurable achievements.' :
                                      'Your adaptive nature makes you effective across various leadership contexts, from crisis management to growth initiatives. You adjust your approach to match what each situation demands.'
                                    }
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Dynamic Leadership Introduction - Right Column */}
                        <div className="lg:col-span-2">
                          <div className="rounded p-3 bg-gradient-to-br from-blue-950/90 to-indigo-950/90 border border-blue-800/60 shadow-lg h-full">
                            <div className="flex items-center justify-between mb-4">
                              <div>
                                <h2 className="text-lg font-bold text-blue-100 mb-1">Dynamic Leadership Traits</h2>
                                <p className="text-xs text-blue-300">Leadership evolves with experience and context</p>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => leadershipProfile ? setShowRetakeConfirmation(true) : setIsAssessmentOpen(true)}
                                  className="text-xs bg-blue-700 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition-colors duration-200 font-medium"
                                >
                                  {leadershipProfile ? 'Retake Assessment' : 'Take Assessment'}
                                </button>
                                <Link href="/leadership-styles">
                                  <button className="text-xs bg-purple-700 hover:bg-purple-600 text-white px-3 py-1 rounded-lg transition-colors duration-200 font-medium">
                                    Compare Styles
                                  </button>
                                </Link>
                              </div>
                            </div>
                            
                            <div className="bg-blue-900/40 rounded-lg p-3 mb-4">
                              <p className="text-xs text-blue-100 leading-relaxed text-center italic">"Leadership traits are not fixed characteristics but dynamic capabilities that grow, shift, and adapt as you encounter new challenges, gain experience, and develop deeper self-awareness. Your leadership identity evolves through every interaction, decision, and reflection. Feel free to retake the leadership assessment as many times as you'd like to reflect on your current mindset or your growth over time!</p>
                            </div>
                            
                            {/* Strengths - Badge System */}
                            <div className="bg-blue-900/40 rounded-lg p-3">
                              <div className="flex items-center justify-between mb-3">
                                <h3 className="text-sm font-semibold text-blue-200">
                                  <TooltipTerm content="Leadership strengths you've unlocked through assessment and growth">
                                    Strengths
                                  </TooltipTerm>
                                </h3>
                                <span className="text-xs text-blue-300">
                                  {leadershipProfile ? 
                                    `${(leadershipProfile?.strengths && Array.isArray(leadershipProfile.strengths)) ? leadershipProfile.strengths.length : 3} unlocked` :
                                    'Take assessment to unlock'
                                  }
                                </span>
                              </div>
                              
                              {leadershipProfile ? (
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                  {((leadershipProfile?.strengths && Array.isArray(leadershipProfile.strengths)) ? 
                                    leadershipProfile.strengths : 
                                    ['Team Building', 'Strategic Thinking', 'Communication']
                                  ).slice(0, 6).map((strength, index) => (
                                    <div key={index} className="bg-gradient-to-br from-blue-600/30 to-purple-600/30 border border-blue-400/30 rounded-lg p-2 text-center hover:border-blue-400/50 transition-colors">
                                      <div className="w-6 h-6 mx-auto mb-1 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center shadow-sm">
                                        <span className="text-xs font-bold text-white">✦</span>
                                      </div>
                                      <div className="text-[10px] font-medium text-blue-100 leading-tight">
                                        {strength}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="text-center py-4">
                                  <div className="flex items-center justify-center gap-2 mb-2">
                                    <div className="w-6 h-6 rounded-full bg-slate-600/50 border border-slate-500/50 flex items-center justify-center">
                                      <span className="text-xs text-slate-400">?</span>
                                    </div>
                                    <div className="w-6 h-6 rounded-full bg-slate-600/50 border border-slate-500/50 flex items-center justify-center">
                                      <span className="text-xs text-slate-400">?</span>
                                    </div>
                                    <div className="w-6 h-6 rounded-full bg-slate-600/50 border border-slate-500/50 flex items-center justify-center">
                                      <span className="text-xs text-slate-400">?</span>
                                    </div>
                                  </div>
                                  <p className="text-xs text-blue-300">Complete assessment to unlock your initial strength badges</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
              </ErrorBoundary>
            </div>
            
            {/* Evolution Tracking */}
            <div className="w-full">
              <div className="rounded p-4 bg-indigo-950/80 border border-indigo-800/60 shadow-md">
                <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-purple-400" />
                        <span className="text-sm font-semibold text-purple-200">
                          <TooltipTerm content="How your leadership skills and approaches develop and improve over time through learning and experience">
                            Evolution Tracking
                          </TooltipTerm>
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-xs text-purple-100 mb-4 leading-relaxed">
                      Your leadership evolution reflects continuous growth through experience, feedback, and self-reflection. Each challenge shapes your capabilities.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-3 mb-4 items-center">
                      <div className="bg-indigo-900/60 rounded p-3 flex flex-col justify-center min-h-[90px]">
                        <div className="text-xs text-purple-300 mb-2">
                          <TooltipTerm content="Specific leadership skills and competencies you're actively developing and improving">
                            Growth Areas
                          </TooltipTerm>
                        </div>
                        <div className="text-lg font-bold text-purple-100 mb-1">
                          {(leadershipProfile?.growthAreas && Array.isArray(leadershipProfile.growthAreas)) ? leadershipProfile.growthAreas.length : 2}
                        </div>
                        <div className="text-xs text-purple-200">
                          {(leadershipProfile?.growthAreas && Array.isArray(leadershipProfile.growthAreas) && leadershipProfile.growthAreas.length > 0) ? leadershipProfile.growthAreas[0] : 'Communication clarity'}
                        </div>
                      </div>
                      <div className="bg-indigo-900/60 rounded p-3 flex flex-col justify-center min-h-[90px]">
                        <div className="text-xs text-purple-300 mb-2">Last Updated</div>
                        <div className="text-lg font-bold text-purple-100 mb-1">
                          {leadershipProfile?.updatedAt ? 
                            new Date(leadershipProfile.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) :
                            'Today'
                          }
                        </div>
                        <div className="text-xs text-purple-200">Profile refresh</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-4">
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
                    
                    {/* Leadership Compass Chart */}
                    <div className="bg-blue-900/40 rounded p-3">
                      <div className="flex items-center gap-2 mb-3">
                        <Compass className="w-3 h-3 text-blue-400" />
                        <span className="text-xs font-medium text-blue-200">Leadership Compass</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs items-center">
                        <div className="flex items-center gap-2 py-1">
                          <Star className="w-3 h-3 text-amber-400" />
                          <span className="text-blue-100">Vision-Driven: 85%</span>
                        </div>
                        <div className="flex items-center gap-2 py-1">
                          <Users className="w-3 h-3 text-green-400" />
                          <span className="text-blue-100">People-Focused: 78%</span>
                        </div>
                        <div className="flex items-center gap-2 py-1">
                          <Zap className="w-3 h-3 text-orange-400" />
                          <span className="text-blue-100">Action-Oriented: 82%</span>
                        </div>
                        <div className="flex items-center gap-2 py-1">
                          <Brain className="w-3 h-3 text-purple-400" />
                          <span className="text-blue-100">Analytical: 73%</span>
                        </div>
                      </div>
                </div>
              </div>
            </div>
            
            {/* Primary Strengths */}
            <div className="w-full">
              <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-orange-400" />
                        <span className="text-sm font-semibold text-orange-200">
                          <TooltipTerm content="Your most developed leadership capabilities that you consistently demonstrate and rely on">
                            Primary Strengths
                          </TooltipTerm>
                        </span>
                      </div>

                    </div>
                    <p className="text-xs text-orange-100 mb-3">Most prominent in {leadershipProfile?.profileType || 'leadership'} scenarios</p>
                    
                    {/* Strengths with metrics */}
                    <div className="space-y-3">
                      {((leadershipProfile?.strengths && Array.isArray(leadershipProfile.strengths)) ? leadershipProfile.strengths : ['Team building', 'Strategic thinking', 'Conflict resolution']).slice(0, 3).map((strength, index) => (
                        <div key={index} className="bg-orange-800/30 rounded p-2 flex flex-col justify-center min-h-[60px]">
                          <div className="flex items-center justify-between mb-1">
                            <TooltipTerm content={`${strength === 'Team building' ? 'Creating collaborative environments where team members work effectively together' : strength === 'Strategic thinking' ? 'Ability to see the big picture and plan for long-term organizational success' : strength === 'Conflict resolution' ? 'Skills in mediating disagreements and finding mutually beneficial solutions' : 'A key leadership capability that enhances your effectiveness'}`}>
                              <span className="text-xs text-orange-50 font-medium">✦ {strength}</span>
                            </TooltipTerm>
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
                    
                    {/* Strengths Impact Table */}
                    <div className="mt-4 bg-orange-900/40 rounded p-3">
                      <div className="flex items-center gap-2 mb-3">
                        <Award className="w-3 h-3 text-orange-400" />
                        <span className="text-xs font-medium text-orange-200">Impact Assessment</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Shield className="w-3 h-3 text-blue-400" />
                            <span className="text-orange-100">Team Confidence</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <ArrowUp className="w-3 h-3 text-green-400" />
                            <span className="text-green-300">+15%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Target className="w-3 h-3 text-purple-400" />
                            <span className="text-orange-100">Goal Achievement</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <ArrowUp className="w-3 h-3 text-green-400" />
                            <span className="text-green-300">+22%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Users className="w-3 h-3 text-teal-400" />
                            <span className="text-orange-100">Team Engagement</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <ArrowUp className="w-3 h-3 text-green-400" />
                            <span className="text-green-300">+18%</span>
                          </div>
                        </div>
                      </div>
                    </div>
              </div>
            </div>
            
            {/* Communication Style */}
            <div className="w-full">
              <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-purple-400" />
                        <span className="text-sm font-semibold text-purple-200">
                          <TooltipTerm content="How you typically express ideas, share information, and connect with others in leadership situations">
                            Communication Style
                          </TooltipTerm>
                        </span>
                      </div>

                    </div>
                    
                    <div className="bg-purple-800/40 rounded p-3 mt-3 mb-4">
                      <p className="text-xs text-purple-100 italic text-center">
                        {leadershipProfile?.communicationStyle || 'Your communication style refines through feedback and module insights'}
                      </p>
                    </div>
                    
                    {/* Communication Metrics */}
                    <div className="grid grid-cols-2 gap-3 items-center">
                      <div className="text-center flex flex-col justify-center min-h-[100px]">
                        <div className="relative w-16 h-16 mx-auto mb-2">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 64 64">
                            <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" className="text-purple-900/30" />
                            <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="175" strokeDashoffset="45" className="text-purple-400" />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-xs font-bold text-purple-300">75%</span>
                          </div>
                        </div>
                        <span className="text-xs text-purple-200">
                          <TooltipTerm content="How clearly and understandably you express your thoughts, instructions, and expectations to others">
                            Clarity
                          </TooltipTerm>
                        </span>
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
                        <span className="text-xs text-blue-200">
                          <TooltipTerm content="Your ability to understand and share the feelings and perspectives of team members and colleagues">
                            Empathy
                          </TooltipTerm>
                        </span>
                      </div>
                    </div>
                    
                    {/* Communication Effectiveness Table */}
                    <div className="mt-4 bg-purple-900/40 rounded p-3">
                      <div className="flex items-center gap-2 mb-3">
                        <Gauge className="w-3 h-3 text-purple-400" />
                        <span className="text-xs font-medium text-purple-200">Communication Effectiveness</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-3 h-3 text-green-400" />
                            <span className="text-purple-100">One-on-One</span>
                          </div>
                          <span className="text-green-300">Excellent</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <CircleDot className="w-3 h-3 text-blue-400" />
                            <span className="text-purple-100">Team Meetings</span>
                          </div>
                          <span className="text-blue-300">Strong</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Clock className="w-3 h-3 text-amber-400" />
                            <span className="text-purple-100">Presentations</span>
                          </div>
                          <span className="text-amber-300">Developing</span>
                        </div>
                      </div>
                    </div>
              </div>
            </div>
            
            {/* Contextual Traits */}
            <div className="w-full">
              <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Brain className="w-4 h-4 text-blue-400" />
                        <span className="text-sm font-semibold text-blue-200">
                          <TooltipTerm content="Leadership characteristics that become more prominent in specific situations or environments">
                            Contextual Traits
                          </TooltipTerm>
                        </span>
                      </div>

                    </div>
                    <p className="text-xs text-blue-100 mb-3">Emerge most in certain situations</p>
                    
                    <div className="space-y-2">
                      {((leadershipProfile?.traits && Array.isArray(leadershipProfile.traits)) ? leadershipProfile.traits : ['People-focused', 'Organized', 'Dependable', 'Patient']).slice(0, 4).map((trait, index) => (
                        <div key={index} className="bg-blue-800/40 rounded p-2 flex items-center justify-between">
                          <TooltipTerm content={`${trait === 'People-focused' ? 'Prioritizing the needs, development, and well-being of team members' : trait === 'Organized' ? 'Maintaining structure, systems, and clear processes in your leadership approach' : trait === 'Dependable' ? 'Being reliable and consistent in your commitments and leadership decisions' : trait === 'Patient' ? 'Taking time to listen, consider different perspectives, and allow processes to unfold naturally' : 'A leadership trait that influences how you approach different situations'}`}>
                            <span className="text-xs text-blue-100">● {trait}</span>
                          </TooltipTerm>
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
                    
                    {/* Contextual Traits Effectiveness Chart */}
                    <div className="mt-4 bg-blue-900/40 rounded p-3">
                      <div className="flex items-center gap-2 mb-3">
                        <BarChart className="w-3 h-3 text-blue-400" />
                        <span className="text-xs font-medium text-blue-200">Situational Effectiveness</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-blue-100">Crisis Management</span>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-1 bg-blue-800 rounded">
                              <div className="w-9 h-1 bg-blue-400 rounded"></div>
                            </div>
                            <span className="text-blue-300">75%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-blue-100">Team Building</span>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-1 bg-blue-800 rounded">
                              <div className="w-10 h-1 bg-green-400 rounded"></div>
                            </div>
                            <span className="text-green-300">85%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-blue-100">Innovation Projects</span>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-1 bg-blue-800 rounded">
                              <div className="w-8 h-1 bg-purple-400 rounded"></div>
                            </div>
                            <span className="text-purple-300">68%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-blue-100">Daily Operations</span>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-1 bg-blue-800 rounded">
                              <div className="w-11 h-1 bg-amber-400 rounded"></div>
                            </div>
                            <span className="text-amber-300">92%</span>
                          </div>
                        </div>
                      </div>
                    </div>
              </div>
            </div>
            
            {/* Leadership Philosophy */}
            <div className="w-full">
              <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Lightbulb className="w-4 h-4 text-amber-400" />
                        <span className="text-sm font-semibold text-amber-200">
                          <TooltipTerm content="Your core beliefs and principles about what effective leadership means and how it should be practiced">
                            Leadership Philosophy
                          </TooltipTerm>
                        </span>
                      </div>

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
                        <span className="text-xs text-amber-200">
                          <TooltipTerm content="Your ability to see and communicate future possibilities and goals for your team or organization">
                            Vision
                          </TooltipTerm>
                        </span>
                      </div>
                      <div className="text-center">
                        <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-amber-400/20 border border-amber-400/50 flex items-center justify-center">
                          <Heart className="w-4 h-4 text-amber-400" />
                        </div>
                        <span className="text-xs text-amber-200">
                          <TooltipTerm content="The fundamental principles and beliefs that guide your leadership decisions and behavior">
                            Values
                          </TooltipTerm>
                        </span>
                      </div>
                      <div className="text-center">
                        <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-amber-400/20 border border-amber-400/50 flex items-center justify-center">
                          <Target className="w-4 h-4 text-amber-400" />
                        </div>
                        <span className="text-xs text-amber-200">
                          <TooltipTerm content="How you translate your vision and values into concrete steps and measurable results">
                            Action
                          </TooltipTerm>
                        </span>
                      </div>
                    </div>
                    
                    {/* Philosophy Alignment Table */}
                    <div className="mt-4 bg-amber-900/40 rounded p-3">
                      <div className="flex items-center gap-2 mb-3">
                        <Lightbulb className="w-3 h-3 text-amber-400" />
                        <span className="text-xs font-medium text-amber-200">Philosophy in Action</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Star className="w-3 h-3 text-amber-400" />
                            <span className="text-amber-100">Decision Making</span>
                          </div>
                          <span className="text-amber-300">Values-Driven</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Users className="w-3 h-3 text-blue-400" />
                            <span className="text-amber-100">Team Engagement</span>
                          </div>
                          <span className="text-blue-300">Collaborative</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Target className="w-3 h-3 text-green-400" />
                            <span className="text-amber-100">Goal Setting</span>
                          </div>
                          <span className="text-green-300">Vision-Aligned</span>
                        </div>
                      </div>
                    </div>
              </div>
            </div>
            
            {/* Growth Areas & Stress Responses */}
            <div className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Growth Areas */}
                    <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-teal-400" />
                          <span className="text-sm font-semibold text-teal-200">
                            <TooltipTerm content="Specific leadership skills and competencies you're actively working to develop and improve">
                              Growth Areas
                            </TooltipTerm>
                          </span>
                        </div>
  
                      </div>
                      <p className="text-xs text-teal-100 mb-2">Identified through module insights</p>
                      <div className="text-xs text-teal-100">
                        🌱 <TooltipTerm content="Communication clarity: Being clear, concise, and understandable when sharing information. Decision confidence: Making choices with assurance and conviction.">
                          {(leadershipProfile?.growthAreas || ['Communication clarity', 'Decision confidence']).join(', ') || 'New growth opportunities identified as you progress through modules'}
                        </TooltipTerm>
                      </div>
                      
                      {/* Growth Progress Chart */}
                      <div className="mt-3 bg-teal-900/40 rounded p-2">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-3 h-3 text-teal-400" />
                          <span className="text-xs font-medium text-teal-200">Growth Progress</span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-teal-100">This Month</span>
                            <div className="flex items-center gap-1">
                              <ArrowUp className="w-3 h-3 text-green-400" />
                              <span className="text-green-300">+12%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-teal-100">Next Target</span>
                            <span className="text-teal-300">Advanced</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Stress Responses */}
                    <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-rose-400" />
                          <span className="text-sm font-semibold text-rose-200">
                            <TooltipTerm content="How you typically react and behave when facing pressure, challenges, or high-stress situations">
                              Stress Responses
                            </TooltipTerm>
                          </span>
                        </div>
  
                      </div>
                      <p className="text-xs text-rose-100 mb-2">How you typically respond under pressure</p>
                      <div className="text-xs text-rose-100">
                        🔄 <TooltipTerm content="Seek consensus: Looking for agreement and buy-in from team members when under pressure. Analyze options: Taking time to carefully consider different approaches before acting.">
                          {(leadershipProfile?.stressResponses || ['Seek consensus', 'Analyze options']).join(', ') || 'These responses adapt as you learn better coping strategies through training'}
                        </TooltipTerm>
                      </div>
                      
                      {/* Stress Response Effectiveness Chart */}
                      <div className="mt-3 bg-rose-900/40 rounded p-2">
                        <div className="flex items-center gap-2 mb-2">
                          <Gauge className="w-3 h-3 text-rose-400" />
                          <span className="text-xs font-medium text-rose-200">Response Effectiveness</span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-rose-100">High Pressure</span>
                            <div className="flex items-center gap-1">
                              <Shield className="w-3 h-3 text-blue-400" />
                              <span className="text-blue-300">Adaptive</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-rose-100">Recovery Time</span>
                            <span className="text-green-300">Fast</span>
                          </div>
                        </div>
                      </div>
                    </div>
              </div>
            </div>
            
            {/* Page 1 - New Blank Page */}
            <div className="w-full">
              <div className="rounded p-4 bg-gradient-to-br from-blue-950/80 to-purple-950/80 border border-blue-800/60 shadow-md">
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-blue-100 mb-4">Page 1</h2>
                        <p className="text-lg text-blue-300 mb-6">This is your new blank page, ready for content.</p>
                        <div className="bg-blue-900/40 rounded-lg p-4">
                          <p className="text-sm text-blue-200">
                            This page can be customized with any content you need. You can add:
                          </p>
                          <ul className="text-sm text-blue-200 mt-2 space-y-1">
                            <li>• Custom forms or input fields</li>
                            <li>• Data visualizations</li>
                            <li>• Interactive components</li>
                            <li>• Team collaboration tools</li>
                            <li>• Learning resources</li>
                          </ul>
                        </div>
                      </div>
                    </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Window Sill - Primary Actions with Progress Stats, Status & Tools */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-b from-amber-100 to-amber-200 border-t-4 sm:border-t-8 border-amber-900 shadow-[0_-6px_12px_rgba(0,0,0,0.3),0_2px_4px_rgba(139,69,19,0.2),inset_0_-1px_0_rgba(255,255,255,0.4)] before:absolute before:top-0 before:left-0 before:right-0 before:h-1 sm:before:h-2 before:bg-gradient-to-b before:from-amber-700 before:to-amber-800 before:shadow-[0_-4px_8px_rgba(0,0,0,0.4)] z-40 sm:pt-3 sm:pb-3 pt-[23px] pb-[23px]">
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
            <StarCompassAssessment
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