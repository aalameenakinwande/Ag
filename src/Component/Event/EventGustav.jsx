import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import  AgImage from '../../Images/AboutImages/About.jpg'


const EventGustav = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div
      className="bg-white py-10 lg:py-20 px-4 flex flex-col lg:flex-row items-center justify-between gap-10 max-w-7xl mx-auto"
      data-aos="fade-up"
    >
      {/* Left Content */}
      <div className="max-w-xl space-y-6" data-aos="fade-right">
        <p className="text-md lg:text-lg tracking-wider text-gray-500 uppercase">
          Meet the speaker
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-600">AG Goldsmith
</h2>

        {/* Points */}
        {[
          {
            text: (
              <>
                <span className="font-semibold">
Founder of the Elite Auto Sales Academy
                </span>{" "}
              </>
            ),
          },
          {
            text: (
              <>
          Has over 20 years of experience in the car sales business and has successfully closed even the toughest buyers
              </>
            ),
          },
          {
            text: (
              <>
               Have trained hundreds of car salespeople across dealerships in Charleston, helping them go from uncertain to consistent performers.
              </>
            ),
          },
          {
            text: (
              <>
        Founded the Elite Auto Sales Academy - a hands-on, no-fluff training course designed to help new and struggling car salespeople become elite performers and consistently close 15+ car deals monthly.
              </>
            ),
          },
             {
            text: (
              <>
Has authored several car sales guides, including the Elite Car Sales Script Playbook and AG’s 7-Day Jump Start Plan for New Car Salespeople, that have helped fast-track success for many car salespeople.               </>
            ),
          },
        ].map((point, index) => (
          <div
            key={index}
            className="flex items-start gap-3"
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <span className="text-yellow-500 text-md lg:text-xl">➤</span>
            <p className="text-gray-700 text-sm lg:text-lg">{point.text}</p>
          </div>
        ))}
      </div>

      {/* Right Image and Nameplate */}
      <div className="text-center" data-aos="fade-left">
        <div className="relative w-[18rem] h-[18rem] lg:w-[28rem] lg:h-[28rem] mx-auto">
          <div className="w-full h-full rounded-full border-[10px] border-yellow-500 p-2 bg-white overflow-hidden">
            <img
              src={AgImage}
              alt="Ag Goldmsith"
              className="rounded-full w-full h-full object-cover object-top"
            />
          </div>

          <div className="absolute bottom-[-50px] left-1/2 transform -translate-x-1/2 bg-white shadow-md rounded-lg px-6 py-3 w-[155%] lg:w-[95%]">
            <p className="font-signature text-base font-semibold">AG Goldmsith</p>
            <p className="text-xs text-gray-600 leading-snug mt-1">
              FOUNDER AG GOLDSMITH <br />
              SPEAKER | INVESTOR | COACH
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventGustav;
