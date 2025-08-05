import { useEffect, useState } from "react";
// Authentication removed - public access enabled
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { BookOpen, Eye, ChevronLeft, ChevronRight, Brain, BarChart3, Compass, Sun, Users, Star } from "lucide-react";
// Auth utilities removed - no longer needed
import { useToast } from "@/hooks/use-toast";
import AccessibilityMenu from "@/components/accessibility-menu";
import SensoryRegulationLessons from "@/components/sensory-regulation-lessons";

import LeadershipAssessment from "@/components/leadership-assessment";


import UnitNavigationSection from "@/components/unit-navigation-section";
import CompassParticles from "@/components/compass-particles";
import compassRoseImage from '@assets/image_1754383520211.png';
import northNameplate from '@assets/image_1754357215697.png';
import eastNameplate from '@assets/image_1754358300549.png';
import southNameplate from '@assets/image_1754358352193.png';
import westNameplate from '@assets/image_1754358209430.png';
import leatherTexture from '@assets/image_1754388545134.png';

import mindfulnessImage from "@assets/image_1754392074888.png";
import leadershipImage1 from "@assets/image_1754392100977.png";
import accessibilityImage from "@assets/image_1754392860432.png";
import accessibilityText from "@assets/b1bb67ef-1c7e-486e-ac05-258dd9ebca82_1754394040623.png";
import inclusiveLeadersProject from "@assets/a307f0ca-50ff-4d64-bdab-c36a25e91552_1754394443508.png";
import inclusiveTitle from "@assets/4a81c16c-2bdd-48da-9562-45273c273ae2_1754410220326.png";
import leadersTitle from "@assets/cd6964de-7ce8-450f-9dd4-e37f56292ac8_1754410940528.png";
import projectTitle from "@assets/9e025418-fd45-4254-93d6-644c94e11f31_1754411444135.png";
import ilpLogo from "@assets/0e4e55e8-5a75-4756-b9ab-d000f5b7ff9b_1754412669526.png";

import mindfulnessText from "@assets/c65f32f1-8c1c-4004-8492-76fcd9cfce2c_1754394971052.png";
import northPlate from "@assets/image_1754395008335.png";
import eastPlate from "@assets/image_1754395017749.png";
import southPlate from "@assets/image_1754395023243.png";
import westPlate from "@assets/image_1754395035321.png";


import TeamCodeModal from "@/components/team-code-modal";
import { SparkleEffect } from "@/components/SparkleEffect";

import { User, Team } from '@/types/dashboard';
import { Unit } from '@shared/schema';

export default function Dashboard() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [isAccessibilityMenuOpen, setIsAccessibilityMenuOpen] = useState(false);
  const [isSensoryLessonsOpen, setIsSensoryLessonsOpen] = useState(false);
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [showRetakeConfirmation, setShowRetakeConfirmation] = useState(false);

  const [showJoinTeam, setShowJoinTeam] = useState(false);
  

  const { data: units = [] } = useQuery<Unit[]>({
    queryKey: ["/api/units"],
    retry: false,
  });

  const { data: teams = [] } = useQuery<Team[]>({
    queryKey: ["/api/teams/my"],
    retry: false,
  });



  // Public access enabled - no authentication required

  // Modal handler for header buttons
  const handleOpenModal = (modalKey: string) => {
    switch (modalKey) {
      case 'accessibility':
        setIsAccessibilityMenuOpen(true);
        break;
      case 'sensoryLessons':
        setIsSensoryLessonsOpen(true);
        break;
    }
  };


  return (
    <div className="leather-book-container h-screen max-h-screen overflow-hidden flex flex-col">
      {/* Leather Book Spine and Binding */}
      <div className="leather-book-spine-left"></div>
      <div className="leather-book-spine-right"></div>
      {/* Main Book Page Container */}
      <div className="leather-book-page flex flex-col h-full overflow-hidden relative"
           style={{
             background: `
               linear-gradient(rgba(20, 15, 10, 0.4), rgba(20, 15, 10, 0.4)),
               url(${leatherTexture}) center center / cover no-repeat
             `
           }}>
        
        {/* Title Images - Fully Responsive Scaling */}
        <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center z-20"
             style={{ 
               top: 'clamp(0.5rem, 2vw, 1rem)',
               gap: 'clamp(0.25rem, 1vw, 1rem)' 
             }}>
          <img 
            src={inclusiveTitle}
            alt="INCLUSIVE"
            className="w-auto object-contain"
            style={{
              height: 'clamp(3rem, 12vw, 16rem)',
              maxWidth: '30vw',
              filter: 'drop-shadow(0 2px 6px rgba(139,69,19,0.6)) brightness(1.1) contrast(1.1)'
            }}
          />
          <img 
            src={leadersTitle}
            alt="LEADERS"
            className="w-auto object-contain"
            style={{
              height: 'clamp(3.6rem, 14.4vw, 19.2rem)',
              maxWidth: '36vw',
              filter: 'drop-shadow(0 2px 6px rgba(139,69,19,0.6)) brightness(1.1) contrast(1.1)'
            }}
          />
          <img 
            src={projectTitle}
            alt="PROJECT"
            className="w-auto object-contain"
            style={{
              height: 'clamp(3rem, 12vw, 16rem)',
              maxWidth: '30vw',
              filter: 'drop-shadow(0 2px 6px rgba(139,69,19,0.6)) brightness(1.1) contrast(1.1)'
            }}
          />
        </div>

        {/* Main Content Area with Compass - Fully Responsive */}
        <div className="flex-1 flex items-center justify-center relative z-10"
             style={{
               paddingLeft: 'clamp(0.5rem, 2vw, 1rem)',
               paddingRight: 'clamp(0.5rem, 2vw, 1rem)',
               paddingBottom: 'clamp(2rem, 4vw, 4rem)',
               paddingTop: 'clamp(3rem, 10vw, 5rem)'
             }}>
          <div className="relative mx-auto aspect-square"
               style={{ 
                 width: 'min(80vw, 80vh)',
                 height: 'min(80vw, 80vh)',
                 maxWidth: '600px',
                 maxHeight: '600px'
               }}>
            {/* Center - Compass Rose Star */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <img 
                src={compassRoseImage} 
                alt="SSD Compass Rose" 
                className="w-full h-full object-contain"
                style={{
                  backgroundColor: 'transparent'
                }}
              />
            </div>

            {/* ILP Logo in Center - Glowing Medallion */}
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <Link href="/help">
                <button className="transition-all duration-200 hover:scale-110 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50 rounded-full relative"
                        style={{ padding: 'clamp(0.25rem, 0.5vw, 0.5rem)' }}>
                  {/* Glowing background layers */}
                  <div className="absolute inset-0 rounded-full animate-pulse"
                       style={{
                         background: 'radial-gradient(circle, rgba(255,215,0,0.4) 0%, rgba(255,165,0,0.2) 50%, transparent 70%)',
                         filter: 'blur(8px)',
                         transform: 'scale(1.5)'
                       }}
                  />
                  <div className="absolute inset-0 rounded-full"
                       style={{
                         background: 'radial-gradient(circle, rgba(255,215,0,0.6) 0%, rgba(255,165,0,0.3) 40%, transparent 60%)',
                         filter: 'blur(4px)',
                         transform: 'scale(1.2)',
                         animation: 'pulse 2s ease-in-out infinite alternate'
                       }}
                  />
                  <img 
                    src={ilpLogo}
                    alt="ILP - Click for help and guidance" 
                    className="object-contain relative z-10"
                    style={{
                      width: 'clamp(2.5rem, 10vw, 6rem)',
                      height: 'clamp(2.5rem, 10vw, 6rem)',
                      filter: 'drop-shadow(0 4px 8px rgba(139,69,19,0.8)) drop-shadow(0 0 12px rgba(255,215,0,0.8)) brightness(1.1) contrast(1.05)',
                      backgroundColor: 'transparent'
                    }}
                  />
                </button>
              </Link>
            </div>

            {/* NORTH Plate - Glowing with Sparks */}
            <div className="absolute left-1/2 transform -translate-x-1/2 z-20"
                 style={{ top: 'clamp(-3rem, -10%, -2rem)' }}>
              <div className="relative">
                <SparkleEffect sparkCount={4} sparkColor="rgba(255, 200, 50, 1)" />
                <Link href="/unit/north">
                  <button className="transition-all duration-200 hover:scale-105 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50 rounded relative">
                    {/* Glowing background layers */}
                    <div className="absolute inset-0 rounded animate-pulse"
                         style={{
                           background: 'radial-gradient(ellipse, rgba(255,105,180,0.4) 0%, rgba(220,20,60,0.2) 50%, transparent 70%)',
                           filter: 'blur(6px)',
                           transform: 'scale(1.4)'
                         }}
                    />
                    <div className="absolute inset-0 rounded"
                         style={{
                           background: 'radial-gradient(ellipse, rgba(255,105,180,0.6) 0%, rgba(220,20,60,0.3) 40%, transparent 60%)',
                           filter: 'blur(3px)',
                           transform: 'scale(1.2)',
                           animation: 'pulse 2.5s ease-in-out infinite alternate'
                         }}
                    />
                    <img 
                      src={northPlate} 
                      alt="NORTH - Sense" 
                      className="w-auto object-contain relative z-10"
                      style={{
                        height: 'clamp(3rem, 12vw, 7rem)',
                        maxWidth: '25vw',
                        filter: 'drop-shadow(0 3px 6px rgba(139,69,19,0.8)) drop-shadow(0 0 8px rgba(255,105,180,0.8)) brightness(1.1) contrast(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>

            {/* EAST Plate - Glowing with Sparks */}
            <div className="absolute top-1/2 transform -translate-y-1/2 z-20"
                 style={{ right: 'clamp(-3rem, -10%, -2rem)' }}>
              <div className="relative">
                <SparkleEffect sparkCount={4} sparkColor="rgba(255, 180, 30, 1)" />
                <Link href="/unit/east">
                  <button className="transition-all duration-200 hover:scale-105 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50 rounded relative">
                    {/* Glowing background layers */}
                    <div className="absolute inset-0 rounded animate-pulse"
                         style={{
                           background: 'radial-gradient(ellipse, rgba(255,105,180,0.4) 0%, rgba(220,20,60,0.2) 50%, transparent 70%)',
                           filter: 'blur(6px)',
                           transform: 'scale(1.4)'
                         }}
                    />
                    <div className="absolute inset-0 rounded"
                         style={{
                           background: 'radial-gradient(ellipse, rgba(255,105,180,0.6) 0%, rgba(220,20,60,0.3) 40%, transparent 60%)',
                           filter: 'blur(3px)',
                           transform: 'scale(1.2)',
                           animation: 'pulse 2.5s ease-in-out infinite alternate'
                         }}
                    />
                    <img 
                      src={eastPlate} 
                      alt="EAST - Track" 
                      className="w-auto object-contain relative z-10"
                      style={{
                        height: 'clamp(3rem, 12vw, 7rem)',
                        maxWidth: '25vw',
                        filter: 'drop-shadow(0 3px 6px rgba(139,69,19,0.8)) drop-shadow(0 0 8px rgba(255,105,180,0.8)) brightness(1.1) contrast(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>

            {/* SOUTH Plate - Glowing with Sparks */}
            <div className="absolute left-1/2 transform -translate-x-1/2 z-20"
                 style={{ bottom: 'clamp(-3rem, -10%, -2rem)' }}>
              <div className="relative">
                <SparkleEffect sparkCount={4} sparkColor="rgba(255, 220, 80, 1)" />
                <Link href="/unit/south">
                  <button className="transition-all duration-200 hover:scale-105 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50 rounded relative">
                    {/* Glowing background layers */}
                    <div className="absolute inset-0 rounded animate-pulse"
                         style={{
                           background: 'radial-gradient(ellipse, rgba(255,105,180,0.4) 0%, rgba(220,20,60,0.2) 50%, transparent 70%)',
                           filter: 'blur(6px)',
                           transform: 'scale(1.4)'
                         }}
                    />
                    <div className="absolute inset-0 rounded"
                         style={{
                           background: 'radial-gradient(ellipse, rgba(255,105,180,0.6) 0%, rgba(220,20,60,0.3) 40%, transparent 60%)',
                           filter: 'blur(3px)',
                           transform: 'scale(1.2)',
                           animation: 'pulse 2.5s ease-in-out infinite alternate'
                         }}
                    />
                    <img 
                      src={southPlate} 
                      alt="SOUTH - Align" 
                      className="w-auto object-contain relative z-10"
                      style={{
                        height: 'clamp(3rem, 12vw, 7rem)',
                        maxWidth: '25vw',
                        filter: 'drop-shadow(0 3px 6px rgba(139,69,19,0.8)) drop-shadow(0 0 8px rgba(255,105,180,0.8)) brightness(1.1) contrast(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>

            {/* WEST Plate - Glowing with Sparks */}
            <div className="absolute top-1/2 transform -translate-y-1/2 z-20"
                 style={{ left: 'clamp(-3rem, -10%, -2rem)' }}>
              <div className="relative">
                <SparkleEffect sparkCount={4} sparkColor="rgba(255, 160, 20, 1)" />
                <Link href="/unit/west">
                  <button className="transition-all duration-200 hover:scale-105 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50 rounded relative">
                    {/* Glowing background layers */}
                    <div className="absolute inset-0 rounded animate-pulse"
                         style={{
                           background: 'radial-gradient(ellipse, rgba(255,105,180,0.4) 0%, rgba(220,20,60,0.2) 50%, transparent 70%)',
                           filter: 'blur(6px)',
                           transform: 'scale(1.4)'
                         }}
                    />
                    <div className="absolute inset-0 rounded"
                         style={{
                           background: 'radial-gradient(ellipse, rgba(255,105,180,0.6) 0%, rgba(220,20,60,0.3) 40%, transparent 60%)',
                           filter: 'blur(3px)',
                           transform: 'scale(1.2)',
                           animation: 'pulse 2.5s ease-in-out infinite alternate'
                         }}
                    />
                    <img 
                      src={westPlate} 
                      alt="WEST - Repair, Restore, Rejoice" 
                      className="w-auto object-contain relative z-10"
                      style={{
                        height: 'clamp(3rem, 12vw, 7rem)',
                        maxWidth: '25vw',
                        filter: 'drop-shadow(0 3px 6px rgba(139,69,19,0.8)) drop-shadow(0 0 8px rgba(255,105,180,0.8)) brightness(1.1) contrast(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>
          </div>
          

          
        </div>
      
        {/* Bottom Navigation - Fully Responsive */}
        <div className="absolute left-0 right-0 z-50"
             style={{ bottom: 'clamp(0.5rem, 2vw, 1rem)' }}>
          <div className="flex items-center justify-center"
               style={{ 
                 gap: 'clamp(0.5rem, 3vw, 2rem)',
                 paddingLeft: 'clamp(0.5rem, 2vw, 1.5rem)',
                 paddingRight: 'clamp(0.5rem, 2vw, 1.5rem)'
               }}>
            <button 
              onClick={() => handleOpenModal('sensoryLessons')}
              className="transition-all duration-200 hover:scale-105 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50 rounded"
            >
              <img 
                src={mindfulnessText} 
                alt="MINDFULNESS - Open mindfulness and sensory regulation lessons" 
                className="w-auto object-contain"
                style={{ 
                  height: 'clamp(3rem, 10vw, 12rem)',
                  maxWidth: '40vw',
                  backgroundColor: 'transparent',
                  filter: 'drop-shadow(0 2px 4px rgba(139,69,19,0.6)) brightness(1.1) contrast(1.05)'
                }}
              />
            </button>
            
            <button 
              onClick={() => handleOpenModal('accessibility')}
              className="transition-all duration-200 hover:scale-105 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50 rounded"
            >
              <img 
                src={accessibilityText}
                alt="ACCESSIBILITY - Open accessibility options and settings" 
                className="w-auto object-contain"
                style={{ 
                  height: 'clamp(3.6rem, 12vw, 14.4rem)',
                  maxWidth: '48vw',
                  backgroundColor: 'transparent',
                  filter: 'drop-shadow(0 2px 4px rgba(139,69,19,0.6)) brightness(1.1) contrast(1.05)'
                }}
              />
            </button>
          </div>
        </div>
      {/* Accessibility Menu */}
      <AccessibilityMenu 
        isOpen={isAccessibilityMenuOpen} 
        onClose={() => setIsAccessibilityMenuOpen(false)} 
      />
      {/* Sensory Regulation Lessons */}
      <SensoryRegulationLessons 
        isOpen={isSensoryLessonsOpen}
        onClose={() => setIsSensoryLessonsOpen(false)}
        currentStressLevel="medium"
      />
      {/* Leadership Assessment Modal */}
      {isAssessmentOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-2">
          <div className="bg-slate-900 rounded-lg w-full max-w-3xl max-h-[95vh] overflow-auto shadow-2xl border border-gold-leaf/20">
            <LeadershipAssessment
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
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-2">
          <div className="bg-slate-900 rounded-lg p-4 w-full max-w-sm shadow-2xl border border-gold-leaf/20">
            <h3 className="text-base font-semibold text-gold-leaf mb-2">Retake Leadership Assessment?</h3>
            <p className="text-sm text-gray-300 mb-4">
              Taking the assessment again will update your current leadership profile. Your previous results will be saved in your assessment history.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowRetakeConfirmation(false)}
                className="px-4 py-2 text-sm bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
        {/* Team Code Modal for Join functionality */}
        <TeamCodeModal 
          isOpen={showJoinTeam} 
          onClose={() => setShowJoinTeam(false)}
        />
      </div>
    </div>
  );
}