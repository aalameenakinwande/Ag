import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const CoursePrice = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section className="w-full bg-[#0F0E17] py-20 px-4 sm:px-6 lg:px-8">
      <div
        className="max-w-[1200px] mx-auto bg-[#1A1925] rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row"
        data-aos="fade-up"
      >
        {/* Left Content */}
        <div className="md:w-2/3 p-6 sm:p-10 md:p-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#FFD700] mb-4">
            Apply to See If You Qualify
          </h2>
          <h3 className="text-2xl font-semibold text-white mb-6">
            What’s the investment?
          </h3>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-4">
            <span className="font-semibold text-white">Elite Auto Sales Academy</span> is a high-performance coaching program
            built to help serious car salespeople close <span className="text-[#FFD700] font-semibold">15+ deals a month—FAST</span>.
          </p>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-4">
            Because we work closely with each student, we only accept those who are coachable and driven to grow.
          </p>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            If that’s you, book your free discovery call. If accepted, you’ll get all the details,
            including the tuition and flexible payment options.
          </p>
        </div>

        {/* Right CTA */}
        <div className="md:w-1/3 bg-[#FFD700] text-black flex items-center justify-center p-8 sm:p-10 md:p-12">
          <div className="text-center space-y-6" data-aos="fade-left">
            <h4 className="text-xl sm:text-2xl font-bold">
              Ready to Elevate Your Sales?
            </h4>
            <p className="text-md sm:text-lg">
              Book a free discovery call and see if you qualify.
            </p>
            <a
              href="https://calendly.com/aggoldsmith1/30min"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-black text-[#FFD700] font-semibold px-6 py-3 rounded-md hover:bg-[#1A1925] transition duration-300 mt-5">
                Book Your Call
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoursePrice;
