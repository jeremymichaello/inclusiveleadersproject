import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Brain, 
  Compass, 
  Target, 
  Heart, 
  TrendingUp, 
  Star, 
  Users, 
  Zap, 
  Award, 
  Shield, 
  Gauge, 
  CircleDot, 
  ArrowUp, 
  Clock, 
  CheckCircle
} from "lucide-react";
import ErrorBoundary from "@/components/error-boundary";
import DashboardLoadingSkeleton from "@/components/dashboard-loading-skeleton";
import { TooltipTerm } from "@/components/tooltip-term";
import StarCompassAssessment from "@/components/leadership-assessment";

export default function Analytics() {
  const { user, isLoading } = useAuth();
  const queryClient = useQueryClient();
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [showRetakeConfirmation, setShowRetakeConfirmation] = useState(false);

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 flex flex-col">
      {/* Header */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Link href="/">
                <button className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition-colors">
                  <ArrowLeft className="h-5 w-5" />
                  Dashboard
                </button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-white">Leadership Profile</h1>
                <p className="text-gray-400">Your personalized leadership analysis and development insights</p>
              </div>
            </div>
          </div>

          {/* Leadership Profile Content */}
          <div className="space-y-6">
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
                          <div key={i} className={`w-1 h-3 rounded-sm ${i < 3 + index ? 'bg-blue-400' : 'bg-blue-800/50'}`}></div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Assessment Modal */}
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
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-800 border border-slate-600 rounded-lg p-6 max-w-md mx-4">
            <h3 className="text-lg font-semibold text-white mb-4">Retake Leadership Assessment</h3>
            <p className="text-gray-300 mb-6">
              This will update your leadership profile with new insights. Your previous responses will be replaced.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowRetakeConfirmation(false);
                  setIsAssessmentOpen(true);
                }}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
              >
                Continue
              </button>
              <button
                onClick={() => setShowRetakeConfirmation(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}