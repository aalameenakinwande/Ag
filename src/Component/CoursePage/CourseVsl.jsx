import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const CourseVsl = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="max-w-7xl mx-auto text-center py-12 p-4 lg:py-20">
      <h2
        className="text-2xl lg:text-2xl xl:text-4xl font-bold text-center mb-4"
        data-aos="fade-up"
      >
   Watch the Intro Video Now      </h2>
      {/* <p
        className="text-center text-gray-400 mb-12 max-w-2xl mx-auto text-sm lg:text-md"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        Watch the Intro Video Now
      </p> */}

<div
  className="w-full h-[300px] md:h-[600px] 2xl:h-[700px] rounded-lg overflow-hidden mt-10 border-4 border-yellow-500"
  data-aos="fade-up"
  data-aos-delay="400"
>
  <iframe
    src="https://drive.google.com/file/d/1nr8S21DBkiIXfqYpVSvCSVreCN7Wp9tx/preview"
    width="100%"
    height="100%"
    allow="autoplay"
    title="Course Introduction Video"
    className="rounded-sm"
  ></iframe>
</div>

      {/* CTA Section */}
      <div className="mt-12" data-aos="fade-up" data-aos-delay="600">
  <p className="text-xl lg:text-2xl font-semibold mb-4">
    Don’t wait – your next sale starts here
  </p>
  <a
    href="https://calendly.com/aggoldsmith1/30min?month=2025-05"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button className="bg-[#FFD700] text-black font-semibold px-6 py-3 sm:px-8 sm:py-4 text-md xl:text-lg rounded-lg shadow-lg transition-transform transform hover:scale-105">
      Get Instant Access – Start Closing More Deals
    </button>
  </a>
</div>

    </div>
  );
};

export default CourseVsl;
