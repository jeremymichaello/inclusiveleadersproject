import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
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

interface User {
  firstName?: string;
  lastName?: string;
  email?: string;
  id?: string;
  profileImageUrl?: string;
}

export default function Dashboard() {
  const { user, isLoading } = useAuth() as { user: User | null; isLoading: boolean };
  const { toast } = useToast();
  const [location, setLocation] = useLocation();
  
  // Check if user chose individual learning
  const isIndividualLearning = new URLSearchParams(window.location.search).get('individual') === 'true';
  const [isAccessibilityMenuOpen, setIsAccessibilityMenuOpen] = useState(false);
  const [isSocialShareOpen, setIsSocialShareOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSensoryLessonsOpen, setIsSensoryLessonsOpen] = useState(false);
  const [isMicroObjectivesOpen, setIsMicroObjectivesOpen] = useState(false);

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

  // Redirect to team setup if user has no teams (unless they chose individual learning)
  useEffect(() => {
    if (teams.length === 0 && !isIndividualLearning) {
      setLocation("/team-setup");
    }
  }, [teams.length, setLocation, isIndividualLearning]);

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

  if (isLoading || !user || (teams.length === 0 && !isIndividualLearning)) {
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
      
      {/* Professional Navigation Header */}
      <nav 
        id="navigation"
        className="relative z-30 backdrop-blur-xl bg-surface-overlay border-b border-border-accent"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-gold to-brand-gold-dark rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-lg font-bold text-brand-navy">ILP</span>
              </div>
              <h2 className="font-display text-heading-3 gradient-text">Inclusive Leadership</h2>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Professional Team Status */}
              {teams.length > 0 ? (
                <div className="hidden md:flex items-center space-x-3">
                  <div className="bg-surface-tertiary px-3 py-1.5 rounded-lg border border-border-primary">
                    <span className="text-caption text-text-tertiary">Team</span>
                    <span className="text-body-small text-brand-gold font-semibold ml-2">{teams[0].code}</span>
                  </div>
                  <div className="flex -space-x-1.5">
                    <div className="w-7 h-7 bg-brand-success rounded-full border-2 border-surface-primary shadow-sm"></div>
                    <div className="w-7 h-7 bg-brand-accent rounded-full border-2 border-surface-primary shadow-sm"></div>
                    <div className="w-7 h-7 bg-brand-info rounded-full border-2 border-surface-primary shadow-sm"></div>
                  </div>
                </div>
              ) : (
                <div className="hidden md:flex items-center space-x-3">
                  <div className="bg-surface-tertiary px-3 py-1.5 rounded-lg border border-border-primary">
                    <span className="text-caption text-text-tertiary">Learning</span>
                    <span className="text-body-small text-brand-info font-semibold ml-2">Individual</span>
                  </div>
                </div>
              )}

              {/* Professional Navigation Actions */}
              <div className="flex items-center space-x-2">
                <Link href="/analytics">
                  <button className="nav-action-btn" title="Analytics">
                    <BarChart3 className="h-5 w-5" />
                  </button>
                </Link>

                <button 
                  onClick={() => setIsAccessibilityMenuOpen(true)}
                  className="nav-action-btn"
                  aria-label="Open accessibility options"
                  title="Accessibility"
                >
                  <Eye className="h-5 w-5" />
                </button>

                <button 
                  onClick={() => setIsSensoryLessonsOpen(true)}
                  className="nav-action-btn"
                  aria-label="Open sensory regulation lessons"
                  title="Sensory Lessons"
                >
                  <Brain className="h-5 w-5" />
                </button>

                <button 
                  onClick={() => setIsMicroObjectivesOpen(true)}
                  className="nav-action-btn"
                  aria-label="View learning objectives"
                  title="Learning Objectives"
                >
                  <BookOpen className="h-5 w-5" />
                </button>

                <button 
                  onClick={() => setIsSocialShareOpen(true)}
                  className="nav-action-btn"
                  title="Share"
                >
                  <Share2 className="h-5 w-5" />
                </button>

                <button 
                  onClick={() => setIsNotificationsOpen(true)}
                  className="nav-action-btn relative"
                  title="Notifications"
                >
                  <Bell className="h-5 w-5" />
                  <span className="notification-badge">2</span>
                </button>
              </div>

              <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-border-primary">
                {/* Professional User Menu */}
                <Link href="/profile">
                  <button className="flex items-center space-x-3 hover:bg-surface-tertiary rounded-lg p-2 transition-all group">
                    <div className="w-9 h-9 bg-gradient-to-br from-brand-gold to-brand-gold-dark rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                      <span className="text-brand-navy font-semibold text-sm">{userInitials}</span>
                    </div>
                    <div className="hidden lg:block text-left">
                      <div className="text-body-small font-semibold text-text-primary">
                        {user?.firstName} {user?.lastName}
                      </div>
                      <div className="text-caption text-text-tertiary">View Profile</div>
                    </div>
                  </button>
                </Link>

                {/* Professional Logout */}
                <button 
                  onClick={() => window.location.href = "/api/logout"}
                  className="themed-btn-ghost text-caption px-3 py-2"
                  title="Sign Out"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Professional Progress Overview */}
      <section 
        className="relative z-10 section-padding"
        role="region"
        aria-labelledby="progress-heading"
      >
        <div className="container-max">
          <div className="content-card-elevated p-8 mb-8 fade-in">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="space-y-6">
                <div>
                  <h1 id="progress-heading" className="font-display text-heading-2 gradient-text mb-3">Your Progress</h1>
                  <p className="text-body text-text-secondary">Continue your transformative leadership journey</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-body-small font-medium text-text-primary">Overall Completion</span>
                    <span className="status-indicator success">
                      <div className="w-2 h-2 bg-brand-success rounded-full"></div>
                      23%
                    </span>
                  </div>
                  <div className="progress-enhanced w-full h-3 rounded-lg overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-brand-gold to-brand-gold-light rounded-lg transition-all duration-700 ease-out" 
                      style={{ width: "23%" }}
                    ></div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="text-center">
                      <div className="text-heading-3 font-display gradient-text">7</div>
                      <div className="text-caption text-text-tertiary">Modules Completed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-heading-3 font-display gradient-text">25</div>
                      <div className="text-caption text-text-tertiary">Remaining</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="relative">
                  <ProgressRing progress={23} total={32} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-heading-3 font-display gradient-text">23%</div>
                      <div className="text-caption text-text-tertiary">Complete</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-heading-3 font-display gradient-text-accent mb-4">Recent Activity</h3>
                <RealTimeActivity teamId={teams.length > 0 ? teams[0].id : undefined} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Hero Star Section */}
      <section 
        className="relative z-10 section-padding-large"
        role="region"
        aria-labelledby="star-heading"
      >
        <div className="container-content">
          {/* Enhanced radiant glow with professional colors */}
          <div className="absolute -inset-36 bg-gradient-radial from-brand-gold/8 via-brand-gold/4 to-transparent rounded-full blur-[8rem]"></div>
          <div className="absolute -inset-24 bg-gradient-radial from-brand-gold-light/6 via-brand-gold-light/3 to-transparent rounded-full blur-[5rem]"></div>
          <div className="absolute -inset-12 bg-gradient-radial from-brand-accent/5 via-brand-accent/2 to-transparent rounded-full blur-[3rem]"></div>
          
          <div className="relative flex flex-col items-center space-y-12">
            {/* Professional Interactive Star */}
            <div 
              className="relative group cursor-pointer transform transition-transform duration-300 hover:scale-105"
              onClick={() => {
                const element = document.querySelector('.star-container');
                if (element) {
                  element.classList.add('animate-pulse-slow');
                  setTimeout(() => element.classList.remove('animate-pulse-slow'), 2000);
                }
              }}
            >
              <div className="star-container relative">
                <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden border-2 border-brand-gold/30 shadow-2xl group-hover:border-brand-gold group-hover:shadow-3xl transition-all duration-500">
                  <img 
                    src="https://res.cloudinary.com/do7xjiqlw/image/upload/v1752920857/STAR_o3q4pj.jpg" 
                    alt="Leadership Star - Choose Your Path" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 group-hover:brightness-110"
                    loading="lazy"
                  />
                  
                  {/* Professional shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-gold/10 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out"></div>
                  
                  {/* Elegant light rays */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-700 star-rays">
                    <div className="absolute top-1/2 left-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-gold-light/60 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-0"></div>
                    <div className="absolute top-1/2 left-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-gold-light/40 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-45"></div>
                    <div className="absolute top-1/2 left-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-gold-light/60 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-90"></div>
                    <div className="absolute top-1/2 left-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-gold-light/40 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-135"></div>
                  </div>
                  
                  {/* Professional overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/20 via-transparent to-transparent"></div>
                </div>
                
                {/* Enhanced professional glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-gold/5 to-brand-accent/5 blur-xl group-hover:from-brand-gold/15 group-hover:to-brand-accent/10 transition-all duration-700"></div>
              </div>
            </div>
            
            {/* Professional Content Section */}
            <div className="text-center space-y-6 max-w-4xl">
              <div className="relative">
                <h2 id="star-heading" className="font-display text-display gradient-text mb-4">
                  Choose Your Path
                </h2>
                <p className="text-body-large text-text-secondary leading-relaxed max-w-3xl mx-auto">
                  Each unit represents a different aspect of inclusive leadership. Navigate through comprehensive modules designed to transform your leadership approach through evidence-based methods and collaborative learning.
                </p>
              </div>
              
              {/* Professional Call-to-Action */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <div className="flex items-center gap-2 text-body-small text-text-tertiary">
                  <div className="w-2 h-2 bg-brand-success rounded-full animate-subtle-pulse"></div>
                  <span>Interactive Learning</span>
                </div>
                <div className="flex items-center gap-2 text-body-small text-text-tertiary">
                  <div className="w-2 h-2 bg-brand-accent rounded-full animate-subtle-pulse"></div>
                  <span>Team Collaboration</span>
                </div>
                <div className="flex items-center gap-2 text-body-small text-text-tertiary">
                  <div className="w-2 h-2 bg-brand-warning rounded-full animate-subtle-pulse"></div>
                  <span>Real-time Progress</span>
                </div>
              </div>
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

      {/* Professional Team Collaboration Section */}
      <section className="relative z-10 section-padding">
        <div className="container-max">
          <div className="content-card-feature p-8 fade-in">
            {teams.length > 0 ? (
              <div className="grid lg:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-heading-2 gradient-text mb-4">Team Workspace</h3>
                    <p className="text-body text-text-secondary mb-6 leading-relaxed">
                      Collaborate seamlessly with your colleagues in real-time. Access shared resources, participate in discussions, and track collective progress toward leadership excellence.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-surface-secondary rounded-lg border border-border-primary">
                      <div className="p-2 bg-brand-accent/20 rounded-lg">
                        <Users className="h-5 w-5 text-brand-accent" />
                      </div>
                      <div>
                        <div className="text-body-small font-semibold text-text-primary">Team Code</div>
                        <div className="text-heading-3 font-display gradient-text">{teams[0]?.code}</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="status-indicator info">
                        <div className="w-2 h-2 bg-brand-info rounded-full"></div>
                        Active Sessions
                      </div>
                      <div className="status-indicator success">
                        <div className="w-2 h-2 bg-brand-success rounded-full"></div>
                        Synchronized Progress
                      </div>
                    </div>
                  </div>

                  <Link href="/team">
                    <button className="themed-btn w-full sm:w-auto px-8 py-4 text-body font-ui">
                      Enter Team Workspace
                    </button>
                  </Link>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-heading-3 font-display gradient-text-accent mb-6">Team Members</h4>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="team-member">
                      <div className="team-member-avatar">
                        {userInitials}
                      </div>
                      <div className="team-member-info">
                        <div className="team-member-name">{user?.firstName} {user?.lastName} (You)</div>
                        <div className="team-member-status">Working on Module 1.2 - Contextual Embedding</div>
                      </div>
                      <div className="team-member-indicator"></div>
                    </div>
                    
                    {/* Mock additional team members for demonstration */}
                    <div className="team-member opacity-75">
                      <div className="team-member-avatar bg-gradient-to-br from-brand-accent to-brand-info">
                        SJ
                      </div>
                      <div className="team-member-info">
                        <div className="team-member-name">Sarah Johnson</div>
                        <div className="team-member-status">Completed Module 1.1 - Self-Assessment</div>
                      </div>
                      <div className="w-0.75 h-0.75 bg-brand-warning rounded-full"></div>
                    </div>
                    
                    <div className="team-member opacity-75">
                      <div className="team-member-avatar bg-gradient-to-br from-brand-warning to-brand-error">
                        MR
                      </div>
                      <div className="team-member-info">
                        <div className="team-member-name">Michael Rodriguez</div>
                        <div className="team-member-status">Starting Module 1.3 - Communication Patterns</div>
                      </div>
                      <div className="w-0.75 h-0.75 bg-gray-500 rounded-full"></div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-border-primary">
                    <div className="text-center">
                      <button className="themed-btn-ghost text-body-small">
                        Invite More Colleagues
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-8 max-w-2xl mx-auto">
                <div>
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-info to-brand-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-display text-heading-2 gradient-text mb-4">Individual Learning Journey</h3>
                  <p className="text-body text-text-secondary leading-relaxed">
                    You're currently on an individual learning path. While this provides focused personal development, 
                    consider creating or joining a team to unlock collaborative learning experiences and peer insights.
                  </p>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-6 bg-surface-secondary rounded-lg border border-border-primary text-left">
                    <div className="text-body-small font-semibold text-brand-gold mb-2">Individual Benefits</div>
                    <ul className="text-body-small text-text-secondary space-y-1">
                      <li>• Self-paced learning</li>
                      <li>• Personal reflection time</li>
                      <li>• Focused development</li>
                    </ul>
                  </div>
                  
                  <div className="p-6 bg-surface-secondary rounded-lg border border-border-accent text-left">
                    <div className="text-body-small font-semibold text-brand-accent mb-2">Team Benefits</div>
                    <ul className="text-body-small text-text-secondary space-y-1">
                      <li>• Peer learning & insights</li>
                      <li>• Collaborative discussions</li>
                      <li>• Shared experiences</li>
                    </ul>
                  </div>
                </div>
                
                <Link href="/team-setup">
                  <button className="themed-btn px-8 py-4 text-body font-ui">
                    Create or Join Team
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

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