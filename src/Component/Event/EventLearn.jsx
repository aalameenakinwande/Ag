import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaTicketAlt } from "react-icons/fa";

const EventLearn = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="bg-black py-16 px-4 md:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <p className="text-[#FFD700] text-base md:text-lg font-semibold uppercase tracking-wide mb-3">
            1 hour LIVE Zoom Webinar | Tuesday, July 8
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-white leading-snug">
            Schedule for the “From Test Drive to Sold” Webinar, What You'll Learn:
          </h2>
        </div>

        {/* Learning Points */}
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 relative">
          {[
            {
              title: "A clear strategy to turn test drives into signed deals",
              description:
                "You’ll learn why most test drives don’t convert to sales and how to fix that.",
            },
            {
              title: "The ability to read real buyer signals",
              description:
                "Discover the 5 key cues most salespeople miss—and how to respond like a pro.",
            },
            {
              title: "A repeatable framework for closing consistently",
              description:
                " What to say after the test drive to turn every “maybe” into a “YES”",
            },
            {
              title: "Faster trust-building techniques",
              description:
                "Learn how to connect with today’s skeptical buyer without sounding pushy or rehearsed.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl border-l-[6px] border-[#FFD700] shadow-sm hover:shadow-md transition duration-300"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <h3 className="text-[#181349] font-semibold text-lg lg:text-xl mb-2">
                {item.title}
              </h3>
              <p className="text-sm lg:text-base text-gray-700 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}

          {/* Last item (Centered on desktop) */}
          {/* <div
            className="bg-white p-6 rounded-2xl border-l-[6px] border-[#FFD700] shadow-sm hover:shadow-md transition duration-300 md:col-span-2 md:w-1/2 md:mx-auto"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            <h3 className="text-[#181349] font-semibold text-lg lg:text-xl mb-2">Personal Story</h3>
            <p className="text-sm lg:text-base text-gray-700 leading-relaxed">
              Hear Gustav's journey from facing multiple layoffs and financial uncertainty to building successful businesses and achieving financial freedom.
            </p>
          </div> */}
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center" data-aos="zoom-in">
          <p className="text-white text-lg lg:text-xl font-medium mb-4">
            Claim your free spot while it's still available.{" "}
          </p>

         
           <p className="text-white text-lg lg:text-xl mb-4">
            
            
            <span className="font-medium">
              Bonus:  
              </span>{" "}
 All attendees get access to an exclusive worksheet:{" "}
            <span className="font-bold text-[#FFD700] ">
              “The Elite Car Sales Script Playbook”
            </span><br />
             The exact script my students use to close 15+ car deals and
            5-figure commissions monthly.          </p>

      
          <button
            className="bg-[#FFD700] hover:scale-105  duration-300 text-black font-bold lg:py-6 py-4 px-4 lg:px-8 rounded-md text-lg lg:text-2xl shadow-lg transition"
            onClick={() =>
              window.open("https://us06web.zoom.us/meeting/register/d3TjzAhMTfSHNtIh_AJ5yg", "_blank")
            }
          >
            <FaTicketAlt className="inline-block mr-2 text-black" />
            Join the ‘From Test Drive to Sold’ Webinar Now!
          </button>
        </div>
      </div>
    </section>
  );
};

export default EventLearn;
