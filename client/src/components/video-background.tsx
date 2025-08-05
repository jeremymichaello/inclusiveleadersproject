import VideoOptimized from "@/components/video-optimized";
import videoSrc from "@assets/Video_Generated_Link_Provided_wzxb4f_1754405250778.mp4";

export default function VideoBackground({ brightOverlay = false }: { brightOverlay?: boolean }) {
  return (
    <VideoOptimized
      src={videoSrc}
      className="video-bg"
      autoPlay={true}
      muted={true}
      loop={true}
      playsInline={true}
      preload="metadata"
      brightOverlay={brightOverlay}
      onError={() => console.log('Background video failed to load')}
    />
  );
}
