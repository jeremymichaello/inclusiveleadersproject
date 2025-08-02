import { useState, useEffect, memo } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, User, Save, Camera, Settings, Target, Calendar, Award, Compass, Brain, BarChart3, MessageSquare } from "lucide-react";
import StarCompassAssessment from "@/components/leadership-assessment";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { apiRequest } from "@/lib/queryClient";

interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  profileImageUrl: string;
  bio?: string;
  role?: string;
  organization?: string;
  preferences: {
    emailNotifications: boolean;
    progressReminders: boolean;
    teamUpdates: boolean;
    theme: 'light' | 'dark' | 'auto';
    language: string;
  };
  stats: {
    modulesCompleted: number;
    totalTimeSpent: number;
    streakDays: number;
    achievementsCount: number;
  };
}

interface LeadershipProfile {
  id: string;
  userId: string;
  profileType: string;
  primaryDirection: string;
  secondaryDirection: string;
  traits: string[];
  strengths: string[];
  challenges: string[];
  naturalTendencies: string[];
  stressResponses: string[];
  growthAreas: string[];
  communicationStyle: string;
  decisionMakingStyle: string;
  leadershipPhilosophy: string;
  createdAt: string;
  updatedAt: string;
}

interface UserAnalytics {
  id: string;
  userId: string;
  loginStreak: number;
  totalLogins: number;
  modulesStarted: number;
  modulesCompleted: number;
  totalTimeSpent: number;
  avgSessionDuration: number;
  lastActiveDate: string;
  engagementScore: number;
  reflectionCount: number;
  discussionParticipation: number;
  peerRecognitionsGiven: number;
  peerRecognitionsReceived: number;
  assessmentsCompleted: number;
  goalsSet: number;
  goalsAchieved: number;
}

const Profile = memo(() => {
  const { user, isLoading } = useAuth();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<UserProfile>>({});
  const [showAssessment, setShowAssessment] = useState(false);

  const { data: profile } = useQuery<UserProfile>({
    queryKey: ["/api/profile"],
    retry: false,
  });

  const { data: leadershipProfile } = useQuery<LeadershipProfile>({
    queryKey: ["/api/profile/leadership"],
    retry: false,
  });

  const { data: userAnalytics } = useQuery<UserAnalytics>({
    queryKey: ["/api/analytics/user"],
    retry: false,
  });

  const { data: units = [] } = useQuery<any[]>({
    queryKey: ["/api/units"],
    retry: false,
  });

  const { data: userProgress = [] } = useQuery<any[]>({
    queryKey: ["/api/progress/user"],
    retry: false,
  });

  // Mock profile data for demonstration  
  const mockProfile: UserProfile = {
    id: (user as any)?.id || "1",
    email: (user as any)?.email || "user@example.com", 
    firstName: (user as any)?.firstName || "John",
    lastName: (user as any)?.lastName || "Doe",
    profileImageUrl: (user as any)?.profileImageUrl || "",
    bio: "Passionate about inclusive leadership and creating positive organizational change.",
    role: "Developer",
    organization: "Inclusive Leaders Project",
    preferences: {
      emailNotifications: true,
      progressReminders: true,
      teamUpdates: false,
      theme: 'auto',
      language: 'en'
    },
    stats: {
      modulesCompleted: 7,
      totalTimeSpent: 420, // minutes
      streakDays: 5,
      achievementsCount: 3
    }
  };

  const userProfile = profile || mockProfile;

  useEffect(() => {
    setFormData(userProfile);
  }, [userProfile]);

  const updateProfileMutation = useMutation({
    mutationFn: async (updates: Partial<UserProfile>) => {
      return apiRequest("PATCH", "/api/profile", updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/profile"] });
      setIsEditing(false);
    },
  });

  const handleSave = () => {
    updateProfileMutation.mutate(formData);
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePreferenceChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      preferences: { 
        emailNotifications: prev.preferences?.emailNotifications || false,
        progressReminders: prev.preferences?.progressReminders || false,
        teamUpdates: prev.preferences?.teamUpdates || false,
        theme: prev.preferences?.theme || 'auto',
        language: prev.preferences?.language || 'en',
        ...prev.preferences, 
        [field]: value 
      }
    }));
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-400"></div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/">
            <button className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition-colors mb-8">
              <ArrowLeft className="h-5 w-5" />
              Back to Dashboard
            </button>
          </Link>

          <div className="content-card p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-orange-400 rounded-full flex items-center justify-center">
                    {userProfile.profileImageUrl ? (
                      <img
                        src={userProfile.profileImageUrl}
                        alt={`Profile picture of ${userProfile.firstName} ${userProfile.lastName}`}
                        className="w-24 h-24 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl font-bold text-gray-900" aria-label={`${userProfile.firstName} ${userProfile.lastName} initials`}>
                        {userProfile.firstName?.[0]}{userProfile.lastName?.[0]}
                      </span>
                    )}
                  </div>
                  <button 
                    className="absolute bottom-0 right-0 bg-gray-700 rounded-full p-2 hover:bg-gray-600 focus:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-gray-900 transition-colors"
                    aria-label="Change profile picture"
                  >
                    <Camera className="h-4 w-4 text-gray-100" aria-hidden="true" />
                  </button>
                </div>
                <div>
                  <h1 className="font-serif text-3xl font-bold gradient-text mb-2">
                    {userProfile.firstName} {userProfile.lastName}
                  </h1>
                  <p className="text-gray-100 mb-1 font-medium">{userProfile.role} • {userProfile.organization}</p>
                  <p className="text-gray-200">{userProfile.email}</p>
                </div>
              </div>
              
              <Button
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                disabled={updateProfileMutation.isPending}
                className="bg-orange-600 hover:bg-orange-700 focus:bg-orange-700 text-white border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-gray-900"
                aria-describedby={isEditing ? "save-profile-help" : "edit-profile-help"}
              >
                {isEditing ? (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
                  </>
                ) : (
                  <>
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Profile
                  </>
                )}
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <Target className="h-6 w-6 mx-auto mb-2 text-orange-400" />
                  <p className="text-2xl font-bold text-orange-400">{userProfile.stats.modulesCompleted}</p>
                  <p className="text-xs text-gray-200 font-medium">Modules Completed</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <Calendar className="h-6 w-6 mx-auto mb-2 text-blue-400" />
                  <p className="text-2xl font-bold text-blue-400">{Math.round(userProfile.stats.totalTimeSpent / 60)}h</p>
                  <p className="text-xs text-gray-200 font-medium">Time Invested</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-2">🔥</div>
                  <p className="text-2xl font-bold text-green-400">{userProfile.stats.streakDays}</p>
                  <p className="text-xs text-gray-200 font-medium">Day Streak</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <Award className="h-6 w-6 mx-auto mb-2 text-purple-400" />
                  <p className="text-2xl font-bold text-purple-400">{userProfile.stats.achievementsCount}</p>
                  <p className="text-xs text-gray-200 font-medium">Achievements</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Leadership Profile Section */}
      {leadershipProfile && (
        <section className="relative z-10 pb-8 px-4" aria-labelledby="leadership-profile-heading">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-gray-800/60 via-gray-800/40 to-gray-900/60 border-orange-700/50 shadow-2xl">
              <CardHeader className="pb-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-500/20 rounded-lg">
                      <Compass className="h-8 w-8 text-orange-400" aria-hidden="true" />
                    </div>
                    <div>
                      <CardTitle id="leadership-profile-heading" className="text-2xl font-serif gradient-text">
                        Your Leadership Compass
                      </CardTitle>
                      <p className="text-orange-300 font-medium">{leadershipProfile.profileType} Primary Tendency</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => setShowAssessment(true)}
                    className="bg-orange-600 hover:bg-orange-700 focus:bg-orange-700 text-white border-orange-500 flex items-center gap-2 shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-gray-800"
                    size="sm"
                    aria-describedby="retake-assessment-help"
                  >
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    Retake Assessment
                  </Button>
                  <div id="retake-assessment-help" className="sr-only">
                    Opens the STAR Compass assessment to reflect your current leadership headspace
                  </div>
                </div>
                
                {/* Key Messaging About Evolution */}
                <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-700/40 rounded-xl p-6 mb-6">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg flex-shrink-0 mt-1">
                      <Brain className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-blue-200 font-semibold text-lg">Your Evolving Leadership Profile</h3>
                      <p className="text-blue-50 leading-relaxed font-medium">
                        Leadership is contextual and adaptive. Your profile represents patterns and tendencies, not fixed traits. 
                        As you engage with training modules, <strong className="text-white">every aspect of this profile evolves</strong> — your strengths deepen, 
                        new traits emerge, growth areas are identified, and your leadership philosophy matures.
                      </p>
                      <div className="grid md:grid-cols-2 gap-4 mt-4">
                        <div className="bg-blue-800/40 border border-blue-600/30 rounded-lg p-3">
                          <p className="text-blue-100 text-sm font-semibold mb-1">📍 Contextual Nature</p>
                          <p className="text-blue-50 text-sm font-medium">
                            While {leadershipProfile.profileType} represents your primary tendency, you naturally shift between 
                            all compass directions based on what each situation requires.
                          </p>
                        </div>
                        <div className="bg-purple-800/40 border border-purple-600/30 rounded-lg p-3">
                          <p className="text-purple-100 text-sm font-semibold mb-1">🌱 Continuous Growth</p>
                          <p className="text-purple-50 text-sm font-medium">
                            Each module updates your profile based on new insights, reflections, and learning experiences. 
                            Your leadership identity grows with you.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Assessment Retake Info */}
                <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-700/40 rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-green-500/20 rounded-lg">
                      <Compass className="h-4 w-4 text-green-400" />
                    </div>
                    <div>
                      <p className="text-green-200 text-sm font-medium">Reflect Your Current Headspace</p>
                      <p className="text-green-50 text-sm font-medium">
                        Retake the STAR Compass assessment anytime to explore how your leadership approach shifts with different challenges. 
                        Each assessment captures your current mindset and perspective.
                      </p>
                    </div>
                  </div>
                  {leadershipProfile.updatedAt && (
                    <p className="text-green-100 text-xs mt-2 text-center font-medium">
                      Profile last evolved: {new Date(leadershipProfile.updatedAt).toLocaleDateString('en-US', { 
                        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
                      })}
                    </p>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-8">
                {/* Core Leadership Dimensions */}
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Left Column: Strengths & Traits */}
                  <div className="space-y-6">
                    <section aria-labelledby="strengths-heading" className="bg-gradient-to-br from-orange-900/20 to-red-900/20 border border-orange-700/30 rounded-xl p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-orange-500/20 rounded-lg">
                          <Target className="h-5 w-5 text-orange-400" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 id="strengths-heading" className="text-lg font-semibold text-orange-200 flex items-center gap-2">
                            Primary Strengths
                            <span className="text-xs bg-gradient-to-r from-green-600 to-emerald-600 text-white px-2 py-1 rounded-full shadow-sm font-semibold" role="status" aria-label="This section evolves with module completion">🔄 Evolving</span>
                          </h3>
                          <p className="text-orange-100 text-sm font-medium">Most prominent in {leadershipProfile.profileType} scenarios</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {(leadershipProfile.strengths || []).map((strength, index) => (
                          <span key={index} className="px-3 py-2 text-sm bg-gradient-to-r from-orange-700/60 to-red-700/60 text-orange-50 rounded-lg border border-orange-500/50 shadow-sm font-medium">
                            ✦ {strength}
                          </span>
                        ))}
                      </div>
                      <p className="text-orange-100 text-xs mt-3 italic font-medium">
                        💡 These strengths deepen and expand as you complete training modules
                      </p>
                    </section>
                    
                    <section aria-labelledby="traits-heading" className="bg-gradient-to-br from-blue-900/20 to-indigo-900/20 border border-blue-700/30 rounded-xl p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-blue-500/20 rounded-lg">
                          <Brain className="h-5 w-5 text-blue-400" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 id="traits-heading" className="text-lg font-semibold text-blue-200 flex items-center gap-2">
                            Contextual Traits
                            <span className="text-xs bg-gradient-to-r from-green-600 to-emerald-600 text-white px-2 py-1 rounded-full shadow-sm font-semibold" role="status" aria-label="This section evolves with module completion">🔄 Evolving</span>
                          </h3>
                          <p className="text-blue-100 text-sm font-medium">Emerge most in certain situations</p>
                        </div>
                      </div>
                      <ul className="space-y-2" role="list">
                        {(leadershipProfile.traits || []).map((trait, index) => (
                          <li key={index} className="flex items-center gap-3 text-sm text-blue-50 bg-blue-800/40 border border-blue-600/30 rounded-lg p-2 font-medium">
                            <span className="w-2 h-2 bg-blue-300 rounded-full flex-shrink-0" aria-hidden="true"></span>
                            <span>{trait}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-blue-100 text-xs mt-3 italic font-medium">
                        🌟 New traits emerge as you develop through module experiences
                      </p>
                    </section>
                  </div>
                  
                  {/* Right Column: Communication & Philosophy */}
                  <div className="space-y-6">
                    <section aria-labelledby="communication-heading" className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-700/30 rounded-xl p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-purple-500/20 rounded-lg">
                          <MessageSquare className="h-5 w-5 text-purple-400" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 id="communication-heading" className="text-lg font-semibold text-purple-200 flex items-center gap-2">
                            Communication Style
                            <span className="text-xs bg-gradient-to-r from-green-600 to-emerald-600 text-white px-2 py-1 rounded-full shadow-sm font-semibold" role="status" aria-label="This section evolves with module completion">🔄 Evolving</span>
                          </h3>
                        </div>
                      </div>
                      <div className="bg-purple-800/40 border border-purple-600/30 rounded-lg p-4 mb-4">
                        <p className="text-purple-50 leading-relaxed font-medium">{leadershipProfile.communicationStyle}</p>
                      </div>
                      <p className="text-purple-100 text-xs italic font-medium">
                        💬 Your communication style refines through feedback and module insights
                      </p>
                    </section>
                    
                    <section className="bg-gradient-to-br from-amber-900/20 to-yellow-900/20 border border-amber-700/30 rounded-xl p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-amber-500/20 rounded-lg">
                          <Compass className="h-5 w-5 text-amber-400" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-amber-200 flex items-center gap-2">
                            Leadership Philosophy
                            <span className="text-xs bg-gradient-to-r from-green-600 to-emerald-600 text-white px-2 py-1 rounded-full shadow-sm font-semibold" role="status" aria-label="This section evolves with module completion">🔄 Evolving</span>
                          </h3>
                        </div>
                      </div>
                      <div className="bg-amber-800/40 border border-amber-600/30 rounded-lg p-4 mb-4">
                        <p className="text-amber-50 leading-relaxed font-medium">{leadershipProfile.leadershipPhilosophy}</p>
                      </div>
                      <p className="text-amber-100 text-xs italic font-medium">
                        🎯 This philosophy grows and adapts based on your module reflections and feedback
                      </p>
                    </section>
                  </div>
                </div>
                
                <Separator className="bg-gradient-to-r from-transparent via-gray-600 to-transparent" />
                
                {/* Growth & Development Areas */}
                <div className="grid md:grid-cols-2 gap-6">
                  <section aria-labelledby="growth-areas-heading" className="bg-gradient-to-br from-teal-900/20 to-cyan-900/20 border border-teal-700/30 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-teal-500/20 rounded-lg">
                        <Target className="h-5 w-5 text-teal-400" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 id="growth-areas-heading" className="text-lg font-semibold text-teal-200 flex items-center gap-2">
                          Growth Areas
                          <span className="text-xs bg-gradient-to-r from-green-600 to-emerald-600 text-white px-2 py-1 rounded-full shadow-sm">Evolving</span>
                        </h3>
                        <p className="text-teal-100 text-sm font-medium">Identified through module insights</p>
                      </div>
                    </div>
                    <ul className="space-y-2" role="list">
                      {(leadershipProfile.growthAreas || []).map((area, index) => (
                        <li key={index} className="flex items-center gap-3 text-sm text-teal-50 bg-teal-800/40 border border-teal-600/30 rounded-lg p-3 font-medium">
                          <span className="w-2 h-2 bg-teal-300 rounded-full flex-shrink-0" aria-hidden="true"></span>
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-teal-100 text-xs mt-3 italic font-medium">
                      📈 New growth opportunities identified as you progress through modules
                    </p>
                  </section>
                  
                  <section aria-labelledby="stress-responses-heading" className="bg-gradient-to-br from-rose-900/20 to-pink-900/20 border border-rose-700/30 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-rose-500/20 rounded-lg">
                        <Brain className="h-5 w-5 text-rose-400" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 id="stress-responses-heading" className="text-lg font-semibold text-rose-200 flex items-center gap-2">
                          Stress Responses
                          <span className="text-xs bg-gradient-to-r from-green-600 to-emerald-600 text-white px-2 py-1 rounded-full shadow-sm">Evolving</span>
                        </h3>
                        <p className="text-rose-100 text-sm font-medium">How you typically respond under pressure</p>
                      </div>
                    </div>
                    <ul className="space-y-2" role="list">
                      {(leadershipProfile.stressResponses || []).map((response, index) => (
                        <li key={index} className="flex items-center gap-3 text-sm text-rose-50 bg-rose-800/40 border border-rose-600/30 rounded-lg p-3 font-medium">
                          <span className="w-2 h-2 bg-rose-300 rounded-full flex-shrink-0" aria-hidden="true"></span>
                          <span>{response}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-rose-100 text-xs mt-3 italic font-medium">
                      🧠 These responses adapt as you learn better coping strategies through training
                    </p>
                  </section>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* Progress Report Section */}
      <section className="relative z-10 pb-8 px-4" aria-labelledby="progress-report-heading">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-gray-800/60 via-gray-800/40 to-gray-900/60 border-blue-700/50 shadow-2xl" role="region" aria-labelledby="progress-report-heading">
            <CardHeader className="pb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <BarChart3 className="h-8 w-8 text-blue-400" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="progress-report-heading" className="text-2xl font-serif gradient-text">
                    Learning Progress Report
                  </h2>
                  <p className="text-blue-300 font-medium">Module completion across all compass directions</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-blue-900/30 to-indigo-900/30 border border-blue-700/40 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-blue-500/20 rounded-lg">
                    <Target className="h-4 w-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm font-medium">Comprehensive Learning Journey</p>
                    <p className="text-blue-100 text-sm font-medium">
                      Track your progress through each compass direction and module. Your learning journey is unique 
                      and builds leadership capabilities across all dimensions.
                    </p>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                {units.map((unit, unitIndex) => {
                  const unitProgress = userProgress.filter(p => p.module?.unitId === unit.id) || [];
                  const completedModules = unitProgress.filter(p => p.status === 'completed').length;
                  const totalModules = 8; // Each unit has 8 modules
                  const progressPercentage = Math.round((completedModules / totalModules) * 100);
                  
                  // Unit color mapping
                  const unitColors = {
                    'NORTH': { 
                      bg: 'from-red-900/20 to-orange-900/20', 
                      border: 'border-red-700/30',
                      text: 'text-red-200',
                      accent: 'text-red-400',
                      progress: 'bg-red-500',
                      icon: '🧭'
                    },
                    'EAST': { 
                      bg: 'from-yellow-900/20 to-amber-900/20', 
                      border: 'border-yellow-700/30',
                      text: 'text-yellow-200',
                      accent: 'text-yellow-400',
                      progress: 'bg-yellow-500',
                      icon: '⚡'
                    },
                    'SOUTH': { 
                      bg: 'from-green-900/20 to-emerald-900/20', 
                      border: 'border-green-700/30',
                      text: 'text-green-200',
                      accent: 'text-green-400',
                      progress: 'bg-green-500',
                      icon: '🤝'
                    },
                    'WEST': { 
                      bg: 'from-blue-900/20 to-indigo-900/20', 
                      border: 'border-blue-700/30',
                      text: 'text-blue-200',
                      accent: 'text-blue-400',
                      progress: 'bg-blue-500',
                      icon: '🎯'
                    }
                  };
                  
                  const unitColor = unitColors[unit.direction as keyof typeof unitColors] || unitColors['NORTH'];
                  
                  return (
                    <div key={unit.id} className={`bg-gradient-to-br ${unitColor.bg} ${unitColor.border} border rounded-xl p-6`}>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="text-2xl">{unitColor.icon}</div>
                        <div>
                          <h3 className={`text-lg font-semibold ${unitColor.text} flex items-center gap-2`}>
                            {unit.title}
                          </h3>
                          <p className={`text-sm ${unitColor.accent} font-medium`}>
                            {unit.direction} • {completedModules}/{totalModules} completed
                          </p>
                        </div>
                      </div>
                      
                      {/* Overall Unit Progress Bar */}
                      <div className="mb-6">
                        <div className="flex justify-between items-center mb-2">
                          <span className={`text-sm font-medium ${unitColor.text}`}>Overall Progress</span>
                          <span className={`text-sm font-bold ${unitColor.accent}`}>{progressPercentage}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-3 shadow-inner">
                          <div 
                            className={`${unitColor.progress} h-3 rounded-full transition-all duration-500 shadow-sm`} 
                            style={{ width: `${progressPercentage}%` }}
                            role="progressbar"
                            aria-valuenow={progressPercentage}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label={`${unit.title} completion: ${progressPercentage}%`}
                          ></div>
                        </div>
                      </div>
                      
                      {/* Individual Module Progress Grid */}
                      <div>
                        <h4 className={`text-sm font-semibold ${unitColor.text} mb-3 flex items-center gap-2`}>
                          <span className="w-1.5 h-1.5 bg-current rounded-full"></span>
                          Module Progress
                        </h4>
                        <div className="grid grid-cols-4 gap-2">
                          {Array.from({ length: 8 }, (_, moduleIndex) => {
                            const moduleNumber = moduleIndex + 1;
                            const moduleId = `${unit.direction?.toLowerCase() || 'unknown'}-${moduleNumber}`;
                            const moduleProgress = unitProgress.find(p => p.module?.id === moduleId);
                            const isCompleted = moduleProgress?.status === 'completed';
                            const isInProgress = moduleProgress?.status === 'in_progress';
                            const progressValue = moduleProgress?.progressPercentage || 0;
                            
                            return (
                              <div 
                                key={moduleIndex}
                                className={`relative aspect-square rounded-lg border-2 flex items-center justify-center text-xs font-bold transition-all duration-300 hover:scale-105 ${
                                  isCompleted 
                                    ? `${unitColor.progress} border-current text-white shadow-lg` 
                                    : isInProgress 
                                    ? `bg-gray-600 ${unitColor.border} ${unitColor.text} border-dashed` 
                                    : 'bg-gray-800 border-gray-600 text-gray-500'
                                }`}
                                title={`Module ${moduleNumber}: ${isCompleted ? 'Completed' : isInProgress ? `${progressValue}% complete` : 'Not started'}`}
                                role="button"
                                tabIndex={0}
                                aria-label={`Module ${moduleNumber} of ${unit.title}: ${isCompleted ? 'Completed' : isInProgress ? `${progressValue}% in progress` : 'Not started'}`}
                              >
                                {isCompleted && (
                                  <span className="absolute -top-1 -right-1 text-xs">✨</span>
                                )}
                                <span>{moduleNumber}</span>
                                {isInProgress && progressValue > 0 && (
                                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700 rounded-b">
                                    <div 
                                      className={`h-full ${unitColor.progress} rounded-b transition-all duration-300`}
                                      style={{ width: `${progressValue}%` }}
                                    ></div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        
                        {/* Module Legend */}
                        <div className="mt-4 flex flex-wrap gap-3 text-xs">
                          <div className="flex items-center gap-1">
                            <div className={`w-3 h-3 ${unitColor.progress} rounded border`}></div>
                            <span className={unitColor.text}>Completed</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className={`w-3 h-3 bg-gray-600 rounded border-dashed ${unitColor.border} border`}></div>
                            <span className={unitColor.text}>In Progress</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="w-3 h-3 bg-gray-800 rounded border border-gray-600"></div>
                            <span className={unitColor.text}>Not Started</span>
                          </div>
                        </div>
                      </div>
                      
                      {unit.description && (
                        <div className="mt-4 pt-4 border-t border-gray-600/30">
                          <p className={`text-sm ${unitColor.text} opacity-90 leading-relaxed`}>
                            {unit.description}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              
              {/* Overall Summary */}
              <div className="mt-8 bg-gradient-to-r from-gray-800/40 to-gray-700/40 border border-gray-600/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-100 mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-orange-400" aria-hidden="true" />
                  Learning Journey Summary
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-400 mb-1">
                      {userProgress.filter(p => p.status === 'completed').length}
                    </div>
                    <p className="text-sm text-gray-300 font-medium">Modules Completed</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-400 mb-1">
                      {userProgress.filter(p => p.status === 'in_progress').length}
                    </div>
                    <p className="text-sm text-gray-300 font-medium">In Progress</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400 mb-1">
                      {Math.round((userProgress.filter(p => p.status === 'completed').length / (units.length * 8)) * 100) || 0}%
                    </div>
                    <p className="text-sm text-gray-300 font-medium">Overall Completion</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Enhanced Analytics Section */}
      {userAnalytics && (
        <div className="relative z-10 pb-8 px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-r from-orange-900/50 to-red-900/50 border-orange-700">
              <CardHeader>
                <CardTitle className="text-orange-400 flex items-center gap-2">
                  <BarChart3 className="h-6 w-6" />
                  Leadership Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-400">{userAnalytics.engagementScore}%</div>
                    <p className="text-xs text-gray-400">Engagement Score</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">{userAnalytics.reflectionCount}</div>
                    <p className="text-xs text-gray-400">Reflections</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">{userAnalytics.peerRecognitionsGiven}</div>
                    <p className="text-xs text-gray-400">Recognition Given</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">{userAnalytics.assessmentsCompleted}</div>
                    <p className="text-xs text-gray-400">Assessments</p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-orange-300 mb-3">Learning Progress</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-300">Modules Completed</span>
                          <span className="text-orange-400">{userAnalytics.modulesCompleted}/{userAnalytics.modulesStarted}</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-orange-400 h-2 rounded-full" 
                            style={{ width: `${(userAnalytics.modulesCompleted / Math.max(userAnalytics.modulesStarted, 1)) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-300">Goals Achieved</span>
                          <span className="text-green-400">{userAnalytics.goalsAchieved}/{userAnalytics.goalsSet}</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-green-400 h-2 rounded-full" 
                            style={{ width: `${(userAnalytics.goalsAchieved / Math.max(userAnalytics.goalsSet, 1)) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-orange-300 mb-3">Collaboration Stats</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-300 text-sm">Discussion Participation</span>
                        <span className="text-blue-400">{userAnalytics.discussionParticipation}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-300 text-sm">Recognition Received</span>
                        <span className="text-purple-400">{userAnalytics.peerRecognitionsReceived}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-300 text-sm">Average Session</span>
                        <span className="text-yellow-400">{Math.round(userAnalytics.avgSessionDuration)} min</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-300 text-sm">Total Time</span>
                        <span className="text-orange-400">{Math.round(userAnalytics.totalTimeSpent / 60)}h</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Profile Content */}
      <div className="relative z-10 pb-12 px-4">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          
          {/* Personal Information */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-orange-400 flex items-center gap-2">
                <User className="h-5 w-5" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName" className="text-gray-300">First Name</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName || ""}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    disabled={!isEditing}
                    className="bg-gray-700 border-gray-600 text-gray-300"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName" className="text-gray-300">Last Name</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName || ""}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    disabled={!isEditing}
                    className="bg-gray-700 border-gray-600 text-gray-300"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="email" className="text-gray-300">Email</Label>
                <Input
                  id="email"
                  value={formData.email || ""}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  disabled={!isEditing}
                  className="bg-gray-700 border-gray-600 text-gray-300"
                />
              </div>

              <div>
                <Label htmlFor="role" className="text-gray-300">Role</Label>
                <Input
                  id="role"
                  value={formData.role || ""}
                  onChange={(e) => handleInputChange("role", e.target.value)}
                  disabled={!isEditing}
                  className="bg-gray-700 border-gray-600 text-gray-300"
                />
              </div>

              <div>
                <Label htmlFor="organization" className="text-gray-300">Organization</Label>
                <Input
                  id="organization"
                  value={formData.organization || ""}
                  onChange={(e) => handleInputChange("organization", e.target.value)}
                  disabled={!isEditing}
                  className="bg-gray-700 border-gray-600 text-gray-300"
                />
              </div>

              <div>
                <Label htmlFor="bio" className="text-gray-300">Bio</Label>
                <Textarea
                  id="bio"
                  value={formData.bio || ""}
                  onChange={(e) => handleInputChange("bio", e.target.value)}
                  disabled={!isEditing}
                  placeholder="Tell us about yourself and your leadership journey..."
                  className="bg-gray-700 border-gray-600 text-gray-300 min-h-[100px]"
                />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-8">
            {/* Quick Actions */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-orange-400 flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Leadership Tools
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {!leadershipProfile ? (
                  <div className="space-y-3">
                    <Button 
                      onClick={() => setShowAssessment(true)}
                      className="w-full themed-btn" 
                      size="sm"
                    >
                      <Compass className="h-4 w-4 mr-2" />
                      Take STAR Compass Assessment
                    </Button>
                    <div className="bg-orange-900/20 border border-orange-700/30 rounded-lg p-3">
                      <p className="text-orange-200 text-xs">
                        <strong>Take it anytime:</strong> You can retake this assessment whenever you face new challenges or want to reflect on how your leadership headspace has evolved.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Button 
                      onClick={() => setShowAssessment(true)}
                      className="w-full themed-btn" 
                      size="sm"
                    >
                      <Compass className="h-4 w-4 mr-2" />
                      Retake STAR Compass
                    </Button>
                    <div className="bg-blue-900/20 border border-blue-700/30 rounded-lg p-3">
                      <p className="text-blue-200 text-xs">
                        <strong>Reflect on your current headspace:</strong> Retake anytime to explore how your leadership approach shifts with different challenges.
                      </p>
                    </div>
                  </div>
                )}
                <Button 
                  variant="outline" 
                  className="w-full" 
                  size="sm"
                  disabled
                  title="Progress Report feature coming soon"
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Progress Report (Coming Soon)
                </Button>
              </CardContent>
            </Card>

            {/* Preferences */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-orange-400 flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium text-gray-300 mb-3">Notifications</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="emailNotifications" className="text-gray-400">Email Notifications</Label>
                      <Switch
                        id="emailNotifications"
                        checked={formData.preferences?.emailNotifications || false}
                        onCheckedChange={(checked) => handlePreferenceChange("emailNotifications", checked)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="progressReminders" className="text-gray-400">Progress Reminders</Label>
                      <Switch
                        id="progressReminders"
                        checked={formData.preferences?.progressReminders || false}
                        onCheckedChange={(checked) => handlePreferenceChange("progressReminders", checked)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="teamUpdates" className="text-gray-400">Team Updates</Label>
                      <Switch
                        id="teamUpdates"
                        checked={formData.preferences?.teamUpdates || false}
                        onCheckedChange={(checked) => handlePreferenceChange("teamUpdates", checked)}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                </div>

                <Separator className="bg-gray-700" />

                <div>
                  <h4 className="font-medium text-gray-300 mb-3">Display</h4>
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="theme" className="text-gray-400">Theme</Label>
                      <Select
                        value={formData.preferences?.theme || "auto"}
                        onValueChange={(value) => handlePreferenceChange("theme", value)}
                        disabled={!isEditing}
                      >
                        <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          <SelectItem value="light">Light</SelectItem>
                          <SelectItem value="dark">Dark</SelectItem>
                          <SelectItem value="auto">Auto</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="language" className="text-gray-400">Language</Label>
                      <Select
                        value={formData.preferences?.language || "en"}
                        onValueChange={(value) => handlePreferenceChange("language", value)}
                        disabled={!isEditing}
                      >
                        <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Español</SelectItem>
                          <SelectItem value="fr">Français</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Modal Components */}
      {showAssessment && (
        <StarCompassAssessment
          onComplete={() => {
            setShowAssessment(false);
            queryClient.invalidateQueries({ queryKey: ["/api/profile/leadership"] });
          }}
          onCancel={() => setShowAssessment(false)}
        />
      )}
    </div>
  );
});

Profile.displayName = "Profile";
export default Profile;