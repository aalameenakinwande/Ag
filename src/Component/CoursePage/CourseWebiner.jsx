import React, { useState } from "react";
import { CheckCircle } from "lucide-react";
import AgImages from "../../Images/CourseImages/New combo.svg";

const CourseWebiner = () => {



  return (
    <section className="bg-gradient-to-br from-white via-gray-50 to-yellow-50/30 py-10 md:py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* LEFT SIDE - Webinar Image */}
        <div className="rounded-3xl overflow-hidden flex justify-center">
          <img
            src={AgImages}
            alt="AG Coaching Webinar"
            className="w-full max-w-md lg:max-w-full h-auto rounded-3xl hover:scale-105 transition duration-500"
          />
        </div>

        {/* RIGHT SIDE - Content */}
        <div className="space-y-8">
          <h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
            data-aos="fade-up"
          >
            Weekly{" "}
            <span className="text-[#BD9A35]">Webinar Training</span> & Coaching
          </h1>

          <p
            className="text-base sm:text-lg md:text-xl text-gray-700 mt-6"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Not ready for the Challenge yet? Join{" "}
            <span className="text-[#BD9A35] font-semibold">AG</span> live every
            week. Learn the exact sales systems, scripts, and strategies that
            helped rookies grow from{" "}
            <span className="text-[#BD9A35] font-semibold">$3-4K months</span>{" "}
            to{" "}
            <span className="text-[#BD9A35] font-semibold">$15K+</span>.
          </p>

          {/* Signup Card */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200">
  <a
    href="https://go.aggoldsmith.online/webinar"
    target="_blank"
    rel="noopener noreferrer"
    className="w-full block text-center bg-[#BD9A35] text-black font-bold px-10 lg:px-16 xl:py-6 py-4 text-lg md:text-xl xl:text-2xl rounded-lg shadow-lg transition-transform transform hover:scale-105 whitespace-nowrap"
  >
    Save My Free Seat
  </a>
</div>


          {/* Checklist */}
          <ul className="space-y-2 text-base sm:text-lg md:text-xl">
            <li className="flex items-center">
              <CheckCircle className="text-[#BD9A35] mr-2" size={20} />
              Learn proven sales frameworks
            </li>
            <li className="flex items-center">
              <CheckCircle className="text-[#BD9A35] mr-2" size={20} />
              Weekly live coaching with AG
            </li>
            <li className="flex items-center">
              <CheckCircle className="text-[#BD9A35] mr-2" size={20} />
              Access to replays and notes
            </li>
          </ul>

          {/* Testimonial */}
          <div className="bg-yellow-50 border-l-4 border-[#BD9A35] pl-4 sm:pl-6 py-4 sm:py-5 rounded-xl shadow-sm">
            <p className="italic text-gray-700 text-sm sm:text-base md:text-lg">
              “I was overthinking everything and stuck at average. After this
              course, I smashed my first 15+ car month and haven’t looked back.
              AG’s system is straight to the point and WORKS”
            </p>
            <p className="mt-3 font-semibold text-gray-900 text-sm sm:text-base md:text-lg">
              — Luke G, Sales Executive
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseWebiner;
