import { useState } from "react";
import { Link, useLocation } from "wouter";
import PasswordEntryModal from "@/components/password-entry-modal";
import VideoBackground from "@/components/video-background";
import { Pause, Play } from "lucide-react";
import compassRoseImage from '@assets/image_1754383520211.png';
import northNameplate from '@assets/image_1754357215697.png';
import eastNameplate from '@assets/image_1754358300549.png';
import southNameplate from '@assets/image_1754358352193.png';
import westNameplate from '@assets/image_1754358209430.png';
import inclusiveTitle from "@assets/image_1754386892618.png";
import leadersTitle from "@assets/image_1754386907341.png";
import projectTitle from "@assets/image_1754386946787.png";

export default function Landing() {
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [, setLocation] = useLocation();

  const handleEnter = () => {
    setShowPasswordModal(true);
  };

  return (
    <div className="relative min-h-screen">
      {/* Skip Navigation Links for Accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:rounded focus:shadow-lg"
      >
        Skip to main content
      </a>
      {/* Video Background */}
      <VideoBackground />
      {/* Video Controls for Accessibility */}
      <button
        onClick={() => {
          const video = document.querySelector('video');
          if (video) {
            if (isVideoPaused) {
              video.play();
              setIsVideoPaused(false);
            } else {
              video.pause();
              setIsVideoPaused(true);
            }
          }
        }}
        className="fixed bottom-4 left-4 z-20 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white/90 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label={isVideoPaused ? "Play background video" : "Pause background video"}
      >
        {isVideoPaused ? <Play className="h-5 w-5 text-gray-700" /> : <Pause className="h-5 w-5 text-gray-700" />}
      </button>
      
      {/* Main Content - Centered and moved down */}
      <main 
        id="main-content"
        className="fixed top-[144px] left-1/2 transform -translate-x-1/2 z-10"
        role="main"
      >
        <div className="text-center motion-safe:fade-in">
          {/* Hero Title Images - Inclusive Leaders on one line, Project below */}
          <div className="mb-6">
            <div className="flex justify-center items-center gap-4 mb-2">
              <img 
                src={inclusiveTitle} 
                alt="Inclusive - Part of the Inclusive Leaders Project title" 
                className="h-20 object-contain"
                style={{ 
                  backgroundColor: 'transparent',
                  filter: 'sepia(25%) saturate(75%) hue-rotate(25deg) brightness(1.3) contrast(0.85)'
                }}
              />
              <img 
                src={leadersTitle} 
                alt="Leaders - Part of the Inclusive Leaders Project title" 
                className="h-20 object-contain"
                style={{ 
                  backgroundColor: 'transparent',
                  filter: 'sepia(25%) saturate(75%) hue-rotate(25deg) brightness(1.3) contrast(0.85)'
                }}
              />
            </div>
            <div className="flex justify-center">
              <img 
                src={projectTitle} 
                alt="Project - Completing the Inclusive Leaders Project title" 
                className="h-20 object-contain"
                style={{ 
                  backgroundColor: 'transparent',
                  filter: 'sepia(25%) saturate(75%) hue-rotate(25deg) brightness(1.3) contrast(0.85)'
                }}
              />
            </div>
          </div>
          
          {/* Compass Rose and Navigation */}
          <div className="relative w-full max-w-4xl mx-auto mb-8">
            {/* Center - Compass Rose Star */}
            <div className="flex items-center justify-center">
              <img 
                src={compassRoseImage} 
                alt="Leadership Compass Rose" 
                className="w-[400px] h-[400px] object-contain"
                style={{ backgroundColor: 'transparent' }}
              />
            </div>
            
            {/* NORTH - Positioned at the top */}
            <div className="absolute top-[5%] left-1/2 transform -translate-x-1/2 z-20">
              <div className="w-40 h-20">
                <Link href="/unit/north">
                  <button
                    type="button"
                    className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-transparent rounded-lg hover:scale-105 hover:shadow-lg"
                  >
                    <img 
                      src={northNameplate} 
                      alt="NORTH - Sense" 
                      className="absolute inset-0 w-full h-full object-contain rounded-lg"
                      style={{
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8)) brightness(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>
            
            {/* EAST - Positioned at the right */}
            <div className="absolute right-[5%] top-1/2 transform -translate-y-1/2 z-20">
              <div className="w-40 h-20">
                <Link href="/unit/east">
                  <button
                    type="button"
                    className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-transparent rounded-lg hover:scale-105 hover:shadow-lg"
                  >
                    <img 
                      src={eastNameplate} 
                      alt="EAST - Track" 
                      className="absolute inset-0 w-full h-full object-contain rounded-lg"
                      style={{
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8)) brightness(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>
            
            {/* SOUTH - Positioned at the bottom */}
            <div className="absolute bottom-[5%] left-1/2 transform -translate-x-1/2 z-20">
              <div className="w-40 h-20">
                <Link href="/unit/south">
                  <button
                    type="button"
                    className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-transparent rounded-lg hover:scale-105 hover:shadow-lg"
                  >
                    <img 
                      src={southNameplate} 
                      alt="SOUTH - Align" 
                      className="absolute inset-0 w-full h-full object-contain rounded-lg"
                      style={{
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8)) brightness(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>
            
            {/* WEST - Positioned at the left */}
            <div className="absolute left-[5%] top-1/2 transform -translate-y-1/2 z-20">
              <div className="w-40 h-20">
                <Link href="/unit/west">
                  <button
                    type="button"
                    className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-transparent rounded-lg hover:scale-105 hover:shadow-lg"
                  >
                    <img 
                      src={westNameplate} 
                      alt="WEST - Repair, Restore, Rejoice" 
                      className="absolute inset-0 w-full h-full object-contain rounded-lg"
                      style={{
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8)) brightness(1.05)',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </button>
                </Link>
              </div>
            </div>
          </div>
          
          {/* Hidden heading for screen readers */}
          <h1 className="sr-only">Inclusive Leaders Project</h1>
          
          {/* Descriptive text for screen readers */}
          <p className="sr-only">
            Welcome to The Inclusive Leader's Project. A comprehensive platform for developing inclusive leadership skills through interactive modules and team collaboration.
          </p>
          
          {/* CTA Section with improved accessibility - Centered button */}
          <div className="flex justify-center gap-4" role="group" aria-label="Get started options">
            <Link href="/unit/north">
              <button 
                className="font-display bg-gray-600 hover:bg-gray-700 text-white shadow-xl hover:shadow-2xl px-8 py-4 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all rounded-lg inline-block text-[18px] font-semibold"
                aria-describedby="explore-desc"
              >
                Explore Modules
              </button>
            </Link>
            <button 
              onClick={handleEnter}
              className="font-display bg-blue-600 hover:bg-blue-700 text-white shadow-xl hover:shadow-2xl px-8 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all rounded-lg inline-block text-[18px] font-semibold"
              aria-describedby="enter-desc"
            >
              Enter with Invite Code
            </button>
            <span id="explore-desc" className="sr-only">
              Explore available modules without signing in
            </span>
            <span id="enter-desc" className="sr-only">
              Enter your invite code to start your leadership journey
            </span>
          </div>
        </div>
      </main>
      {/* Password Entry Modal */}
      <PasswordEntryModal 
        isOpen={showPasswordModal} 
        onClose={() => setShowPasswordModal(false)} 
      />
      {/* WCAG Compliant Styling */}
      <style dangerouslySetInnerHTML={{
        __html: `
          /* Hide toast notifications */
          [data-radix-toast-viewport] {
            display: none !important;
          }
          
          /* Respect reduced motion preferences */
          @media (prefers-reduced-motion: reduce) {
            .motion-safe\\:fade-in {
              animation: none !important;
              transition: none !important;
            }
            
            .video-bg {
              animation-play-state: paused !important;
            }
            
            * {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
            }
          }
          
          /* Enhanced focus indicators for accessibility */
          button:focus-visible,
          a:focus-visible {
            outline: 3px solid #ffffff !important;
            outline-offset: 2px !important;
            box-shadow: 0 0 0 5px rgba(59, 130, 246, 0.5) !important;
          }
          
          /* Ensure text contrast over light background */
          .gradient-text {
            filter: contrast(1.1) !important;
          }
          
          /* Ensure clean full-screen layout for deployment */
          body {
            overflow-x: hidden !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          
          /* Video positioning optimized for deployment */
          .video-bg {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            object-fit: cover !important;
            object-position: center center !important;
            z-index: -1 !important;
          }
          
          /* Ensure minimum contrast ratios */
          .themed-btn {
            min-height: 44px !important;
            border: 2px solid rgba(255, 255, 255, 0.3) !important;
          }
          
          /* Skip link styling */
          .sr-only {
            position: absolute !important;
            width: 1px !important;
            height: 1px !important;
            padding: 0 !important;
            margin: -1px !important;
            overflow: hidden !important;
            clip: rect(0, 0, 0, 0) !important;
            white-space: nowrap !important;
            border: 0 !important;
          }
          
          .focus\\:not-sr-only:focus {
            position: static !important;
            width: auto !important;
            height: auto !important;
            padding: 0.5rem 1rem !important;
            margin: 0 !important;
            overflow: visible !important;
            clip: auto !important;
            white-space: normal !important;
          }
          
          /* Responsive text sizing */
          @media (max-width: 768px) {
            .font-display.text-hero {
              font-size: 3rem !important;
              line-height: 1.1 !important;
            }
          }
          
          @media (max-width: 480px) {
            .font-display.text-hero {
              font-size: 2.5rem !important;
            }
            
            .flex.flex-col.sm\\:flex-row {
              flex-direction: column !important;
              gap: 1rem !important;
            }
          }
          
          /* Text spacing support for WCAG 1.4.12 */
          * {
            line-height: 1.5 !important;
          }
          
          h1 {
            line-height: 1.2 !important;
          }
        `
      }} />
    </div>
  );
}
