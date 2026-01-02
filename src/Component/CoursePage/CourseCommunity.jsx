import React from "react";

const CourseCommunity = () => {
  return (
    <section className="bg-black text-white py-16 px-6">
      <div className="max-w-[1440px] mx-auto text-center space-y-6">
        <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold leading-snug">
          Every athlete needs a locker room.
        </h2>
        <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          The Skool community is where you train, share wins, and get coached
          weekly. Step inside and see how rookies turn into pros.
        </p>
        <button className="bg-[#BD9A35] hover:bg-[#e1be57] transition duration-300 px-8 py-3 rounded-lg font-semibold shadow-md">
          Get a Locker Room Preview
        </button>
      </div>
    </section>
  );
};

export default CourseCommunity;
