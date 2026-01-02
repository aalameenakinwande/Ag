import React, { useState, useEffect, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const HomeHero = () => {
  const [showReplayButton, setShowReplayButton] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-in-out", once: true, disable: "mobile" });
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
      <div className="w-full max-w-5xl px-4 lg:text-center mt-32 lg:mt-36">
        <h1
          className="text-2xl md:text-5xl lg:text-6xl font-bold leading-tight mt-6 text-[#BD9A35]"
          data-aos="fade-up"
        >

          5 Cars. 3 Days. Zero Excuses.
          <br />
Learn AG’s system and see exactly how top reps flip their results fast.




        </h1>
        <p
          className="text-lg md:text-2xl max-w-4xl mx-auto text-gray-200 mt-4 lg:mt-10"
          data-aos="fade-up"
          data-aos-delay="200"
        >
         Learn AG’s proven system live and watch real salespeople transform in real time.
        </p>
      </div>

      {/* Video */}
      <div className="w-full mt-12 flex justify-center mb-6 lg:mb-10" data-aos="fade-up">
        <div className="w-full max-w-sm md:max-w-3xl xl:max-w-5xl aspect-video relative rounded-lg overflow-hidden">
          <div className="w-full h-full relative">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              onEnded={() => setShowReplayButton(true)}
              controls
              autoPlay
            >
              <source
                src="https://res.cloudinary.com/deofmlywm/video/upload/v1762176814/New_version_D9_1_1_qdydgf.mp4"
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
      </div>

      {/* CTA Button */}
      <a  target="_blank"
  rel="noopener noreferrer"
        href="https://links.aggoldsmith.online/widget/form/kDZiaM1nirJiz0rvU1zi?notrack=true"
        className="bg-[#BD9A35] text-black font-bold px-10 lg:px-16 xl:py-6 py-4 text-lg md:text-xl xl:text-2xl rounded-lg shadow-lg transition-transform transform hover:scale-105 whitespace-nowrap"
      >
        Apply to See If You Qualify
      </a>

      <p className="mt-3 text-red-600 font-bold text-lg animate-blink">2/3 spots left this month</p>

      <style jsx>{`
        @keyframes blink {
          0%,
          50%,
          100% {
            opacity: 1;
          }
          25%,
          75% {
            opacity: 0;
          }
        }
        .animate-blink {
          animation: blink 3s infinite; /* slowed down */
        }
      `}</style>
    </section>
  );
};

export default HomeHero;
