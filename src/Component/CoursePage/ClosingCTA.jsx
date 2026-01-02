import React from "react";

const ClosingCTA = () => {
  return (
    <section className="bg-[#F9F8FC] text-[#181349] py-10 md:py-24 px-8 text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl lg:text-2xl xl:text-4xl font-extrabold text-[#181349] mb-4">
          You don’t need years of experience.
        </h2>
        <p className="text-md xl:text-lg text-gray-600 mb-4">
          You don’t need to be a natural-born “closer.”
        </p>
        <p className="text-md xl:text-lg text-gray-600 mb-8">
          You just need a system that actually works — taught by someone who’s lived it.
        </p>
        <p className="text-lg xl:text-xl font-semibold text-[#181349] mb-8">
        Let’s rewrite your sales story.
        </p>
        <a 
  href="https://calendly.com/aggoldsmith1/30min?month=2025-05" 
  target="_blank" 
  rel="noopener noreferrer"
>
  <button 
    className="bg-[#FFD700] text-black font-semibold px-6 py-3 sm:px-8 sm:py-4 text-md xl:text-lg rounded-lg shadow-lg transition-transform transform hover:scale-105"
  > 
    I'm Ready to Close More Deals – Enroll Now 
  </button>
</a>

      </div>
    </section>
  );
};

export default ClosingCTA;
