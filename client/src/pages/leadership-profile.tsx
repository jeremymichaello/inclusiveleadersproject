import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { Compass, Target, Heart, Lightbulb, TrendingUp, ChevronLeft, ChevronRight, Star, Users, Zap, Brain, Shield, Gauge, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StarCompassAssessment from "@/components/leadership-assessment";
import ErrorBoundary from "@/components/error-boundary";
import DashboardLoadingSkeleton from "@/components/dashboard-loading-skeleton";
import { TooltipTerm } from "@/components/tooltip-term";
import UnitNavigationBanner from "@/components/unit-navigation-banner";
import { User, Team } from '@/types/dashboard';

export default function LeadershipProfile() {
  const { user, isLoading } = useAuth() as { user: User | null; isLoading: boolean };
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [showRetakeConfirmation, setShowRetakeConfirmation] = useState(false);

  const { data: teams = [] } = useQuery<Team[]>({
    queryKey: ["/api/teams/my"],
    retry: false,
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

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-400"></div>
      </div>
    );
  }

  const handleOpenModal = () => {};

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 flex flex-col">
      {/* Professional Navigation Header with Star Logo */}
      <DashboardHeader 
        user={user}
        teams={teams}
        onOpenModal={handleOpenModal}
      />
      {/* Unit Navigation Banner */}
      <UnitNavigationBanner />
      {/* Fixed Left Navigation Button */}
      <button 
        onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
        disabled={currentSlide === 0}
        className="fixed left-4 top-1/2 transform -translate-y-1/2 bg-slate-800/60 border border-slate-600/40 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed z-50"
      >
        <ChevronLeft className="w-6 h-6 text-gold-leaf" />
      </button>
      {/* Fixed Right Navigation Button */}
      <button 
        onClick={() => setCurrentSlide(Math.min(6, currentSlide + 1))}
        disabled={currentSlide === 6}
        className="fixed right-4 top-1/2 transform -translate-y-1/2 bg-slate-800/60 border border-slate-600/40 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed z-50"
      >
        <ChevronRight className="w-6 h-6 text-gold-leaf" />
      </button>
      {/* Main Leadership Journey Display */}
      <main className="relative z-10 flex-1 flex flex-col min-h-0 px-4 mt-[9px] mb-[9px] pt-[18px] pb-[18px]">
        <div className="max-w-4xl mx-auto">
          
          {/* Central Journey Display */}
          {/* Horizontal Slider Container */}
          <div className="relative">
            {/* Slides Container */}
            <div className="overflow-hidden">
              <div 
                className="flex transition-all duration-700 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {/* Slide 0: Enhanced Leadership Overview */}
                <div className="w-full flex-shrink-0 px-2">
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
                
                {/* Slide 1: Evolution Tracking */}
                <div className="w-full flex-shrink-0 px-2">
                  <div className="rounded p-4 bg-indigo-950/80 border border-indigo-800/60 shadow-md h-full">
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
                
                {/* Slide 2: Purpose-Driven Leadership */}
                <div className="w-full flex-shrink-0 px-2">
                  <div className="rounded p-4 bg-gradient-to-br from-green-950/80 to-emerald-950/80 border border-green-800/60 shadow-md h-full">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-green-400" />
                        <span className="text-sm font-semibold text-green-200">Purpose-Driven Leadership</span>
                      </div>
                    </div>
                    
                    <div className="bg-green-900/40 rounded-lg p-3 mb-4">
                      <h3 className="text-sm font-medium text-green-100 mb-2">Leadership Philosophy</h3>
                      <p className="text-xs text-green-200 leading-relaxed">
                        {leadershipProfile?.leadershipPhilosophy || 
                          "Leadership begins with clarity of purpose. When you understand your 'why,' every decision aligns with meaningful impact. True leaders create environments where others discover and pursue their own purpose, building collective momentum toward shared vision."
                        }
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-green-900/60 rounded p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Heart className="w-3 h-3 text-red-400" />
                          <span className="text-xs font-medium text-green-200">Values Alignment</span>
                        </div>
                        <p className="text-xs text-green-100">Authenticity drives trust and engagement</p>
                      </div>
                      <div className="bg-green-900/60 rounded p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Lightbulb className="w-3 h-3 text-yellow-400" />
                          <span className="text-xs font-medium text-green-200">Impact Focus</span>
                        </div>
                        <p className="text-xs text-green-100">Every action creates ripple effects</p>
                      </div>
                    </div>
                    
                    <div className="bg-emerald-900/40 rounded p-3">
                      <p className="text-xs text-emerald-100 leading-relaxed text-center italic">
                        "The most powerful leadership emerges when personal purpose aligns with organizational mission, creating unstoppable momentum for positive change."
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Slide 3: Adaptive Mastery */}
                <div className="w-full flex-shrink-0 px-2">
                  <div className="rounded p-4 bg-gradient-to-br from-orange-950/80 to-amber-950/80 border border-orange-800/60 shadow-md h-full">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-orange-400" />
                        <span className="text-sm font-semibold text-orange-200">Adaptive Mastery</span>
                      </div>
                    </div>
                    
                    <p className="text-xs text-orange-100 mb-4 leading-relaxed">
                      Leadership resilience comes from understanding how you respond to challenges and adapting your approach to maintain effectiveness under pressure.
                    </p>
                    
                    <div className="bg-orange-900/40 rounded-lg p-3 mb-4">
                      <h4 className="text-xs font-medium text-orange-200 mb-2">Stress Response Patterns</h4>
                      {leadershipProfile?.stressResponses && Array.isArray(leadershipProfile.stressResponses) && leadershipProfile.stressResponses.length > 0 ? (
                        <div className="space-y-2">
                          {leadershipProfile.stressResponses.slice(0, 3).map((response, index) => (
                            <div key={index} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1 flex-shrink-0"></div>
                              <p className="text-xs text-orange-100 leading-relaxed">{response}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1 flex-shrink-0"></div>
                            <p className="text-xs text-orange-100 leading-relaxed">Maintains composure through systematic problem-solving</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1 flex-shrink-0"></div>
                            <p className="text-xs text-orange-100 leading-relaxed">Seeks collaborative solutions during high-pressure situations</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1 flex-shrink-0"></div>
                            <p className="text-xs text-orange-100 leading-relaxed">Transforms challenges into learning opportunities</p>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-amber-900/60 rounded p-2 text-center">
                        <Gauge className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                        <p className="text-xs text-amber-100">Pressure</p>
                      </div>
                      <div className="bg-amber-900/60 rounded p-2 text-center">
                        <Shield className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                        <p className="text-xs text-amber-100">Resilience</p>
                      </div>
                      <div className="bg-amber-900/60 rounded p-2 text-center">
                        <CheckCircle className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                        <p className="text-xs text-amber-100">Recovery</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Additional slides would continue here... */}
              </div>
            </div>
            
            {/* Slide Indicators */}
            <div className="flex justify-center gap-1.5 mt-4 px-4">
              {[0, 1, 2, 3].map((index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentSlide === index ? 'w-8 bg-gold-leaf' : 'w-1.5 bg-slate-600'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
      
      {/* Star Compass Assessment Modal */}
      {isAssessmentOpen && (
        <StarCompassAssessment 
          onComplete={() => {
            setIsAssessmentOpen(false);
            queryClient.invalidateQueries({ queryKey: ["/api/profile/leadership"] });
          }}
          onCancel={() => setIsAssessmentOpen(false)} 
        />
      )}
      
      {/* Retake Confirmation Modal */}
      {showRetakeConfirmation && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-white mb-3">Retake Leadership Assessment?</h3>
            <p className="text-sm text-slate-300 mb-6">
              Taking the assessment again will update your leadership profile based on your current perspectives and experiences. This is a great way to track your leadership evolution!
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowRetakeConfirmation(false)}
                className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowRetakeConfirmation(false);
                  setIsAssessmentOpen(true);
                }}
                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
              >
                Retake Assessment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}