import React, { useEffect, useState } from "react";

const CourseChallenge = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const year = now.getFullYear();
      const month = now.getMonth();
      const resetDate = new Date(year, month + 1, 1, 0, 0, 0);

      const difference = resetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / (1000 * 60)) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#BD9A35] text-black py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        {/* Headline */}
 <h1
          className="text-2xl md:text-5xl font-bold leading-tight"
          data-aos="fade-up"
        >       Limited access. Maximum results.
        </h1>
         <h1
          className="text-2xl md:text-5xl font-bold leading-tight mb-10"
          data-aos="fade-up"
        >      
Only 3 sales pros get into the 3-Day 5-Car Challenge each month — apply before it fills.
        </h1>

        {/* Countdown Timer */}
        <div className="flex justify-center gap-6 mb-10">
          {["Days", "Hours", "Minutes", "Seconds"].map((label, i) => (
            <div
              key={label}
              className="flex flex-col items-center bg-white px-5 py-4 rounded-2xl shadow-lg w-20 md:w-24"
            >
              <span className="text-3xl font-extrabold text-[#181349]">
                {Object.values(timeLeft)[i].toString().padStart(2, "0")}
              </span>
              <span className="text-xs md:text-sm text-gray-600 uppercase tracking-wide">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
 <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://links.aggoldsmith.online/widget/form/kDZiaM1nirJiz0rvU1zi?notrack=true"
          className="bg-black hover:bg-gray-800 text-white font-bold px-10 lg:px-16 xl:py-6 py-4 text-lg md:text-xl xl:text-2xl rounded-lg shadow-lg transition-transform transform hover:scale-105 whitespace-nowrap"
        >          Apply Now to See If You Qualify
        </a>
      </div>
    </section>
  );
};

export default CourseChallenge;
