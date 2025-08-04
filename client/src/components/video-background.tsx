import VideoOptimized from "@/components/video-optimized";

export default function VideoBackground({ brightOverlay = false }: { brightOverlay?: boolean }) {
  return (
    <VideoOptimized
      src="https://res.cloudinary.com/do7xjiqlw/video/upload/f_auto,q_auto:low,w_1920/v1716301323/Video_Generated_Link_Provided_wzxb4f.mp4"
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
