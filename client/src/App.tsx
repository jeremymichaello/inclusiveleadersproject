import { Switch, Route } from "wouter";
import { useEffect, lazy, Suspense } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Starfield from "@/components/starfield";
// Eager load critical pages
import Landing from "@/pages/landing";
import Signup from "@/pages/signup";

// Lazy load all other pages for better performance
const Page1 = lazy(() => import("@/pages/page-1"));
const Dashboard = lazy(() => import("@/pages/dashboard"));
const TeamSetup = lazy(() => import("@/pages/team-setup"));
const Unit = lazy(() => import("@/pages/unit"));
const Module = lazy(() => import("@/pages/module"));
const MyNotes = lazy(() => import("@/pages/my-notes"));
const Team = lazy(() => import("@/pages/team"));
const Analytics = lazy(() => import("@/pages/analytics"));
const AdminAnalytics = lazy(() => import("@/pages/admin-analytics"));
const AIAnalytics = lazy(() => import("@/pages/ai-analytics"));
const RealTimeAnalytics = lazy(() => import("@/pages/realtime-analytics"));
const TeamAnalytics = lazy(() => import("@/pages/team-analytics"));
const Gamification = lazy(() => import("@/pages/gamification"));
const NotFound = lazy(() => import("@/pages/not-found"));
const LeadershipStylesComparison = lazy(() => import("@/pages/leadership-styles-comparison"));

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  const LoadingFallback = (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-400"></div>
    </div>
  );

  // Show loading state while checking authentication
  if (isLoading) {
    return LoadingFallback;
  }

  return (
    <Switch>
      {/* Public pages available only for non-authenticated users */}
      {!isAuthenticated && (
        <>
          <Route path="/" component={Landing} />
          <Route path="/signup" component={Signup} />
        </>
      )}
      
      {/* Protected routes only for authenticated users */}
      {isAuthenticated && (
        <Suspense fallback={LoadingFallback}>
          <Route path="/" component={Dashboard} />
          <Route path="/page-1" component={Page1} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/team-setup" component={TeamSetup} />
          <Route path="/unit/:unitId" component={Unit} />
          <Route path="/module/:moduleId" component={Module} />
          <Route path="/my-notes" component={MyNotes} />
          <Route path="/team" component={Team} />
          <Route path="/analytics" component={Analytics} />
          <Route path="/admin-analytics" component={AdminAnalytics} />
          <Route path="/ai-analytics" component={AIAnalytics} />
          <Route path="/realtime-analytics" component={RealTimeAnalytics} />
          <Route path="/team-analytics" component={TeamAnalytics} />
          <Route path="/gamification" component={Gamification} />
          <Route path="/leadership-styles" component={LeadershipStylesComparison} />
        </Suspense>
      )}
      
      <Suspense fallback={LoadingFallback}>
        <Route component={NotFound} />
      </Suspense>
    </Switch>
  );
}

function App() {
  // Detect keyboard navigation for accessibility
  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-user');
      }
    };

    const handleMousedown = () => {
      document.body.classList.remove('keyboard-user');
    };

    document.addEventListener('keydown', handleKeydown);
    document.addEventListener('mousedown', handleMousedown);

    return () => {
      document.removeEventListener('keydown', handleKeydown);
      document.removeEventListener('mousedown', handleMousedown);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* Skip Navigation Links */}
        <div className="sr-only">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <a href="#navigation" className="skip-link">
            Skip to navigation
          </a>
        </div>
        
        {/* Color Blind Support SVG Filters */}
        <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
          <defs>
            {/* Deuteranopia (Red-Green Color Blindness) */}
            <filter id="deuteranopia-svg-filter">
              <feColorMatrix values="0.625 0.375 0 0 0 
                                     0.7 0.3 0 0 0 
                                     0 0.3 0.7 0 0 
                                     0 0 0 1 0" />
            </filter>
            
            {/* Protanopia (Red-Green Color Blindness) */}
            <filter id="protanopia-svg-filter">
              <feColorMatrix values="0.567 0.433 0 0 0 
                                     0.558 0.442 0 0 0 
                                     0 0.242 0.758 0 0 
                                     0 0 0 1 0" />
            </filter>
            
            {/* Tritanopia (Blue-Yellow Color Blindness) */}
            <filter id="tritanopia-svg-filter">
              <feColorMatrix values="0.95 0.05 0 0 0 
                                     0 0.433 0.567 0 0 
                                     0 0.475 0.525 0 0 
                                     0 0 0 1 0" />
            </filter>
          </defs>
        </svg>
        
        {/* Live region for screen reader announcements */}
        <div 
          aria-live="polite" 
          aria-atomic="true" 
          className="live-region"
          id="announcements"
        ></div>
        
        {/* Background will be managed by individual pages */}
        
        <div role="application" aria-label="The Inclusive Leaders Project">
          <main id="main-content" role="main">
            <Router />
          </main>
        </div>
        
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
