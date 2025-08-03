import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { BookOpen, Eye, Share2, Brain, BarChart3, Bell, Compass, Target, Heart, Lightbulb, TrendingUp, AlertTriangle, ChevronLeft, ChevronRight, TrendingUp as TrendingUpIcon, BarChart, PieChart, Activity, RefreshCw, Star, Users, Zap, Award, Shield, Gauge, CircleDot, ArrowUp, ArrowDown, Clock, CheckCircle } from "lucide-react";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import AccessibilityMenu from "@/components/accessibility-menu";
import SocialMediaShare from "@/components/social-media-share";
import SensoryRegulationLessons from "@/components/sensory-regulation-lessons";
import MicroLearningObjectives from "@/components/micro-learning-objectives";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StarCompassAssessment from "@/components/leadership-assessment";
import ErrorBoundary from "@/components/error-boundary";
import DashboardLoadingSkeleton from "@/components/dashboard-loading-skeleton";
import { TooltipTerm } from "@/components/tooltip-term";
import EnhancedDynamicBackground from "@/components/enhanced-dynamic-background";

import { User, Team } from '@/types/dashboard';
import { Unit } from '@shared/schema';

export default function Dashboard() {
  const { user, isLoading } = useAuth() as { user: User | null; isLoading: boolean };
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [isAccessibilityMenuOpen, setIsAccessibilityMenuOpen] = useState(false);
  const [isSocialShareOpen, setIsSocialShareOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSensoryLessonsOpen, setIsSensoryLessonsOpen] = useState(false);
  const [isMicroObjectivesOpen, setIsMicroObjectivesOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [showRetakeConfirmation, setShowRetakeConfirmation] = useState(false);
  const [isCurtainCollapsed, setIsCurtainCollapsed] = useState(false);
  

  const { data: units = [] } = useQuery<Unit[]>({
    queryKey: ["/api/units"],
    retry: false,
  });

  const { data: teams = [] } = useQuery<Team[]>({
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

  // Allow all authenticated users to access dashboard directly
  // Team setup is now optional via top menu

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

  // Modal handler for header buttons
  const handleOpenModal = (modalKey: string) => {
    switch (modalKey) {
      case 'accessibility':
        setIsAccessibilityMenuOpen(true);
        break;
      case 'sensoryLessons':
        setIsSensoryLessonsOpen(true);
        break;
      case 'microObjectives':
        setIsMicroObjectivesOpen(true);
        break;
      case 'socialShare':
        setIsSocialShareOpen(true);
        break;
      case 'notifications':
        setIsNotificationsOpen(true);
        break;
    }
  };


  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Enhanced Dynamic Background with Day/Night Scenes */}
      <EnhancedDynamicBackground />
      {/* Professional Navigation Header with Star Logo */}
      <DashboardHeader 
        user={user}
        teams={teams}
        onOpenModal={handleOpenModal}
      />
      {/* Realistic White Curtain Leadership Profile Header */}
      <div className={`relative transition-all duration-500 ease-in-out overflow-hidden ${
        isCurtainCollapsed ? 'max-h-20' : 'max-h-96'
      }`}>
        {/* Enhanced Heavy Curtain Rod with Detailed Mounting Hardware */}
        <div className="absolute top-0 left-0 right-0 h-6 z-20">
          {/* Advanced Left Bracket */}
          <div className="absolute left-1 top-0 w-8 h-6 bg-gradient-to-b from-gray-700 to-gray-900 rounded-md shadow-2xl">
            {/* Bracket base plate */}
            <div className="absolute inset-0.5 bg-gradient-to-b from-gray-600 to-gray-800 rounded-md">
              <div className="absolute top-1 left-1 right-1 h-1 bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 rounded"></div>
              <div className="absolute bottom-1 left-1 right-1 h-0.5 bg-gradient-to-r from-gray-800 to-gray-900 rounded"></div>
            </div>
            {/* Bracket mounting screws */}
            <div className="absolute top-1 left-1.5 w-1 h-1 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full shadow-sm"></div>
            <div className="absolute top-1 right-1.5 w-1 h-1 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full shadow-sm"></div>
            <div className="absolute bottom-1 left-1.5 w-1 h-1 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full shadow-sm"></div>
            <div className="absolute bottom-1 right-1.5 w-1 h-1 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full shadow-sm"></div>
            {/* Bracket decorative ridges */}
            <div className="absolute top-2 left-0.5 right-0.5 h-0.5 bg-gradient-to-r from-gray-500 to-gray-400 rounded opacity-60"></div>
            <div className="absolute top-3 left-0.5 right-0.5 h-0.5 bg-gradient-to-r from-gray-500 to-gray-400 rounded opacity-60"></div>
          </div>
          
          {/* Advanced Right Bracket */}
          <div className="absolute right-1 top-0 w-8 h-6 bg-gradient-to-b from-gray-700 to-gray-900 rounded-md shadow-2xl">
            {/* Bracket base plate */}
            <div className="absolute inset-0.5 bg-gradient-to-b from-gray-600 to-gray-800 rounded-md">
              <div className="absolute top-1 left-1 right-1 h-1 bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 rounded"></div>
              <div className="absolute bottom-1 left-1 right-1 h-0.5 bg-gradient-to-r from-gray-800 to-gray-900 rounded"></div>
            </div>
            {/* Bracket mounting screws */}
            <div className="absolute top-1 left-1.5 w-1 h-1 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full shadow-sm"></div>
            <div className="absolute top-1 right-1.5 w-1 h-1 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full shadow-sm"></div>
            <div className="absolute bottom-1 left-1.5 w-1 h-1 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full shadow-sm"></div>
            <div className="absolute bottom-1 right-1.5 w-1 h-1 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full shadow-sm"></div>
            {/* Bracket decorative ridges */}
            <div className="absolute top-2 left-0.5 right-0.5 h-0.5 bg-gradient-to-r from-gray-400 to-gray-500 rounded opacity-60"></div>
            <div className="absolute top-3 left-0.5 right-0.5 h-0.5 bg-gradient-to-r from-gray-400 to-gray-500 rounded opacity-60"></div>
          </div>
          
          {/* Premium Heavy Metal Rod with Detailed Finish */}
          <div className="absolute top-2 left-7 right-7 h-2.5 bg-gradient-to-b from-gray-200 via-gray-300 via-gray-400 to-gray-700 rounded-full shadow-2xl">
            {/* Rod highlight stripe */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gray-100 via-white via-gray-200 to-gray-100 rounded-full opacity-90"></div>
            {/* Rod center reflection */}
            <div className="absolute top-0.5 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white to-transparent rounded-full opacity-70"></div>
            {/* Rod shadow stripe */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gray-600 via-gray-800 via-gray-700 to-gray-600 rounded-full"></div>
            {/* Rod texture lines */}
            <div className="absolute top-1 left-0 right-0 h-0.25 bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 rounded-full opacity-50"></div>
            <div className="absolute bottom-1 left-0 right-0 h-0.25 bg-gradient-to-r from-gray-500 via-gray-600 to-gray-500 rounded-full opacity-70"></div>
          </div>
          
          {/* Enhanced Rod End Caps with Decorative Details */}
          <div className="absolute top-1.5 left-6 w-4 h-4 bg-gradient-to-br from-gray-200 via-gray-400 to-gray-700 rounded-full shadow-xl">
            <div className="absolute inset-0.5 bg-gradient-to-br from-gray-300 to-gray-600 rounded-full">
              <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-gradient-to-br from-white to-gray-200 rounded-full opacity-80"></div>
              <div className="absolute inset-1 border border-gray-400 rounded-full opacity-40"></div>
            </div>
          </div>
          <div className="absolute top-1.5 right-6 w-4 h-4 bg-gradient-to-br from-gray-200 via-gray-400 to-gray-700 rounded-full shadow-xl">
            <div className="absolute inset-0.5 bg-gradient-to-br from-gray-300 to-gray-600 rounded-full">
              <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-gradient-to-br from-white to-gray-200 rounded-full opacity-80"></div>
              <div className="absolute inset-1 border border-gray-400 rounded-full opacity-40"></div>
            </div>
          </div>
        </div>
        
        {/* Premium White Curtain Panel with Advanced Draping Physics */}
        <div className="relative bg-gradient-to-b from-white via-gray-50 via-gray-75 to-gray-100 border-l-4 border-r-4 border-gray-300 shadow-2xl pt-8 pb-4 px-4">
          {/* Professional Curtain Rings with Premium Hardware */}
          {[...Array(16)].map((_, i) => {
            const position = 6 + (i * 88 / 15); // More rings, better distribution
            const ringVariation = i % 3; // Add slight variations
            return (
              <div key={i} className={`absolute top-2.5 w-5 h-5 z-10`} style={{ left: `${position}%` }}>
                {/* Ring drop shadow */}
                <div className="absolute inset-0 bg-gray-500 rounded-full opacity-40 transform translate-x-1 translate-y-1 blur-sm"></div>
                {/* Ring outer rim */}
                <div className="absolute inset-0 border-2 border-gray-600 rounded-full bg-gradient-to-br from-gray-100 via-gray-300 to-gray-500 shadow-lg">
                  {/* Ring inner rim */}
                  <div className="absolute inset-0.5 border border-gray-400 rounded-full bg-gradient-to-br from-white via-gray-200 to-gray-300">
                    {/* Ring center hole */}
                    <div className="absolute inset-1.5 border border-gray-500 rounded-full bg-gradient-to-br from-gray-300 to-gray-400"></div>
                  </div>
                </div>
                {/* Ring highlight */}
                <div className="absolute top-0.5 left-0.5 w-2 h-2 bg-gradient-to-br from-white to-gray-100 rounded-full opacity-70"></div>
                {/* Ring metal texture */}
                <div className="absolute top-1.5 left-1.5 w-2 h-2 border border-gray-400 rounded-full opacity-30"></div>
                {/* Slight ring variations for realism */}
                {ringVariation === 1 && <div className="absolute top-1 right-1 w-0.5 h-0.5 bg-gray-600 rounded-full opacity-50"></div>}
                {ringVariation === 2 && <div className="absolute bottom-1 left-1 w-0.5 h-0.5 bg-gray-700 rounded-full opacity-40"></div>}
              </div>
            );
          })}
          
          {/* Realistic Pull Chain - Right Side */}
          <div className="absolute top-6 right-3 flex flex-col items-center z-30">
            <button 
              onClick={() => setIsCurtainCollapsed(!isCurtainCollapsed)}
              className="group focus:outline-none"
              title={isCurtainCollapsed ? 'Open curtain' : 'Close curtain'}
            >
              {/* Decorative Chain Handle */}
              <div className="w-5 h-8 bg-gradient-to-b from-gray-200 via-gray-300 to-gray-500 rounded-md shadow-lg mb-2 group-hover:scale-110 transition-transform border border-gray-400">
                {/* Handle grip texture */}
                <div className="absolute inset-1 bg-gradient-to-b from-gray-100 to-gray-400 rounded-sm">
                  <div className="w-full h-0.5 bg-gray-500 mt-1 opacity-50"></div>
                  <div className="w-full h-0.5 bg-gray-500 mt-1 opacity-50"></div>
                  <div className="w-full h-0.5 bg-gray-500 mt-1 opacity-50"></div>
                </div>
                {/* Handle highlight */}
                <div className="absolute top-1 left-1 w-1 h-2 bg-white rounded-full opacity-40"></div>
              </div>
              
              {/* Realistic Chain Links */}
              <div className="flex flex-col items-center">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="relative mb-0.5">
                    {/* Chain link shadow */}
                    <div className="absolute w-2 h-3 bg-gray-400 rounded-full opacity-30 transform translate-x-0.5 translate-y-0.5"></div>
                    {/* Main chain link */}
                    <div className="w-2 h-3 border-2 border-gray-500 rounded-full bg-gradient-to-r from-gray-200 to-gray-400 shadow-sm">
                      <div className="absolute inset-0.5 border border-gray-300 rounded-full bg-gradient-to-r from-white to-gray-200"></div>
                    </div>
                    {/* Chain link highlight */}
                    <div className="absolute top-0.5 left-0.5 w-0.5 h-1 bg-white rounded-full opacity-60"></div>
                  </div>
                ))}
              </div>
            </button>
          </div>
          
          {/* Advanced Curtain Fabric with Complex Weave and Draping Physics */}
          <div className="absolute inset-0 overflow-hidden">
            {/* Multi-layer fabric weave texture */}
            <div className="absolute inset-0 opacity-20" 
                 style={{
                   backgroundImage: `
                     repeating-linear-gradient(
                       45deg,
                       transparent 0px,
                       rgba(0,0,0,0.02) 0.5px,
                       transparent 1px,
                       transparent 2px,
                       rgba(0,0,0,0.03) 2.5px,
                       transparent 3px
                     ),
                     repeating-linear-gradient(
                       -45deg,
                       transparent 0px,
                       rgba(0,0,0,0.015) 0.5px,
                       transparent 1px,
                       transparent 2px,
                       rgba(0,0,0,0.025) 2.5px,
                       transparent 3px
                     ),
                     repeating-linear-gradient(
                       90deg,
                       transparent 0px,
                       rgba(0,0,0,0.04) 8px,
                       rgba(0,0,0,0.06) 10px,
                       transparent 12px,
                       transparent 20px
                     ),
                     repeating-linear-gradient(
                       0deg,
                       transparent 0px,
                       rgba(0,0,0,0.01) 1px,
                       transparent 2px,
                       transparent 4px
                     )
                   `
                 }}>
            </div>
            
            {/* Realistic Curtain Pleats with Physics-Based Folding */}
            {[...Array(14)].map((_, i) => {
              const position = 6 + (i * 88 / 13);
              const foldDepth = Math.sin(i * 0.7) * 0.3 + 0.7; // Natural fold variation
              const foldWidth = 0.8 + Math.cos(i * 0.5) * 0.4; // Varying fold widths
              return (
                <div key={i} className={`absolute top-0 bottom-0 opacity-25`} 
                     style={{ 
                       left: `${position}%`, 
                       width: `${foldWidth}px`,
                       background: `linear-gradient(90deg, 
                         transparent 0%, 
                         rgba(0,0,0,${0.05 * foldDepth}) 30%, 
                         rgba(0,0,0,${0.15 * foldDepth}) 50%, 
                         rgba(0,0,0,${0.08 * foldDepth}) 70%, 
                         transparent 100%)`
                     }}>
                </div>
              );
            })}
            
            {/* Secondary fold highlights */}
            {[...Array(14)].map((_, i) => {
              const position = 6.5 + (i * 88 / 13);
              const highlightIntensity = Math.cos(i * 0.4) * 0.3 + 0.5;
              return (
                <div key={`highlight-${i}`} className={`absolute top-0 bottom-0 w-0.5 opacity-15`} 
                     style={{ 
                       left: `${position}%`,
                       background: `linear-gradient(180deg, 
                         rgba(255,255,255,${0.4 * highlightIntensity}) 0%, 
                         rgba(255,255,255,${0.2 * highlightIntensity}) 50%, 
                         rgba(255,255,255,${0.1 * highlightIntensity}) 100%)`
                     }}>
                </div>
              );
            })}
            
            {/* Advanced Curtain Draping with Multiple Shadow Layers */}
            <div className="absolute inset-0 opacity-8">
              <div className="w-full h-full bg-gradient-to-b from-transparent via-gray-200 to-gray-300"></div>
            </div>
            <div className="absolute inset-0 opacity-6">
              <div className="w-full h-full bg-gradient-to-r from-gray-200 via-transparent via-gray-100 to-gray-200"></div>
            </div>
            <div className="absolute inset-0 opacity-4">
              <div className="w-full h-full bg-gradient-to-br from-transparent via-gray-100 to-gray-200"></div>
            </div>
            
            {/* Fabric micro-texture overlay */}
            <div className="absolute inset-0 opacity-8"
                 style={{
                   backgroundImage: `
                     radial-gradient(circle at 20% 20%, rgba(255,255,255,0.3) 1px, transparent 2px),
                     radial-gradient(circle at 60% 40%, rgba(0,0,0,0.1) 0.5px, transparent 1px),
                     radial-gradient(circle at 80% 70%, rgba(255,255,255,0.2) 1px, transparent 2px),
                     radial-gradient(circle at 30% 80%, rgba(0,0,0,0.05) 0.5px, transparent 1px)
                   `,
                   backgroundSize: '40px 40px, 30px 30px, 50px 50px, 35px 35px'
                 }}>
            </div>
          </div>
          
          {/* Content */}
          <div className={`text-center transition-all duration-500 ${
            isCurtainCollapsed ? 'opacity-0 transform -translate-y-4' : 'opacity-100 transform translate-y-0'
          }`}>
            <div className="flex items-center justify-center mb-1">
              <h2 className="font-display font-bold text-gray-800 drop-shadow-sm text-[18px]">Your Leadership Profile</h2>
            </div>
            <div className="text-center mb-1">
              <strong className="text-gray-700 text-[16px]">Evolving through Learning.</strong>
            </div>
            <div className="text-center mb-1">
              <span className="text-gray-600 text-[14px]">As you grow, your ILP leadership profile will also update with new insights about you with each module completed.</span>
            </div>
            <p className="text-gray-600 opacity-90 mb-2 text-[14px]">Your leadership traits aren't static. You are constantly growing and adapting depending on the context you're experiencing.</p>
            
            {/* Take/Retake Assessment Button */}
            <div className="flex justify-center mt-2">
              <button 
                onClick={() => {
                  if (leadershipProfile) {
                    setShowRetakeConfirmation(true);
                  } else {
                    setIsAssessmentOpen(true);
                  }
                }}
                className="bg-white border-2 border-gray-300 h-6 px-2 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-300 group hover:border-gray-400"
              >
                <RefreshCw className="w-2 h-2 text-gray-600 group-hover:text-gray-800 transition-colors duration-300" />
                <span className="font-semibold text-xs text-gray-600 group-hover:text-gray-800 transition-colors duration-300 ml-1">
                  {leadershipProfile ? 'Retake Assessment' : 'Take Assessment'}
                </span>
              </button>
            </div>
          </div>
          
          {/* Professional Curtain Bottom Hem with Weighted Details */}
          <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-b from-gray-100 via-gray-150 to-gray-300 border-t-3 border-gray-300 shadow-xl">
            {/* Hem top stitching line */}
            <div className="absolute top-0.5 left-0 right-0 h-0.5 bg-gradient-to-r from-gray-200 via-white via-gray-100 to-gray-200"></div>
            {/* Secondary stitching line */}
            <div className="absolute top-1.5 left-2 right-2 h-0.25 bg-gradient-to-r from-gray-300 via-gray-250 to-gray-300 opacity-60"></div>
            {/* Hem weight channel */}
            <div className="absolute bottom-1 left-0 right-0 h-1.5 bg-gradient-to-r from-gray-350 via-gray-400 via-gray-450 to-gray-350 rounded-b-md shadow-inner">
              {/* Weight channel highlight */}
              <div className="absolute top-0 left-0 right-0 h-0.25 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 opacity-50"></div>
              {/* Weight channel shadow */}
              <div className="absolute bottom-0 left-0 right-0 h-0.25 bg-gradient-to-r from-gray-500 via-gray-600 to-gray-500"></div>
            </div>
            {/* Individual hem weights */}
            {[...Array(8)].map((_, i) => {
              const position = 12 + (i * 76 / 7);
              return (
                <div key={i} className="absolute bottom-1.25 w-3 h-1 bg-gradient-to-b from-gray-400 to-gray-600 rounded-full shadow-sm opacity-80"
                     style={{ left: `${position}%` }}>
                  <div className="absolute top-0 left-0 right-0 h-0.25 bg-gradient-to-r from-gray-300 to-gray-200 rounded-t-full opacity-60"></div>
                </div>
              );
            })}
            {/* Hem decorative stitching pattern */}
            <div className="absolute top-2.5 left-4 right-4 h-0.25 bg-gradient-to-r from-transparent via-gray-400 to-transparent opacity-40"></div>
          </div>
        </div>
      </div>
      {/* Fixed Left Navigation Button */}
      <button 
        onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
        disabled={currentSlide === 0}
        className="fixed left-4 top-1/2 transform -translate-y-1/2 bg-slate-800/60 border border-slate-600/40 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed z-50"
      >
        <ChevronLeft className="w-6 h-6 text-gold-leaf" />
      </button>
      {/* Fixed Right Navigation Button */}
      <button 
        onClick={() => setCurrentSlide(Math.min(5, currentSlide + 1))}
        disabled={currentSlide === 5}
        className="fixed right-4 top-1/2 transform -translate-y-1/2 bg-slate-800/60 border border-slate-600/40 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed z-50"
      >
        <ChevronRight className="w-6 h-6 text-gold-leaf" />
      </button>
      {/* Main Leadership Journey Display */}
      <main className="relative z-10 flex-1 flex flex-col justify-center pb-24">
        <div className="max-w-3xl mx-auto px-2">
          
          {/* Central Journey Display */}
          {/* Horizontal Slider Container */}
          <div className="relative">
            {/* Slides Container */}
            <div className="overflow-hidden">
              <div 
                className="flex transition-all duration-700 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {/* Slide 1: Enhanced Leadership Overview */}
                <div className="w-full flex-shrink-0 px-2">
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
                      <div className="space-y-3">
                    {/* Contextual Leadership Profile */}
                    <div className="rounded p-4 bg-blue-950/80 border border-blue-800/60 shadow-md">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Compass className="w-4 h-4 text-blue-400" />
                          <span className="text-sm font-semibold text-blue-200">
                            <TooltipTerm content="Your adaptive leadership approach that changes based on different situations and team dynamics">
                              Your Leadership Context
                            </TooltipTerm>
                          </span>
                        </div>
                        <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full font-semibold">
                          {leadershipProfile?.profileType || 'Discovering'}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <div className="bg-blue-900/60 rounded p-2">
                          <div className="text-xs text-blue-300 mb-1">
                            <TooltipTerm content="Your most natural and frequently used leadership approach when leading others">
                              Primary Style
                            </TooltipTerm>
                          </div>
                          <div className="text-sm font-bold text-blue-100">{leadershipProfile?.profileType || 'Adaptive'}</div>
                          <div className="text-xs text-blue-200 mt-1">
                            {(leadershipProfile?.strengths && Array.isArray(leadershipProfile.strengths)) ? leadershipProfile.strengths.length : 0} core strengths identified
                          </div>
                        </div>
                        <div className="bg-blue-900/60 rounded p-2">
                          <div className="text-xs text-blue-300 mb-1">
                            <TooltipTerm content="The variety of leadership styles you can adapt to based on different situations and team needs">
                              Contextual Range
                            </TooltipTerm>
                          </div>
                          <div className="flex items-center gap-1 mb-1">
                            <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                            <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                            <div className="w-1 h-1 bg-teal-400 rounded-full"></div>
                            <div className="w-1 h-1 bg-amber-400 rounded-full"></div>
                          </div>
                          <div className="text-xs text-blue-200">
                            <TooltipTerm content="Your ability to adjust leadership style in multiple directions - from directive to collaborative, from big-picture to detail-oriented">
                              Multi-directional adaptability
                            </TooltipTerm>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-xs text-blue-100 leading-relaxed">
                        Your <strong>{leadershipProfile?.profileType || 'leadership style'}</strong> adapts across situations. 
                        {(leadershipProfile?.traits && Array.isArray(leadershipProfile.traits) && leadershipProfile.traits.length > 0) ? 
                          ` Key traits: ${leadershipProfile.traits.slice(0, 2).join(', ')}.` : 
                          ' Context shapes your leadership approach naturally.'
                        }
                      </p>
                    </div>

                    {/* Dynamic Growth & Evolution */}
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
                        <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded-full font-semibold">
                          Active
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <div className="bg-indigo-900/60 rounded p-2">
                          <div className="text-xs text-purple-300 mb-1">
                            <TooltipTerm content="Specific leadership skills and competencies you're actively developing and improving">
                              Growth Areas
                            </TooltipTerm>
                          </div>
                          <div className="text-sm font-bold text-purple-100">
                            {(leadershipProfile?.growthAreas && Array.isArray(leadershipProfile.growthAreas)) ? leadershipProfile.growthAreas.length : 2}
                          </div>
                          <div className="text-xs text-purple-200 mt-1">
                            {(leadershipProfile?.growthAreas && Array.isArray(leadershipProfile.growthAreas) && leadershipProfile.growthAreas.length > 0) ? leadershipProfile.growthAreas[0] : 'Communication clarity'}
                          </div>
                        </div>
                        <div className="bg-indigo-900/60 rounded p-2">
                          <div className="text-xs text-purple-300 mb-1">Last Updated</div>
                          <div className="text-sm font-bold text-purple-100">
                            {leadershipProfile?.updatedAt ? 
                              new Date(leadershipProfile.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) :
                              'Today'
                            }
                          </div>
                          <div className="text-xs text-purple-200 mt-1">Profile refresh</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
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
                      <div className="mt-4 bg-blue-900/40 rounded p-3">
                        <div className="flex items-center gap-2 mb-3">
                          <Compass className="w-3 h-3 text-blue-400" />
                          <span className="text-xs font-medium text-blue-200">Leadership Compass</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <Star className="w-3 h-3 text-amber-400" />
                            <span className="text-blue-100">Vision-Driven: 85%</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-3 h-3 text-green-400" />
                            <span className="text-blue-100">People-Focused: 78%</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Zap className="w-3 h-3 text-orange-400" />
                            <span className="text-blue-100">Action-Oriented: 82%</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Brain className="w-3 h-3 text-purple-400" />
                            <span className="text-blue-100">Analytical: 73%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                      </div>
                    )}
                  </ErrorBoundary>
                </div>
                
                {/* Slide 2: Primary Strengths */}
                <div className="w-full flex-shrink-0 px-2">
                  <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md h-full">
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
                        <div key={index} className="bg-orange-800/30 rounded p-2">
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
                
                {/* Slide 3: Communication Style */}
                <div className="w-full flex-shrink-0 px-2">
                  <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md h-full">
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
                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center">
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
                
                {/* Slide 4: Contextual Traits */}
                <div className="w-full flex-shrink-0 px-2">
                  <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md h-full">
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
                              <div key={i} className={`w-1 h-1 rounded-full ${
                                i < (4 - index) ? 'bg-blue-400' : 'bg-blue-800'
                              }`}></div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Contextual Traits Effectiveness Chart */}
                    <div className="mt-4 bg-blue-900/40 rounded p-3">
                      <div className="flex items-center gap-2 mb-3">
                        <BarChart className="w-3 h-3 text-blue-400" />
                        <span className="text-xs font-medium text-blue-200">Situational Effectiveness</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-blue-100">Crisis Management</span>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-1 bg-blue-800 rounded">
                              <div className="w-9 h-1 bg-blue-400 rounded"></div>
                            </div>
                            <span className="text-blue-300">75%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-blue-100">Team Building</span>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-1 bg-blue-800 rounded">
                              <div className="w-10 h-1 bg-green-400 rounded"></div>
                            </div>
                            <span className="text-green-300">85%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-blue-100">Innovation Projects</span>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-1 bg-blue-800 rounded">
                              <div className="w-8 h-1 bg-purple-400 rounded"></div>
                            </div>
                            <span className="text-purple-300">68%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-blue-100">Daily Operations</span>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-1 bg-blue-800 rounded">
                              <div className="w-11 h-1 bg-amber-400 rounded"></div>
                            </div>
                            <span className="text-amber-300">92%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Slide 5: Leadership Philosophy */}
                <div className="w-full flex-shrink-0 px-2">
                  <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md h-full">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Lightbulb className="w-4 h-4 text-amber-400" />
                        <span className="text-sm font-semibold text-amber-200">
                          <TooltipTerm content="Your core beliefs and principles about what effective leadership means and how it should be practiced">
                            Leadership Philosophy
                          </TooltipTerm>
                        </span>
                      </div>

                    </div>
                    
                    <div className="bg-amber-800/40 rounded p-3 mt-3 mb-4">
                      <p className="text-xs text-amber-100 italic text-center leading-relaxed">
                        {leadershipProfile?.leadershipPhilosophy || 'This philosophy grows and adapts based on your module reflections and feedback'}
                      </p>
                    </div>
                    
                    {/* Philosophy Strength Indicators */}
                    <div className="grid grid-cols-3 gap-2 mt-4">
                      <div className="text-center">
                        <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-amber-400/20 border border-amber-400/50 flex items-center justify-center">
                          <BarChart className="w-4 h-4 text-amber-400" />
                        </div>
                        <span className="text-xs text-amber-200">
                          <TooltipTerm content="Your ability to see and communicate future possibilities and goals for your team or organization">
                            Vision
                          </TooltipTerm>
                        </span>
                      </div>
                      <div className="text-center">
                        <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-amber-400/20 border border-amber-400/50 flex items-center justify-center">
                          <Heart className="w-4 h-4 text-amber-400" />
                        </div>
                        <span className="text-xs text-amber-200">
                          <TooltipTerm content="The fundamental principles and beliefs that guide your leadership decisions and behavior">
                            Values
                          </TooltipTerm>
                        </span>
                      </div>
                      <div className="text-center">
                        <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-amber-400/20 border border-amber-400/50 flex items-center justify-center">
                          <Target className="w-4 h-4 text-amber-400" />
                        </div>
                        <span className="text-xs text-amber-200">
                          <TooltipTerm content="How you translate your vision and values into concrete steps and measurable results">
                            Action
                          </TooltipTerm>
                        </span>
                      </div>
                    </div>
                    
                    {/* Philosophy Alignment Table */}
                    <div className="mt-4 bg-amber-900/40 rounded p-3">
                      <div className="flex items-center gap-2 mb-3">
                        <Lightbulb className="w-3 h-3 text-amber-400" />
                        <span className="text-xs font-medium text-amber-200">Philosophy in Action</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Star className="w-3 h-3 text-amber-400" />
                            <span className="text-amber-100">Decision Making</span>
                          </div>
                          <span className="text-amber-300">Values-Driven</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Users className="w-3 h-3 text-blue-400" />
                            <span className="text-amber-100">Team Engagement</span>
                          </div>
                          <span className="text-blue-300">Collaborative</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Target className="w-3 h-3 text-green-400" />
                            <span className="text-amber-100">Goal Setting</span>
                          </div>
                          <span className="text-green-300">Vision-Aligned</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Slide 6: Growth Areas & Stress Responses */}
                <div className="w-full flex-shrink-0 px-2">
                  <div className="grid grid-rows-2 gap-2 h-full">
                    {/* Growth Areas */}
                    <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-teal-400" />
                          <span className="text-sm font-semibold text-teal-200">
                            <TooltipTerm content="Specific leadership skills and competencies you're actively working to develop and improve">
                              Growth Areas
                            </TooltipTerm>
                          </span>
                        </div>
  
                      </div>
                      <p className="text-xs text-teal-100 mb-2">Identified through module insights</p>
                      <div className="text-xs text-teal-100">
                        🌱 <TooltipTerm content="Communication clarity: Being clear, concise, and understandable when sharing information. Decision confidence: Making choices with assurance and conviction.">
                          {(leadershipProfile?.growthAreas || ['Communication clarity', 'Decision confidence']).join(', ') || 'New growth opportunities identified as you progress through modules'}
                        </TooltipTerm>
                      </div>
                      
                      {/* Growth Progress Chart */}
                      <div className="mt-3 bg-teal-900/40 rounded p-2">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-3 h-3 text-teal-400" />
                          <span className="text-xs font-medium text-teal-200">Growth Progress</span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-teal-100">This Month</span>
                            <div className="flex items-center gap-1">
                              <ArrowUp className="w-3 h-3 text-green-400" />
                              <span className="text-green-300">+12%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-teal-100">Next Target</span>
                            <span className="text-teal-300">Advanced</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Stress Responses */}
                    <div className="rounded p-3 bg-slate-800/40 border border-slate-600/50 shadow-md">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-rose-400" />
                          <span className="text-sm font-semibold text-rose-200">
                            <TooltipTerm content="How you typically react and behave when facing pressure, challenges, or high-stress situations">
                              Stress Responses
                            </TooltipTerm>
                          </span>
                        </div>
  
                      </div>
                      <p className="text-xs text-rose-100 mb-2">How you typically respond under pressure</p>
                      <div className="text-xs text-rose-100">
                        🔄 <TooltipTerm content="Seek consensus: Looking for agreement and buy-in from team members when under pressure. Analyze options: Taking time to carefully consider different approaches before acting.">
                          {(leadershipProfile?.stressResponses || ['Seek consensus', 'Analyze options']).join(', ') || 'These responses adapt as you learn better coping strategies through training'}
                        </TooltipTerm>
                      </div>
                      
                      {/* Stress Response Effectiveness Chart */}
                      <div className="mt-3 bg-rose-900/40 rounded p-2">
                        <div className="flex items-center gap-2 mb-2">
                          <Gauge className="w-3 h-3 text-rose-400" />
                          <span className="text-xs font-medium text-rose-200">Response Effectiveness</span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-rose-100">High Pressure</span>
                            <div className="flex items-center gap-1">
                              <Shield className="w-3 h-3 text-blue-400" />
                              <span className="text-blue-300">Adaptive</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-rose-100">Recovery Time</span>
                            <span className="text-green-300">Fast</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Slide Indicators Only */}
            <div className="flex justify-center gap-1 mt-3">
              {[...Array(6)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    currentSlide === index 
                      ? 'bg-gold-leaf shadow-lg' 
                      : 'bg-gold-leaf/30 hover:bg-gold-leaf/50'
                  }`}
                />
              ))}
            </div>
          </div>
          
          {/* Slide Indicators */}
          <div className="flex justify-center items-center mt-6 space-x-2">
            {[0, 1, 2, 3, 4, 5].map((slideIndex) => (
              <button
                key={slideIndex}
                onClick={() => setCurrentSlide(slideIndex)}
                className={`transition-all duration-300 rounded-full ${
                  currentSlide === slideIndex
                    ? 'w-8 h-2 bg-gold-leaf shadow-lg shadow-gold-leaf/50'
                    : 'w-2 h-2 bg-gold-leaf/40 hover:bg-gold-leaf/70 hover:scale-125'
                } transform hover:shadow-md`}
                aria-label={`Go to slide ${slideIndex + 1} of 6`}
              />
            ))}
            <span className="ml-3 text-xs text-gold-leaf/70 font-medium">
              {currentSlide + 1} of 6
            </span>
          </div>
        </div>
      </main>
      {/* Window Sill - Primary Actions with Progress Stats, Status & Tools */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-b from-amber-100 to-amber-200 border-t-8 border-amber-900 shadow-[0_-6px_12px_rgba(0,0,0,0.3),0_2px_4px_rgba(139,69,19,0.2),inset_0_-1px_0_rgba(255,255,255,0.4)] before:absolute before:top-0 before:left-0 before:right-0 before:h-2 before:bg-gradient-to-b before:from-amber-700 before:to-amber-800 before:shadow-[0_-4px_8px_rgba(0,0,0,0.4)] z-40 mt-[0px] mb-[0px] pt-[10px] pb-[10px]">
        <div className="max-w-3xl mx-auto px-2 pt-2 pb-1">
          <div className="flex items-center justify-between">
            <Link href="/units">
              <button className="luxury-card h-8 px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group">
                <BookOpen className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
                <span className="font-semibold text-xs gold-leaf-text group-hover:text-gold-leaf-light transition-colors ml-1">Start Learning</span>
              </button>
            </Link>
            
            <button 
              onClick={() => handleOpenModal('microObjectives')}
              className="luxury-card h-8 px-3 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
            >
              <Eye className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
              <span className="font-semibold text-xs gold-leaf-text group-hover:text-gold-leaf-light transition-colors ml-1">View Objectives</span>
            </button>

            <div className="luxury-card h-8 px-3 rounded-lg flex items-center justify-center shadow-medium hover:shadow-elevated transition-all duration-200">
              <span className="text-sm font-bold gold-leaf-text">0</span>
              <span className="text-xs executive-text opacity-80 ml-1">Completed</span>
            </div>

            <div className="luxury-card h-8 px-3 rounded-lg flex items-center justify-center shadow-medium hover:shadow-elevated transition-all duration-200">
              <span className="text-sm font-bold gold-leaf-text">{units.length * 8}</span>
              <span className="text-xs executive-text opacity-80 ml-1">Total</span>
            </div>

            {(!teams || teams.length === 0) && (
              <div className="luxury-card h-8 px-3 rounded-lg flex items-center justify-center shadow-medium hover:shadow-elevated transition-all duration-200">
                <div className="w-1 h-1 bg-gold-leaf rounded-full shadow-lg"></div>
                <span className="text-xs gold-leaf-text font-bold ml-1">Individual</span>
              </div>
            )}

            <Link href="/analytics">
              <button className="luxury-card h-8 w-8 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group" title="Analytics">
                <BarChart3 className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
              </button>
            </Link>
            
            <button 
              onClick={() => handleOpenModal('socialShare')}
              className="luxury-card h-8 w-8 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
              title="Share"
            >
              <Share2 className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
            </button>
            
            <button 
              onClick={() => handleOpenModal('sensoryLessons')}
              className="luxury-card h-8 w-8 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
              title="Focus"
            >
              <Brain className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
            </button>
            
            <button 
              onClick={() => handleOpenModal('accessibility')}
              className="luxury-card h-8 w-8 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group"
              title="Access"
            >
              <Eye className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
            </button>
            
            <button 
              onClick={() => handleOpenModal('notifications')}
              className="luxury-card h-8 w-8 rounded-lg flex items-center justify-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group relative"
              title="Notifications"
            >
              <Bell className="w-3 h-3 text-gold-leaf group-hover:text-gold-leaf-light transition-colors" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center border border-surface-primary shadow-lg">2</span>
            </button>
          </div>
        </div>
      </div>
      {/* Accessibility Menu */}
      <AccessibilityMenu 
        isOpen={isAccessibilityMenuOpen} 
        onClose={() => setIsAccessibilityMenuOpen(false)} 
      />
      {/* Social Media Share */}
      <SocialMediaShare 
        moduleTitle="Module 1.3: Contextual Embedding"
        unitName="NORTH (Sense)"
        teamName={teams?.length > 0 ? teams[0]?.name : "Your Team"}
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
                  className="text-gray-400 hover:text-orange-400 text-xl font-bold transition-colors rounded-full p-2 hover:bg-gray-800 flex-shrink-0"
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
                  className="text-gray-400 hover:text-orange-400 text-xl font-bold transition-colors rounded-full p-2 hover:bg-gray-800 flex-shrink-0"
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
                <button className="w-full text-center text-sm text-orange-400 hover:text-orange-300 transition-colors rounded-lg px-4 py-2 hover:bg-gray-800 whitespace-nowrap">
                  View All Notifications
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Leadership Assessment Modal */}
      {isAssessmentOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl border border-gold-leaf/20">
            <StarCompassAssessment
              onComplete={() => {
                setIsAssessmentOpen(false);
                toast({
                  title: "Assessment Complete!",
                  description: "Your leadership profile has been updated.",
                });
                // Refresh the leadership profile data
                queryClient.invalidateQueries({ queryKey: ["/api/profile/leadership"] });
              }}
              onCancel={() => setIsAssessmentOpen(false)}
            />
          </div>
        </div>
      )}
      
      {/* Retake Confirmation Dialog */}
      {showRetakeConfirmation && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-lg p-6 w-full max-w-md shadow-2xl border border-gold-leaf/20">
            <h3 className="text-lg font-semibold text-gold-leaf mb-3">Retake Leadership Assessment?</h3>
            <p className="text-sm text-gray-300 mb-6">
              Taking the assessment again will update your current leadership profile. Your previous results will be saved in your assessment history.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowRetakeConfirmation(false)}
                className="px-4 py-2 text-sm bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowRetakeConfirmation(false);
                  setIsAssessmentOpen(true);
                }}
                className="px-4 py-2 text-sm bg-gold-leaf text-slate-900 rounded-lg hover:bg-gold-leaf-light transition-colors duration-200 font-medium"
              >
                Retake Assessment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}