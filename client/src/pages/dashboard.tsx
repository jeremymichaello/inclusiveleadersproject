import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Bell, Users, BookOpen, Eye } from "lucide-react";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import UnitCard from "@/components/unit-card";
import ProgressRing from "@/components/progress-ring";
import RealTimeActivity from "@/components/real-time-activity";
import AchievementBadge from "@/components/achievement-badge";
import AccessibilityMenu from "@/components/accessibility-menu";

export default function Dashboard() {
  const { user, isLoading } = useAuth();
  const { toast } = useToast();
  const [isAccessibilityMenuOpen, setIsAccessibilityMenuOpen] = useState(false);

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
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      
      {/* Navigation Header */}
      <nav className="relative z-30 backdrop-blur-lg bg-black/20 border-b border-orange-400/20">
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

              {/* My Notes */}
              <Link href="/my-notes">
                <button className="relative text-gray-300 hover:text-orange-400 transition-colors">
                  <BookOpen className="h-5 w-5" />
                </button>
              </Link>

              {/* Accessibility Menu */}
              <button 
                onClick={() => setIsAccessibilityMenuOpen(true)}
                className="relative text-gray-300 hover:text-orange-400 transition-colors"
                aria-label="Open accessibility settings"
              >
                <Eye className="h-5 w-5" />
              </button>

              {/* Notifications */}
              <button className="relative text-gray-300 hover:text-orange-400 transition-colors">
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
      <section className="relative z-10 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="content-card p-8 mb-8 fade-in">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div>
                <h3 className="font-serif text-2xl font-bold gradient-text mb-2">Your Progress</h3>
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
      <section className="relative z-10 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Lightened Background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400/5 via-yellow-400/7 to-orange-400/5 rounded-3xl blur-3xl"></div>
          
          <div className="relative flex flex-col items-center">
            {/* Enhanced Star with lighter glow */}
            <div className="relative group mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-yellow-400/20 rounded-full blur-2xl group-hover:blur-3xl transition-all duration-500 scale-125"></div>
              <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-orange-400 shadow-2xl group-hover:border-yellow-400 transition-all duration-300 group-hover:scale-110">
                <img 
                  src="https://res.cloudinary.com/do7xjiqlw/image/upload/v1752920857/STAR_o3q4pj.jpg" 
                  alt="Leadership Star" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-400/5 to-transparent"></div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full opacity-15 animate-pulse"></div>
              <div className="absolute -inset-6 bg-gradient-to-r from-yellow-400/10 to-orange-400/10 rounded-full opacity-25 animate-ping"></div>
            </div>
            
            {/* Bigger Enhanced Text */}
            <div className="text-center relative">
              <div className="absolute inset-0 bg-black/15 backdrop-blur-sm rounded-2xl -m-8 p-8"></div>
              <h2 className="relative font-serif text-6xl md:text-7xl font-bold bg-gradient-to-r from-orange-300 via-yellow-300 to-orange-300 bg-clip-text text-transparent mb-8 drop-shadow-2xl">
                Choose Your Path
              </h2>
              <p className="relative text-2xl md:text-3xl text-gray-100 font-medium drop-shadow-lg max-w-4xl leading-relaxed">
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
              <UnitCard
                key={unit.id}
                unit={unit}
                progress={index === 0 ? 37.5 : 0} // Mock progress for first unit
                className={`fade-in stagger-${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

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

                  <button className="mt-6 px-6 py-3 themed-btn rounded-lg">
                    Start Team Session
                  </button>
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
    </div>
  );
}
