import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const roadmapData = [
  {
    title: "Module 1",
    description:
      "Transformation: From scattered, self-doubting → to confident, emotionally durable, and persuasive",
    date: "Ends on Day 25",
  },
  {
    title: "Module 2",
    description:
      "Transformation: From invisible → to respected, influential, and trusted inside the dealership",
    date: "Ends on Day 50",
  },
  {
    title: "Module 3",
    description:
      "Transformation: From winging it → to executing a dependable, deal-making process",
    date: "Ends on Day 70",
  },
  {
    title: "Module 4",
    description:
      "Transformation: From reactive to powerful — with consistent $10K–$15K+ income",
    date: "Ends on Day 90",
  },
];

const CourseRoadmap = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      <div className="w-full px-6 py-12 text-white bg-black">
        <h2
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-10"
          data-aos="fade-up"
        >
          Timeline
        </h2>

        <div className="flex justify-center">
          <div className="relative w-full max-w-4xl">
            {/* Timeline Line */}
            <div
              className="absolute left-5 top-0 w-1 h-full bg-[#a7a491]"
              data-aos="fade-down"
              data-aos-duration="1500"
            ></div>

            {roadmapData.map((item, index) => (
              <div
                key={index}
                className="relative flex items-start mb-12 lg:mb-20 pl-12"
                data-aos="fade-up"
                data-aos-delay={index * 200}
              >
                <div className="absolute left-3 w-5 h-5 bg-[#FFD700] rounded-full border-2 border-gray-800"></div>

                <div className="flex justify-between w-full">
                  <div className="max-w-lg">
                    <h3 className="text-base sm:text-lg lg:text-xl font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 mt-2 text-sm sm:text-base lg:text-md italic">
                      {item.description}
                    </p>
                  </div>
                  <span className="text-gray-500 text-xs sm:text-sm self-start min-w-[80px] lg:min-w-[100px] text-right">
                    {item.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Promo Section */}
      <div className="w-full px-6 py-16 bg-black text-white text-center">
        <h3 className="text-xl sm:text-2xl xl:text-3xl font-bold mb-4">
          Unlock the Full Course Experience
        </h3>
        <p className="sm:text-base xl:text-lg mb-6">
          Choose the learning plan that works best for you.
        </p>

        <div className="text-left max-w-xl mx-auto mb-8">
          <p className="text-lg sm:text-xl font-semibold mb-3 text-center">What You’ll Gain:</p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 text-sm sm:text-base lg:text-lg">
            <li>Learn how to land more high-value deals each month.</li>
            <li>Develop skills that open doors to long-term career growth.</li>
          </ul>
        </div>

        <p className="text-lg sm:text-xl font-semibold text-[#FFD700]">
          Ready to see results?
        </p>
      </div>
    </>
  );
};

export default CourseRoadmap;
