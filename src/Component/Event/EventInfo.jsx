import React, { useEffect } from "react";
import { CheckCircle } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaUnlockAlt } from 'react-icons/fa'; // Importing the unlock icon


const points = [
  "You’re new to sales and overwhelmed by the pressure",
  "You’re tired of going on test drives that don’t result in sales",
  "You’ve been working hard but still not meeting commission goals",
  "You’ve faced rejection and burnout and want a better sales system",
  "You hate relying on luck and walk-ins", "You want a career, not just a job",
  "You know you’re capable, you just need a real roadmap",
];

const EventInfo = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="w-full bg-[#F9F8FC] py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Column - Reasons */}
        <div className="space-y-6" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-black text-center lg:text-left">
             This Is For You If:
          </h2>
          <ul className="space-y-4">
            {points.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-base sm:text-lg text-gray-800"
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                <CheckCircle className="text-[#FFD700] mt-1 w-5 h-5 flex-shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column - Emotional Hook + CTA */}
        <div
          className="bg-white rounded-2xl shadow-md p-6 sm:p-8 space-y-6 border border-[#E5E4F0]"
          data-aos="fade-left"
        >
          <div className="text-base sm:text-xl text-black font-medium space-y-2">
            <p>You’re not lazy.</p>
            <p>You’re not unmotivated.</p>
            <p>You’ve just been taught the wrong game.</p>
          </div>
          <p className="text-gray-700 text-sm sm:text-base">
       It’s time to break free from the sales slump and take the first step toward real success in car sales.
          </p>
          <div className="bg-[#FFF7E6] border-l-4 border-[#FFD700] p-4 text-black italic font-medium rounded text-sm sm:text-base">
If you’ve ever thought, 'I do everything right, so why aren’t they buying?'—this is for you.          </div>
          <button
  className="bg-[#FFD700] hover:scale-105 duration-300 text-black font-bold lg:py-6 py-4 px-4 lg:px-8 rounded-md text-lg lg:text-2xl shadow-lg transition w-full"
  onClick={() => window.open("https://us06web.zoom.us/meeting/register/d3TjzAhMTfSHNtIh_AJ5yg", "_blank")}
>
  <FaUnlockAlt className="inline-block mr-2" /> {/* Adding unlock icon */}
Unlock Your Free Access</button>

        </div>
      </div>
    </section>
  );
};

export default EventInfo;
