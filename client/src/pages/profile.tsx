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
  learningGoals?: string[];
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
    learningGoals: ["Develop inclusive communication skills", "Build diverse teams", "Create psychological safety"],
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
                        alt="Profile"
                        className="w-24 h-24 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl font-bold text-gray-900">
                        {userProfile.firstName?.[0]}{userProfile.lastName?.[0]}
                      </span>
                    )}
                  </div>
                  <button className="absolute bottom-0 right-0 bg-gray-700 rounded-full p-2 hover:bg-gray-600 transition-colors">
                    <Camera className="h-4 w-4 text-gray-300" />
                  </button>
                </div>
                <div>
                  <h1 className="font-serif text-3xl font-bold gradient-text mb-2">
                    {userProfile.firstName} {userProfile.lastName}
                  </h1>
                  <p className="text-gray-300 mb-1">{userProfile.role} • {userProfile.organization}</p>
                  <p className="text-gray-400">{userProfile.email}</p>
                </div>
              </div>
              
              <Button
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                disabled={updateProfileMutation.isPending}
                className="themed-btn"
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
                  <p className="text-xs text-gray-400">Modules Completed</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <Calendar className="h-6 w-6 mx-auto mb-2 text-blue-400" />
                  <p className="text-2xl font-bold text-blue-400">{Math.round(userProfile.stats.totalTimeSpent / 60)}h</p>
                  <p className="text-xs text-gray-400">Time Invested</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-2">🔥</div>
                  <p className="text-2xl font-bold text-green-400">{userProfile.stats.streakDays}</p>
                  <p className="text-xs text-gray-400">Day Streak</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <Award className="h-6 w-6 mx-auto mb-2 text-purple-400" />
                  <p className="text-2xl font-bold text-purple-400">{userProfile.stats.achievementsCount}</p>
                  <p className="text-xs text-gray-400">Achievements</p>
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
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <CardTitle id="leadership-profile-heading" className="text-gray-100 flex items-center gap-2">
                    <Compass className="h-6 w-6 text-orange-400" aria-hidden="true" />
                    Leadership Compass: {leadershipProfile.profileType} Primary Tendency
                  </CardTitle>
                  <Button
                    onClick={() => setShowAssessment(true)}
                    className="themed-btn flex items-center gap-2"
                    size="sm"
                  >
                    <Compass className="h-4 w-4" />
                    Retake Assessment
                  </Button>
                </div>
                <div className="space-y-3">
                  <p className="text-gray-300 text-sm">
                    Your leadership style is contextual and adaptive. While {leadershipProfile.profileType} represents your primary tendency, 
                    you naturally shift between all compass directions based on what each situation requires.
                  </p>
                  <div className="bg-blue-900/20 border border-blue-700/30 rounded-lg p-3">
                    <p className="text-blue-200 text-sm">
                      <strong>Reflect on your current headspace:</strong> You can retake the STAR Compass assessment anytime to explore how your leadership approach shifts with different challenges and situations. Each assessment captures your current mindset and helps you understand how you're showing up as a leader in the moment.
                    </p>
                  </div>
                  <div className="bg-green-900/20 border border-green-700/30 rounded-lg p-3">
                    <p className="text-green-200 text-sm">
                      <strong>Comprehensive Evolution:</strong> Your entire leadership profile evolves as you engage with training modules. Each module can update your strengths, traits, growth areas, stress responses, communication style, and leadership philosophy based on your learning and reflections.
                    </p>
                    {leadershipProfile.updatedAt && (
                      <p className="text-green-300 text-xs mt-1">
                        Last updated: {new Date(leadershipProfile.updatedAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <section aria-labelledby="strengths-heading">
                    <h3 id="strengths-heading" className="font-semibold text-gray-100 mb-3 flex items-center gap-2">
                      <Target className="h-4 w-4 text-orange-400" aria-hidden="true" />
                      Primary Strengths
                      <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">Evolving</span>
                    </h3>
                    <p className="text-sm text-gray-400 mb-2">Most prominent in {leadershipProfile.profileType} scenarios • Grows with module completion</p>
                    <ul className="space-y-2" role="list">
                      {(leadershipProfile.strengths || []).map((strength, index) => (
                        <li key={index}>
                          <span className="inline-block px-3 py-1 text-sm bg-gray-700 text-gray-200 rounded border border-gray-600">
                            ✓ {strength}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                  
                  <section aria-labelledby="traits-heading">
                    <h3 id="traits-heading" className="font-semibold text-gray-100 mb-3 flex items-center gap-2">
                      <Brain className="h-4 w-4 text-orange-400" aria-hidden="true" />
                      Contextual Traits
                      <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">Evolving</span>
                    </h3>
                    <p className="text-sm text-gray-400 mb-2">Emerge most in certain situations • Develops through training modules</p>
                    <ul className="space-y-2" role="list">
                      {(leadershipProfile.traits || []).map((trait, index) => (
                        <li key={index} className="text-sm text-gray-300 flex items-center gap-2">
                          <span className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0" aria-hidden="true"></span>
                          <span>{trait}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                  
                  <section aria-labelledby="communication-heading">
                    <h3 id="communication-heading" className="font-semibold text-gray-100 mb-3 flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-orange-400" aria-hidden="true" />
                      Communication Style
                    </h3>
                    <p className="text-gray-300 text-sm mb-4">{leadershipProfile.communicationStyle}</p>
                    
                    <h4 className="font-semibold text-gray-100 mb-2 flex items-center gap-2">
                      Leadership Philosophy
                      <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">Evolving</span>
                    </h4>
                    <p className="text-gray-300 text-sm">{leadershipProfile.leadershipPhilosophy}</p>
                    <p className="text-gray-500 text-xs mt-2 italic">
                      This philosophy grows and adapts based on your module reflections and feedback.
                    </p>
                  </section>
                </div>
                
                <Separator className="bg-gray-600 my-6" />
                
                <div className="grid md:grid-cols-2 gap-6">
                  <section aria-labelledby="growth-areas-heading">
                    <h3 id="growth-areas-heading" className="font-semibold text-gray-100 mb-3 flex items-center gap-2">
                      Growth Areas
                      <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">Evolving</span>
                    </h3>
                    <p className="text-sm text-gray-400 mb-2">Updated based on module insights and reflections</p>
                    <ul className="space-y-1" role="list">
                      {(leadershipProfile.growthAreas || []).map((area, index) => (
                        <li key={index} className="text-sm text-gray-300 flex items-center gap-2">
                          <span className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0" aria-hidden="true"></span>
                          <span>Growth area: {area}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                  
                  <section aria-labelledby="stress-responses-heading">
                    <h3 id="stress-responses-heading" className="font-semibold text-gray-100 mb-3 flex items-center gap-2">
                      Stress Responses
                      <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">Evolving</span>
                    </h3>
                    <p className="text-sm text-gray-400 mb-2">Adapts as you learn better coping strategies</p>
                    <ul className="space-y-1" role="list">
                      {(leadershipProfile.stressResponses || []).map((response, index) => (
                        <li key={index} className="text-sm text-gray-300 flex items-center gap-2">
                          <span className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0" aria-hidden="true"></span>
                          <span>Under stress: {response}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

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
            {/* Learning Goals */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-orange-400 flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Learning Goals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {userProfile.learningGoals?.map((goal, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                      <span className="text-gray-300">{goal}</span>
                    </div>
                  ))}
                </div>
                {isEditing && (
                  <Button variant="outline" size="sm" className="mt-4 w-full">
                    Add Goal
                  </Button>
                )}
              </CardContent>
            </Card>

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