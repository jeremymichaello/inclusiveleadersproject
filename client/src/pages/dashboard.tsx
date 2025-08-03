import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Bell, Users, BookOpen, Eye, Share2, BarChart3, Heart, Brain } from "lucide-react";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import UnitCard from "@/components/unit-card";
import ProgressRing from "@/components/progress-ring";
import RealTimeActivity from "@/components/real-time-activity";
import AchievementBadge from "@/components/achievement-badge";
import AccessibilityMenu from "@/components/accessibility-menu";
import EmojiReactions from "@/components/emoji-reactions";
import SocialMediaShare from "@/components/social-media-share";
import SensoryRegulationLessons from "@/components/sensory-regulation-lessons";
import MicroLearningObjectives from "@/components/micro-learning-objectives";
import Starfield from "@/components/starfield";
import TeamCodeModal from "@/components/team-code-modal";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface User {
  firstName?: string;
  lastName?: string;
  email?: string;
  id?: string;
  profileImageUrl?: string;
}

// Team Creation Form Component
function CreateTeamForm({ onSuccess, onCancel }: { onSuccess: (team: any) => void; onCancel: () => void }) {
  const [teamName, setTeamName] = useState("");
  const [description, setDescription] = useState("");
  const { toast } = useToast();
  
  const createTeamMutation = useMutation({
    mutationFn: async (teamData: { name: string; description: string }) => {
      return await apiRequest("POST", "/api/teams", teamData);
    },
    onSuccess: (team) => {
      onSuccess(team);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create team. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (teamName.trim()) {
      createTeamMutation.mutate({
        name: teamName.trim(),
        description: description.trim(),
      });
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Team Name *
        </label>
        <Input
          type="text"
          placeholder="Enter your team name"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          className="themed-input"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Description (Optional)
        </label>
        <Input
          type="text"
          placeholder="Brief description of your team"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="themed-input"
        />
      </div>
      
      <div className="flex gap-3 pt-4">
        <Button 
          type="submit" 
          className="flex-1 themed-btn"
          disabled={createTeamMutation.isPending}
        >
          {createTeamMutation.isPending ? "Creating..." : "Create Team"}
        </Button>
        <Button 
          type="button"
          onClick={onCancel}
          className="flex-1 border-2 border-gray-600 text-gray-300 bg-transparent hover:bg-gray-800"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default function Dashboard() {
  const { user, isLoading } = useAuth() as { user: User | null; isLoading: boolean };
  const { toast } = useToast();
  const [isAccessibilityMenuOpen, setIsAccessibilityMenuOpen] = useState(false);
  const [isSocialShareOpen, setIsSocialShareOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSensoryLessonsOpen, setIsSensoryLessonsOpen] = useState(false);
  const [isMicroObjectivesOpen, setIsMicroObjectivesOpen] = useState(false);
  const [isCreateTeamOpen, setIsCreateTeamOpen] = useState(false);
  const [isJoinTeamOpen, setIsJoinTeamOpen] = useState(false);

  const { data: units = [] } = useQuery<any[]>({
    queryKey: ["/api/units"],
    retry: false,
  });

  const { data: teams = [] } = useQuery<any[]>({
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

  return (
    <div className="relative min-h-screen">
      <Starfield />
      
      {/* Navigation Header */}
      <nav 
        id="navigation"
        className="relative z-30 backdrop-blur-lg bg-black/20 border-b border-orange-400/20"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h2 className="font-serif text-xl font-bold gradient-text">Inclusive Leadership</h2>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Team Status */}
              {teams.length > 0 && (
                <div className="hidden md:flex items-center space-x-2">
                  <span className="text-sm text-gray-300">Team:</span>
                  <span className="text-orange-400 font-medium">{teams[0].code}</span>
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 bg-green-500 rounded-full border-2 border-gray-800"></div>
                    <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-gray-800"></div>
                    <div className="w-6 h-6 bg-purple-500 rounded-full border-2 border-gray-800"></div>
                  </div>
                </div>
              )}

              {/* Analytics */}
              <Link href="/analytics">
                <button className="relative text-gray-300 hover:text-orange-400 transition-colors">
                  <BarChart3 className="h-5 w-5" />
                </button>
              </Link>

              {/* My Notes */}
              <Link href="/my-notes">
                <button className="relative text-gray-300 hover:text-orange-400 transition-colors">
                  <BookOpen className="h-5 w-5" />
                </button>
              </Link>

              {/* Share Achievement */}
              <button 
                onClick={() => setIsSocialShareOpen(true)}
                className="relative text-gray-300 hover:text-orange-400 transition-colors"
                aria-label="Share team achievements"
              >
                <Share2 className="h-5 w-5" />
              </button>

              {/* Micro Learning Objectives */}
              <button 
                onClick={() => setIsMicroObjectivesOpen(true)}
                className="relative text-gray-300 hover:text-orange-400 transition-colors interactive-element"
                aria-label="View micro learning objectives"
                title="Track your detailed learning progress"
              >
                <Brain className="h-5 w-5" />
              </button>

              {/* Sensory Regulation Lessons */}
              <button 
                onClick={() => setIsSensoryLessonsOpen(true)}
                className="relative text-gray-300 hover:text-orange-400 transition-colors interactive-element"
                aria-label="Open sensory regulation lessons"
                title="Take a moment to regulate and focus"
              >
                <Heart className="h-5 w-5" />
              </button>

              {/* Accessibility Menu */}
              <button 
                onClick={() => setIsAccessibilityMenuOpen(true)}
                className="relative text-gray-300 hover:text-orange-400 transition-colors"
                aria-label="Open accessibility settings"
              >
                <Eye className="h-5 w-5" />
              </button>

              {/* Notifications */}
              <button 
                onClick={() => setIsNotificationsOpen(true)}
                className="relative text-gray-300 hover:text-orange-400 transition-colors"
              >
                <Bell className="h-5 w-5" />
                <span className="notification-badge">2</span>
              </button>

              {/* User Menu */}
              <Link href="/profile">
                <button className="flex items-center space-x-2 text-gray-300 hover:text-orange-400 transition-colors">
                  <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
                    <span className="text-gray-900 font-semibold text-sm">{userInitials}</span>
                  </div>
                </button>
              </Link>

              {/* Logout */}
              <button 
                onClick={() => window.location.href = "/api/logout"}
                className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Progress Overview */}
      <section 
        className="relative z-10 py-12 px-4"
        role="region"
        aria-labelledby="progress-heading"
      >
        <div className="max-w-7xl mx-auto">
          <div className="content-card p-8 mb-8 fade-in">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div>
                <h1 id="progress-heading" className="font-serif text-2xl font-bold gradient-text mb-2">Your Progress</h1>
                <p className="text-gray-300 mb-4">Continue your leadership journey</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Overall Completion</span>
                    <span className="text-orange-400">23%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-orange-400 h-2 rounded-full" style={{ width: "23%" }}></div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <ProgressRing progress={23} total={32} />
              </div>

              <RealTimeActivity teamId={teams.length > 0 ? teams[0].id : undefined} />
            </div>
          </div>
        </div>
      </section>

      {/* Hero Star Image */}
      <section 
        className="relative z-10 py-16 px-4"
        role="region"
        aria-labelledby="star-heading"
      >
        <div className="max-w-7xl mx-auto">
          {/* Subtle radiant glow - realistic light effect */}
          <div className="absolute -inset-36 bg-gradient-radial from-yellow-200/15 via-yellow-200/8 via-transparent to-transparent rounded-full blur-[8rem]"></div>
          <div className="absolute -inset-24 bg-gradient-radial from-amber-200/12 via-amber-200/6 to-transparent rounded-full blur-[5rem]"></div>
          <div className="absolute -inset-12 bg-gradient-radial from-yellow-300/10 via-yellow-200/5 to-transparent rounded-full blur-[3rem]"></div>
          
          <div className="relative flex flex-col items-center">
            {/* Enhanced Interactive Star */}
            <div 
              className="relative group mb-8 cursor-pointer"
              onClick={() => {
                // Subtle click feedback
                const element = document.querySelector('.star-container');
                if (element) {
                  element.classList.add('animate-bounce');
                  setTimeout(() => element.classList.remove('animate-bounce'), 1000);
                }
              }}
            >
              <div className="star-container">
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-orange-400 shadow-2xl group-hover:border-yellow-400 transition-all duration-500 group-hover:scale-105">
                <img 
                  src="https://res.cloudinary.com/do7xjiqlw/image/upload/v1752920857/STAR_o3q4pj.jpg" 
                  alt="Leadership Star" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 group-hover:brightness-110"
                  loading="lazy"
                />
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                {/* Rotating light rays */}
                <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500 star-rays">
                  <div className="absolute top-1/2 left-1/2 w-full h-0.5 bg-gradient-to-r from-transparent via-yellow-200/60 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-0"></div>
                  <div className="absolute top-1/2 left-1/2 w-full h-0.5 bg-gradient-to-r from-transparent via-yellow-200/40 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-30"></div>
                  <div className="absolute top-1/2 left-1/2 w-full h-0.5 bg-gradient-to-r from-transparent via-yellow-200/60 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-60"></div>
                  <div className="absolute top-1/2 left-1/2 w-full h-0.5 bg-gradient-to-r from-transparent via-yellow-200/40 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-90"></div>
                  <div className="absolute top-1/2 left-1/2 w-full h-0.5 bg-gradient-to-r from-transparent via-yellow-200/60 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-120"></div>
                  <div className="absolute top-1/2 left-1/2 w-full h-0.5 bg-gradient-to-r from-transparent via-yellow-200/40 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-150"></div>
                </div>
              </div>
              
              {/* Progress-based glow intensity */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-300/5 to-amber-300/5 blur-xl group-hover:from-yellow-300/15 group-hover:to-amber-300/15 transition-all duration-700"></div>
              </div>
            </div>
            
            {/* Bigger Enhanced Text */}
            <div className="text-center relative">
              <div className="absolute inset-0 bg-black/8 backdrop-blur-sm rounded-2xl -m-8 p-8"></div>
              <h2 id="star-heading" className="relative font-serif text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-300 via-yellow-300 to-orange-300 bg-clip-text text-transparent mb-6 drop-shadow-2xl">
                Choose Your Path
              </h2>
              <p className="relative text-lg md:text-xl text-gray-100 font-medium drop-shadow-lg max-w-3xl leading-relaxed">
                Each unit represents a different aspect of inclusive leadership. Work through them with your team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Units */}
      <section className="relative z-10 py-12 px-4">
        <div className="max-w-7xl mx-auto">

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {units.map((unit, index) => (
              <div key={unit.id} className="space-y-4">
                <UnitCard
                  unit={unit}
                  progress={index === 0 ? 37.5 : 0} // Mock progress for first unit
                  className={`fade-in stagger-${index + 1}`}
                />
                {/* Show reactions for units with progress */}
                {(index === 0 && unit.id === 'north') && (
                  <EmojiReactions 
                    moduleId={unit.id} 
                    onReaction={(emoji) => console.log(`Reacted with ${emoji} to ${unit.name}`)} 
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Creation Section - Show when user has no teams */}
      {teams.length === 0 && (
        <section className="relative z-10 py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="content-card p-8 fade-in text-center">
              <h3 className="font-serif text-3xl font-bold gradient-text mb-4">Create or Join a Team</h3>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Leadership development is better together. Create a team to collaborate with colleagues or join an existing team.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => setIsCreateTeamOpen(true)}
                  className="px-6 py-3 themed-btn rounded-lg"
                >
                  Create New Team
                </button>
                <button 
                  onClick={() => setIsJoinTeamOpen(true)}
                  className="px-6 py-3 border-2 border-orange-400 text-orange-400 font-semibold rounded-lg hover:bg-orange-400 hover:text-orange-900 transition-all"
                >
                  Join with Team Code
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Team Collaboration Section */}
      {teams.length > 0 && (
        <section className="relative z-10 py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="content-card p-8 fade-in">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-serif text-3xl font-bold gradient-text mb-4">Team Workspace</h3>
                  <p className="text-gray-300 mb-6">
                    Collaborate with your colleagues in real-time, whether you're meeting in person or connecting virtually.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Users className="text-orange-400" />
                      <span>Team Code: <strong className="text-orange-400">{teams[0].code}</strong></span>
                    </div>
                  </div>

                  <Link href="/team">
                    <button className="mt-6 px-6 py-3 themed-btn rounded-lg">
                      Enter Team Workspace
                    </button>
                  </Link>
                </div>

                <div>
                  <h4 className="font-semibold text-orange-400 mb-4">Team Members</h4>
                  <div className="space-y-3">
                    <div className="team-member">
                      <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center text-gray-900 font-semibold text-sm">
                        {userInitials}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{user?.firstName} {user?.lastName} (You)</div>
                        <div className="text-sm text-gray-400">Working on Module 1.2</div>
                      </div>
                      <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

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
      
      {/* Team Creation Modal */}
      {isCreateTeamOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-gray-900 border border-gray-700 rounded-lg">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold gradient-text">Create Team</h2>
                <button 
                  onClick={() => setIsCreateTeamOpen(false)}
                  className="text-gray-400 hover:text-orange-400 text-xl font-bold transition-colors"
                  aria-label="Close team creation"
                >
                  ✕
                </button>
              </div>
              
              <CreateTeamForm 
                onSuccess={(team) => {
                  setIsCreateTeamOpen(false);
                  toast({
                    title: "Team Created!",
                    description: `Your team code is: ${team.code}`,
                  });
                  window.location.reload();
                }}
                onCancel={() => setIsCreateTeamOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
      
      {/* Join Team Modal */}
      <TeamCodeModal 
        isOpen={isJoinTeamOpen} 
        onClose={() => setIsJoinTeamOpen(false)} 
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
