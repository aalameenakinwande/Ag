import React from "react";

const CourseLocker = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto text-center px-3 lg:px-6">
        
        {/* Headline */}
 <h1
          className="text-2xl md:text-5xl font-bold leading-tight mb-5"
          data-aos="fade-up"
        >
          {" "}          Every athlete needs a <span className="text-[#BD9A35]">locker room</span>.
        </h1>

        {/* Copy */}
        <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-10">
          The <span className="text-[#BD9A35] font-semibold">Skool community</span> is where you train, 
          share wins, and get coached weekly. Step inside and see how rookies turn into pros.
        </p>

        {/* CTA Button */}

          <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.skool.com/eliteautosalesacademy"
          className="bg-[#BD9A35] text-black font-bold px-10 lg:px-16 xl:py-6 py-4 text-lg md:text-xl xl:text-2xl rounded-lg shadow-lg transition-transform transform hover:scale-105 whitespace-nowrap"
        >
Join the locker room        </a>
       
      </div>
    </section>
  );
};

export default CourseLocker;
