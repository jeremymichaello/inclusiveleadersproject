import { Switch, Route } from "wouter";
import { useEffect, lazy, Suspense } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "@/components/error-boundary";
import { AuthProvider } from "./hooks/use-auth";
import { ProtectedRoute } from "./lib/protected-route";
// Eager load critical pages
import Landing from "@/pages/landing";
import UnitPage from "@/pages/unit";
import ModulePage from "@/pages/module";
import AuthPage from "@/pages/auth-page";
import ResetPasswordPage from "@/pages/reset-password";
import ExitPage from "@/pages/exit";

// Lazy load all other pages for better performance
const Dashboard = lazy(() => import("@/pages/dashboard"));
const TeamSetup = lazy(() => import("@/pages/team-setup"));
const Medallion = lazy(() => import("@/pages/medallion"));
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
const Help = lazy(() => import("@/pages/help"));

function Router() {
  const LoadingFallback = (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-400"></div>
    </div>
  );

  return (
    <Switch>
      {/* Public routes - no authentication required */}
      <Route path="/" component={Landing} />
      <Route path="/module/:moduleId" component={ModulePage} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/reset-password" component={ResetPasswordPage} />
      <Route path="/exit" component={ExitPage} />
      
      {/* Unit pages with different routing - these support both /north, /east, /south, /west shortcuts */}
      <Route path="/north" component={() => <UnitPage unitId="north" />} />
      <Route path="/east" component={() => <UnitPage unitId="east" />} />
      <Route path="/south" component={() => <UnitPage unitId="south" />} />
      <Route path="/west" component={() => <UnitPage unitId="west" />} />
      <ProtectedRoute path="/unit/:unitId" component={UnitPage} />
      
      {/* Dashboard - now public access */}
      <Route path="/dashboard">
        <Suspense fallback={LoadingFallback}>
          <Dashboard />
        </Suspense>
      </Route>
      <Route path="/team-setup">
        <Suspense fallback={LoadingFallback}>
          <ProtectedRoute path="/team-setup" component={() => <TeamSetup />} />
        </Suspense>
      </Route>
      <Route path="/my-notes">
        <Suspense fallback={LoadingFallback}>
          <ProtectedRoute path="/my-notes" component={() => <MyNotes />} />
        </Suspense>
      </Route>
      {/* Medallion Page */}
      <Route path="/medallion">
        <Suspense fallback={LoadingFallback}>
          <Medallion />
        </Suspense>
      </Route>
      
      {/* Team Pages */}
      <Route path="/team/:teamId">
        <Suspense fallback={LoadingFallback}>
          <Team />
        </Suspense>
      </Route>
      <Route path="/team">
        <Suspense fallback={LoadingFallback}>
          <ProtectedRoute path="/team" component={() => <Team />} />
        </Suspense>
      </Route>
      <Route path="/analytics">
        <Suspense fallback={LoadingFallback}>
          <ProtectedRoute path="/analytics" component={() => <Analytics />} />
        </Suspense>
      </Route>
      <Route path="/admin-analytics">
        <Suspense fallback={LoadingFallback}>
          <ProtectedRoute path="/admin-analytics" component={() => <AdminAnalytics />} />
        </Suspense>
      </Route>
      <Route path="/ai-analytics">
        <Suspense fallback={LoadingFallback}>
          <ProtectedRoute path="/ai-analytics" component={() => <AIAnalytics />} />
        </Suspense>
      </Route>
      <Route path="/realtime-analytics">
        <Suspense fallback={LoadingFallback}>
          <ProtectedRoute path="/realtime-analytics" component={() => <RealTimeAnalytics />} />
        </Suspense>
      </Route>
      <Route path="/team-analytics">
        <Suspense fallback={LoadingFallback}>
          <ProtectedRoute path="/team-analytics" component={() => <TeamAnalytics />} />
        </Suspense>
      </Route>
      <Route path="/gamification">
        <Suspense fallback={LoadingFallback}>
          <ProtectedRoute path="/gamification" component={() => <Gamification />} />
        </Suspense>
      </Route>
      <Route path="/leadership-styles-comparison">
        <Suspense fallback={LoadingFallback}>
          <ProtectedRoute path="/leadership-styles-comparison" component={() => <LeadershipStylesComparison />} />
        </Suspense>
      </Route>
      <Route path="/help">
        <Suspense fallback={LoadingFallback}>
          <ProtectedRoute path="/help" component={() => <Help />} />
        </Suspense>
      </Route>
      
      {/* 404 Not Found Route */}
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
      <AuthProvider>
        <TooltipProvider>
          <ErrorBoundary>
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
            <Suspense fallback={
              <div className="min-h-screen flex items-center justify-center bg-gray-900">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-400"></div>
              </div>
            }>
              <Router />
            </Suspense>
          </main>
          
          {/* Horizontal Victorian Scroller - Removed from App level, now handled per page */}
        </div>
        
        <Toaster />
          </ErrorBoundary>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
