import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ExitPage() {
  const [, setLocation] = useLocation();
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    // Animate the appearance of the exit message
    const timer = setTimeout(() => {
      setShowMessage(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const handleReturnHome = () => {
    setLocation("/");
  };

  const handleSignInAgain = () => {
    setLocation("/auth");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gradient-to-br from-amber-200/20 to-orange-300/20 dark:from-amber-900/20 dark:to-orange-900/20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-gradient-to-tr from-red-200/20 to-pink-300/20 dark:from-red-900/20 dark:to-pink-900/20 animate-pulse delay-1000"></div>
        
        {/* Victorian ornamental elements */}
        <div className="absolute top-20 left-20 w-32 h-32 opacity-10 dark:opacity-5">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path d="M50 10 L60 30 L80 30 L65 45 L70 65 L50 55 L30 65 L35 45 L20 30 L40 30 Z" 
                  fill="currentColor" className="text-amber-600 dark:text-amber-400"/>
          </svg>
        </div>
        <div className="absolute bottom-20 right-20 w-24 h-24 opacity-10 dark:opacity-5">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" 
                    className="text-orange-600 dark:text-orange-400"/>
            <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="1.5" 
                    className="text-orange-600 dark:text-orange-400"/>
            <circle cx="50" cy="50" r="10" fill="currentColor" 
                    className="text-orange-600 dark:text-orange-400"/>
          </svg>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto">
        <Card className={`
          backdrop-blur-sm bg-white/80 dark:bg-gray-900/80 
          border-2 border-amber-200 dark:border-amber-800
          shadow-2xl transition-all duration-1000 transform
          ${showMessage ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}
        `}>
          <CardContent className="p-12 text-center">
            {/* Compass Rose Icon */}
            <div className="mb-8 flex justify-center">
              <div className="w-32 h-32 relative">
                <svg viewBox="0 0 200 200" className="w-full h-full animate-spin-slow">
                  {/* Outer compass ring */}
                  <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="2" 
                          className="text-amber-600 dark:text-amber-400"/>
                  
                  {/* Inner compass points */}
                  <g className="text-amber-700 dark:text-amber-300">
                    {/* North */}
                    <path d="M100 20 L110 80 L100 75 L90 80 Z" fill="currentColor"/>
                    <text x="100" y="15" textAnchor="middle" className="text-xs font-bold fill-current">N</text>
                    
                    {/* South */}
                    <path d="M100 180 L90 120 L100 125 L110 120 Z" fill="currentColor"/>
                    <text x="100" y="195" textAnchor="middle" className="text-xs font-bold fill-current">S</text>
                    
                    {/* East */}
                    <path d="M180 100 L120 90 L125 100 L120 110 Z" fill="currentColor"/>
                    <text x="192" y="105" textAnchor="middle" className="text-xs font-bold fill-current">E</text>
                    
                    {/* West */}
                    <path d="M20 100 L80 110 L75 100 L80 90 Z" fill="currentColor"/>
                    <text x="8" y="105" textAnchor="middle" className="text-xs font-bold fill-current">W</text>
                  </g>
                  
                  {/* Center dot */}
                  <circle cx="100" cy="100" r="8" fill="currentColor" 
                          className="text-amber-600 dark:text-amber-400"/>
                </svg>
              </div>
            </div>

            {/* Exit Message */}
            <div className={`
              transition-all duration-1000 delay-500 transform
              ${showMessage ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}
            `}>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 bg-clip-text text-transparent">
                Until We Meet Again
              </h1>
              
              <div className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                Your leadership journey continues beyond these walls.
              </div>
              
              <div className="text-base text-gray-600 dark:text-gray-400 mb-8 italic">
                "The best leaders are those who can see the path forward, even when the compass spins."
              </div>

              {/* Decorative flourish */}
              <div className="flex justify-center mb-8">
                <svg width="120" height="20" className="text-amber-600 dark:text-amber-400">
                  <path d="M0 10 Q30 0 60 10 Q90 20 120 10" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <circle cx="60" cy="10" r="3" fill="currentColor"/>
                </svg>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  onClick={handleReturnHome}
                  className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-medium rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Return to Homepage
                </Button>
                
                <Button
                  onClick={handleSignInAgain}
                  variant="outline"
                  className="px-8 py-3 border-2 border-amber-500 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 font-medium rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  Sign In Again
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer message */}
        <div className={`
          text-center mt-8 transition-all duration-1000 delay-1000 transform
          ${showMessage ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}
        `}>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Thank you for being part of the Inclusive Leaders Project
          </p>
        </div>
      </div>


    </div>
  );
}