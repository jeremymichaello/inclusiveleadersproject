import VideoBackground from "@/components/video-background";
import TestVideoRotation from "@/components/test-video-rotation";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import enterStarImage from "@assets/16b98688-f8e8-450c-932d-220d1dcfb058_1754406272490.png";


export default function Landing() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="relative min-h-screen">
      {/* Video Background */}
      <VideoBackground />
      
      {/* Test Video Rotation - Remove this in production */}
      {process.env.NODE_ENV === 'development' && <TestVideoRotation />}
      
      {/* Authentication Status Display */}
      <div className="fixed top-4 right-4 z-30">
        {isAuthenticated ? (
          <div className="flex items-center gap-4">
            <span className="text-white bg-black/50 px-4 py-2 rounded-lg backdrop-blur-sm">
              Welcome, {(user as any)?.username || 'User'}
            </span>
            <Link href="/dashboard">
              <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-2 rounded-lg transition-colors">
                Dashboard
              </button>
            </Link>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link href="/auth">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
                Login
              </button>
            </Link>
            <Link href="/auth">
              <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors">
                Sign Up
              </button>
            </Link>
          </div>
        )}
      </div>
      
      {/* ENTER Button - Moved down and left, doubled size */}
      <div className="fixed top-16 right-16 z-30">
        <Link href={isAuthenticated ? "/dashboard" : "/north"}>
          <button
            type="button"
            className="transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-transparent rounded-lg hover:scale-105 hover:shadow-lg"
            aria-label={isAuthenticated ? "Enter Dashboard" : "Explore Units"}
          >
            <img 
              src={enterStarImage} 
              alt="ENTER" 
              className="object-contain"
              style={{
                width: '270.56px',
                height: '270.56px',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8)) brightness(1.05)',
                backgroundColor: 'transparent'
              }}
            />
          </button>
        </Link>
      </div>
      
      {/* Main Content - Minimal content for screen readers */}
      <main 
        id="main-content"
        className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10"
        role="main"
      >
        <div className="text-center motion-safe:fade-in">
          {/* Hidden heading for screen readers */}
          <h1 className="sr-only">Inclusive Leaders Project</h1>
          
          {/* Descriptive text for screen readers */}
          <p className="sr-only">
            Welcome to The Inclusive Leader's Project. A comprehensive platform for developing inclusive leadership skills through interactive modules and team collaboration.
          </p>
        </div>
      </main>
      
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
