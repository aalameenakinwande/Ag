import React, { useEffect, useRef, useState } from "react";
import { FaTicketAlt } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

export default function EventsHero() {
  const videoRef = useRef(null);
  const [showReplayButton, setShowReplayButton] = useState(false);

  useEffect(() => {
  AOS.init({ duration: 1000, easing: "ease-in-out", once: true });

  if (videoRef.current) {
    const video = videoRef.current;

    // Try to unmute and autoplay — may be blocked by browser
    video.muted = false;

    // Attempt to play
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          // Autoplay started
        })
        .catch((error) => {
          // If autoplay fails, you may want to show a play button
          console.warn("Autoplay with sound blocked:", error);
          video.muted = true; // fallback to muted if blocked
          video.play();
        });
    }
  }
}, []);

  const handleReplay = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setShowReplayButton(false);
    }
  };

  return (
    <section className="bg-black text-white py-14 lg:py-28 px-4 md:px-10 relative">
      <div className="max-w-7xl mx-auto text-center space-y-6">
        <p
          className="text-sm xl:text-lg text-[#FFD700] font-semibold uppercase"
          data-aos="fade-up"
        >
          🚨 ATTENTION: New car sales reps, struggling car salespeople.
        </p>

        <h1
          className="text-3xl md:text-5xl lg:text-7xl font-bold leading-tight"
          data-aos="fade-up"
        >
          Discover a proven system for turning every test drive into a sale and
          closing <span className="text-green-600">15+ car deals monthly.</span>
        </h1>

        <p className="text-lg lg:text-xl text-gray-200" data-aos="fade-up">
          Take the first step towards becoming an elite performer and earning
          5-figure monthly commissions!
        </p>

        <p className="text-xl font-semibold text-white" data-aos="fade-up">
          Watch this video now to learn more!
        </p>

        {/* Auto-playing video */}
        <div className="w-full mt-6 flex justify-center" data-aos="fade-up">
          <div className="w-full max-w-5xl aspect-video relative rounded-lg overflow-hidden">
            <div className="w-full h-full relative">
           <video
  className="w-full h-full"
  autoPlay
  playsInline
  controls
  ref={videoRef}
  onEnded={() => setShowReplayButton(true)}
  src="https://res.cloudinary.com/deofmlywm/video/upload/v1750584343/VSL_Webinar_video_1_1_1_zqnvoi.mp4"
/>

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

        {/* CTA */}
        <div className="mt-6 mb-20" data-aos="fade-up">
          <p className="text-lg lg:text-2xl font-medium">
            Get in now for free, save a seat before entry closes!
          </p>

          <button
            className="bg-[#FFD700] hover:scale-105  duration-300 text-black font-bold lg:py-6 py-4 px-4 lg:px-8 rounded-md text-lg lg:text-2xl shadow-lg transition mt-6"
            onClick={() =>
              window.open(
                "https://us06web.zoom.us/meeting/register/d3TjzAhMTfSHNtIh_AJ5yg",
                "_blank"
              )
            }
            data-aos="zoom-in"
          >
            <FaTicketAlt className="inline-block mr-2 text-black" />
            Join the ‘From Test Drive to Sold’ Webinar Now!
          </button>
        </div>
      </div>
    </section>
  );
}
