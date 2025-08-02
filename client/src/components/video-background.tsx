export default function VideoBackground() {
  return (
    <>
      <video 
        autoPlay 
        muted 
        loop 
        playsInline
        className="video-bg"
      >
        <source 
          src="https://res.cloudinary.com/do7xjiqlw/video/upload/v1716301323/Video_Generated_Link_Provided_wzxb4f.mp4" 
          type="video/mp4" 
        />
      </video>
      <div className="video-overlay"></div>
    </>
  );
}
