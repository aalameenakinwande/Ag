import React, { useEffect } from "react";
import AOS from "aos";
import { FaTicketAlt } from "react-icons/fa"; // Importing the check circle icon

import "aos/dist/aos.css";

const EventCtaThree = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration
      easing: "ease-in-out", // Animation easing
      once: true, // Only trigger animation once
    });
  }, []);

  return (
    <section className="w-full bg-black py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-6">
        <div
          className="space-y-4 max-w-3xl"
          data-aos="fade-up" // AOS fade-up effect
        >
          <p className="text-white text-md lg:text-lg">
            You don’t need a business degree.
          </p>
          <p className="text-white text-md lg:text-lg">
            You don’t need years of experience.
          </p>
          <p className="text-white text-md lg:text-lg">
            You just need a proven blueprint and someone who's walked the path.{" "}
          </p>
          <p className="text-white text-md lg:text-lg">
            If you're tired of test drives that lead nowhere, this free
            training will change the game.
          </p>
        </div>

        <h2
          className="text-[#FFD700] text-xl lg:text-2xl font-extrabold max-w-2xl leading-snug mt-10"
          data-aos="fade-up" // AOS fade-up effect for the heading
        >
          Let&apos;s change your car sales story.
        </h2>

        <button
          className="bg-[#FFD700] hover:scale-105 duration-300 text-black font-bold lg:py-6 py-4 px-4 lg:px-20 rounded-md text-lg lg:text-2xl shadow-lg transition"
          data-aos="zoom-in" // AOS zoom-in effect for the button
          onClick={() =>
            window.open(
              "https://us06web.zoom.us/meeting/register/d3TjzAhMTfSHNtIh_AJ5yg",
              "_blank"
            )
          }
        >
          <FaTicketAlt className="inline-block mr-2" />{" "}
          {/* Adding ticket icon */}
          I&apos;m Ready
        </button>
      </div>
    </section>
  );
};

export default EventCtaThree;
