import React, { useState, useEffect, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const HomeHero = () => {
  const [showReplayButton, setShowReplayButton] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-in-out", once: true, disable: "mobile" });

    // Force play on load (even unmuted)
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.warn("Autoplay blocked by browser:", err);
      });
    }
  }, []);

  const handleReplay = () => {
    setShowReplayButton(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  };

  return (
    <section className="relative flex flex-col items-center justify-center w-full lg:min-h-screen bg-black bg-cover bg-center text-white">
      {/* Headline */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center animate-fadeIn mt-20">
        <h1 className="text-4xl md:text-6xl xl:text-7xl font-extrabold text-white max-w-6xl leading-tight">
          Your <span className="text-[#BD9A35]">15K Jumpstart Call</span> is Confirmed
        </h1>

        <div className="w-24 h-1 bg-[#BD9A35] mt-4 mb-6 rounded-full"></div>

        
        <p className="text-lg md:text-2xl text-gray-300 max-w-sm lg:max-w-3xl mb-3 lg:mb-10">
  Next Step:{" "}
  <a
    href="https://links.aggoldsmith.online/widget/form/NxwYmrjUxBzpCQu7K18q?notrack=true"
    target="_blank"
    rel="noopener noreferrer"
    className="underline text-[#BD9A35] hover:text-white transition"
  >
    Fill Out the Form
  </a>{" "}
  + View the Checklist Below
</p>


        <p className="text-lg md:text-2xl text-gray-300 max-w-sm lg:max-w-3xl">
This call could be the turning point in your career. Here’s how to make the most of it.        </p>
      </div>

      {/* Video */}
      <div className="w-full mt-12 flex justify-center mb-6 lg:mb-10" data-aos="fade-up">
        <div
          className="w-full max-w-sm md:max-w-3xl xl:max-w-5xl aspect-video relative rounded-2xl border-4 border-[#BD9A35] shadow-[0_0_30px_rgba(255,215,0,0.6)] overflow-hidden"
        >
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            onEnded={() => setShowReplayButton(true)}
            autoPlay
            playsInline
            controls
          >
            <source
              src="https://res.cloudinary.com/deofmlywm/video/upload/v1755113314/15k_registration_video_1_hduaaz.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>

          {showReplayButton && (
            <div
              className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center cursor-pointer"
              onClick={handleReplay}
            >
              <div className="bg-white bg-opacity-20 hover:bg-opacity-40 transition-all duration-300 p-4 rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-white"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 5V1L7 6l5 5V7c2.76 0 5 2.24 5 5s-2.24 5-5 5a5 5 0 01-4.9-4H6a6.992 6.992 0 006 6.93V23l5-5-5-5v4a4.978 4.978 0 004.9-5A5 5 0 0012 5z" />
                </svg>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
