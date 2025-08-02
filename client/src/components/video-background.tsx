export default function VideoBackground() {
  return (
    <>
      <video 
        autoPlay 
        muted 
        loop 
        playsInline
        preload="metadata"
        className="video-bg"
        style={{
          filter: 'brightness(0.7) contrast(1.1)',
          objectFit: 'cover'
        }}
      >
        <source 
          src="https://res.cloudinary.com/do7xjiqlw/video/upload/f_auto,q_auto:low,w_1920/v1716301323/Video_Generated_Link_Provided_wzxb4f.mp4" 
          type="video/mp4" 
        />
      </video>
      <div className="video-overlay"></div>
    </>
  );
}
