import { useState, useEffect, memo } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, User, Save, Camera, Settings, Target, Calendar, Award } from "lucide-react";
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

const Profile = memo(() => {
  const { user, isLoading } = useAuth();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<UserProfile>>({});

  const { data: profile } = useQuery<UserProfile>({
    queryKey: ["/api/profile"],
    retry: false,
  });

  // Mock profile data for demonstration
  const mockProfile: UserProfile = {
    id: user?.id || "1",
    email: user?.email || "user@example.com",
    firstName: user?.firstName || "John",
    lastName: user?.lastName || "Doe",
    profileImageUrl: user?.profileImageUrl || "",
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
      preferences: { ...prev.preferences, [field]: value }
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
    </div>
  );
});

Profile.displayName = "Profile";
export default Profile;