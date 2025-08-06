import { useState, useEffect } from "react";
import VideoOptimized from "@/components/video-optimized";
import videoSrc1 from "@assets/Video_Generated_Link_Provided_wzxb4f_1754405250778.mp4";
import videoSrc2 from "@assets/Forest_Video_Ready_Now__1754472650379.mp4";
import videoSrc3 from "@assets/Make_the_star_shine_and_glow_1754472650380.mp4";
import videoSrc4 from "@assets/Autumn_Castle_and_River_Spin_1754511647864.mp4";

// Video rotation system
const VIDEO_SOURCES = [videoSrc1, videoSrc2, videoSrc3, videoSrc4];

export default function VideoBackground({ brightOverlay = false }: { brightOverlay?: boolean }) {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [currentVideoSrc, setCurrentVideoSrc] = useState(VIDEO_SOURCES[0]);

  useEffect(() => {
    // Get the stored video index or default to 0
    const storedIndex = parseInt(localStorage.getItem('landingVideoIndex') || '0', 10);
    const validIndex = storedIndex < VIDEO_SOURCES.length ? storedIndex : 0;
    
    setCurrentVideoIndex(validIndex);
    setCurrentVideoSrc(VIDEO_SOURCES[validIndex]);
    
    // Listen for login events to rotate videos
    const handleLoginEvent = () => {
      // Get current index from state to ensure we have the latest value
      setCurrentVideoIndex(prevIndex => {
        const nextIndex = (prevIndex + 1) % VIDEO_SOURCES.length;
        setCurrentVideoSrc(VIDEO_SOURCES[nextIndex]);
        localStorage.setItem('landingVideoIndex', nextIndex.toString());
        console.log(`Video rotated from ${prevIndex} to ${nextIndex}`);
        return nextIndex;
      });
    };

    // Listen for custom login event
    window.addEventListener('userLogin', handleLoginEvent);
    
    // Also listen for storage changes in case login happens in another tab
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'userLoginEvent') {
        handleLoginEvent();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('userLogin', handleLoginEvent);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Stretch the last two videos (index 2 and 3) to fit the screen
  const shouldStretch = currentVideoIndex >= 2;

  return (
    <VideoOptimized
      key={currentVideoIndex} // Force re-render when video changes
      src={currentVideoSrc}
      className="video-bg"
      autoPlay={true}
      muted={true}
      loop={true}
      playsInline={true}
      preload="metadata"
      brightOverlay={brightOverlay}
      stretchToFit={shouldStretch}
      onError={() => console.log(`Background video ${currentVideoIndex + 1} failed to load`)}
    />
  );
}
