import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import Unit from "@/pages/unit";
import Module from "@/pages/module";
import MyNotes from "@/pages/my-notes";
import Profile from "@/pages/profile";
import Team from "@/pages/team";
import Analytics from "@/pages/analytics";
import AdminAnalytics from "@/pages/admin-analytics";
import AIAnalytics from "@/pages/ai-analytics";
import RealTimeAnalytics from "@/pages/realtime-analytics";
import TeamAnalytics from "@/pages/team-analytics";
import Gamification from "@/pages/gamification";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Dashboard} />
          <Route path="/unit/:unitId" component={Unit} />
          <Route path="/module/:moduleId" component={Module} />
          <Route path="/my-notes" component={MyNotes} />
          <Route path="/profile" component={Profile} />
          <Route path="/team" component={Team} />
          <Route path="/analytics" component={Analytics} />
          <Route path="/admin-analytics" component={AdminAnalytics} />
          <Route path="/ai-analytics" component={AIAnalytics} />
          <Route path="/realtime-analytics" component={RealTimeAnalytics} />
          <Route path="/team-analytics" component={TeamAnalytics} />
          <Route path="/gamification" component={Gamification} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
