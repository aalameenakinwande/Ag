import React, { useEffect, useRef, useState } from "react";

const CourseVideo = () => {
  const videoRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.5 }
    );

    const currentVideo = videoRef.current;
    if (currentVideo) observer.observe(currentVideo);

    return () => {
      if (currentVideo) observer.unobserve(currentVideo);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      if (isVisible) {
        video.play();
      } else {
        video.pause();
      }
    }
  }, [isVisible]);

  return (
    <div className="w-full flex justify-center py-12 bg-[#F9F9F9]">
      <div className="w-full max-w-4xl px-4">
        <video
          ref={videoRef}
          src="https://res.cloudinary.com/deofmlywm/video/upload/v1750407173/Training_module_video_shorts_1_sgqqnp.mp4"
          className="rounded-2xl w-full h-auto shadow-xl"
          muted
          controls
          playsInline
        />
      </div>
    </div>
  );
};

export default CourseVideo;
