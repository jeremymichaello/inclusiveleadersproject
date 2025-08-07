import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function TestVideoRotation() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loginCount, setLoginCount] = useState(0);

  useEffect(() => {
    const storedIndex = parseInt(localStorage.getItem('landingVideoIndex') || '0', 10);
    setCurrentIndex(storedIndex);

    const handleLoginEvent = () => {
      setLoginCount(prev => prev + 1);
      const newIndex = parseInt(localStorage.getItem('landingVideoIndex') || '0', 10);
      setCurrentIndex(newIndex);
    };

    window.addEventListener('userLogin', handleLoginEvent);
    
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'landingVideoIndex') {
        setCurrentIndex(parseInt(e.newValue || '0', 10));
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('userLogin', handleLoginEvent);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const simulateLogin = () => {
    const loginEvent = new CustomEvent('userLogin', { detail: { user: { id: 1 } } });
    window.dispatchEvent(loginEvent);
    localStorage.setItem('userLoginEvent', Date.now().toString());
  };

  return (
    <div className="fixed top-4 left-4 z-50 bg-black/80 text-white p-4 rounded-lg">
      <h3 className="text-sm font-bold mb-2">Video Rotation Test</h3>
      <p className="text-xs">Current Video: {currentIndex + 1} of 5</p>
      <p className="text-xs">Login Events: {loginCount}</p>
      <Button 
        onClick={simulateLogin}
        className="mt-2 text-xs"
        size="sm"
      >
        Simulate Login
      </Button>
    </div>
  );
}