import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaTicketAlt } from 'react-icons/fa'; // Importing the ticket icon


import {
  History,
  BookOpenText,
  TrendingUp ,
  Mic
} from "lucide-react"; // Replace existing imports

const getItems = [
  {
    icon: <History className="text-[#FFD700] w-6 h-6" />,
    text: "Access to replay for 72 hours",
  },
  {
    icon: <BookOpenText className="text-[#FFD700] w-6 h-6" />,
    text: "Access to my car sales guide: The Elite Auto Sales Script Playbook",
  },
  {
    icon: <TrendingUp  className="text-[#FFD700] w-6 h-6" />,
    text: "Step-by-step guide for turning test drives to closed deals",
  },
  {
    icon: <Mic className="text-[#FFD700] w-6 h-6" />,
    text: "Opportunity for live Q&A with me",
  },
];


const EventGet = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="w-full bg-black py-16 px-4" data-aos="fade-up">
      <div className="max-w-7xl mx-auto flex flex-col items-center space-y-10 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-4xl font-bold text-white" data-aos="fade-down">
          What You Get
        </h2>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl text-left" data-aos="zoom-in-up">
          {getItems.map((item, index) => (
            <li key={index} className="flex items-start gap-4 text-base sm:text-lg text-white" data-aos="fade-up" data-aos-delay={index * 100}>
              {item.icon}
              <span>{item.text}</span>
            </li>
          ))}
        </ul>

        {/* <div
          className="max-w-3xl bg-[#FFF7E6] border-l-4 border-[#FFD700] p-6 rounded-md text-black text-base sm:text-lg font-medium italic shadow-sm"
          data-aos="fade-left"
        >
          Invitation to join the <strong>#YouREnough#</strong> Community of thousands of like-minded individuals living and building wealth on their own terms.
        </div> */}

        <div className="space-y-10" data-aos="zoom-in">
          <p className="text-white text-lg lg:text-2xl font-semibold">
 Don&apos;t let another test drive end in a missed opportunity          </p>
          <button
  className="bg-[#FFD700] hover:scale-105 duration-300 text-black font-bold lg:py-6 py-4 px-4 lg:px-20  rounded-md text-lg lg:text-2xl shadow-lg transition"
  onClick={() => window.open("https://us06web.zoom.us/meeting/register/d3TjzAhMTfSHNtIh_AJ5yg", "_blank")}
>
  <FaTicketAlt className="inline-block mr-2" /> {/* Adding ticket icon */}
Save My Spot 
</button>

        </div>
      </div>
    </section>
  );
};

export default EventGet;
