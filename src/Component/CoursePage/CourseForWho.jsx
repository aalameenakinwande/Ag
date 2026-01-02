import { CheckCircle } from "lucide-react";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const CourseForWho = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const checklist = [
    "You’re new to car sales and feeling overwhelmed by pressure to perform",
    "You’ve been grinding but still falling short of your commission goals",
    "You’re tired of relying on luck, slow days, or random walk-ins",
    "You’ve faced rejection, burnout, or bad leads—and you’re done guessing",
    "You want a real career, not just a paycheck",
    "You know you’ve got potential—you just need a clear system that actually works",
  ];

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start" data-aos="fade-up">
        {/* Left side: Checklist */}
        <div>
          <h2 className="text-2xl lg:text-2xl xl:text-4xl font-extrabold text-[#FFD700] mb-8">This is for you if</h2>
          <ul className="space-y-5">
            {checklist.map((item, index) => (
              <li key={index} className="flex items-start" data-aos="fade-up" data-aos-delay={index * 100}>
                <CheckCircle className="text-[#FFD700] w-4 h-4 xl:w-6 xl:h-6 mr-3 mt-1" />
                <p className="text-md xl:text-lg text-gray-300">{item}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Right side: Message + CTA + Newsletter */}
        <div className="flex flex-col space-y-6">
          <p className="text-md xl:text-xl text-gray-300" data-aos="fade-up" data-aos-delay="600">
You’re not unmotivated. You’ve just never been trained the right way.          </p>
          <p className="text-md xl:text-xl font-semibold text-white" data-aos="fade-up" data-aos-delay="700">
Let’s close the gap between where you are and where you know you could be.          </p>
          <h3 className="text-lg xl:text-2xl font-bold text-[#FFD700]" data-aos="fade-up" data-aos-delay="800">
            Ready to start your transformation?
          </h3>
          <a 
  href="https://calendly.com/aggoldsmith1/30min?month=2025-05" 
  target="_blank" 
  rel="noopener noreferrer"
>
  <button
              className="bg-[#FFD700] w-full text-black font-semibold px-6 py-3 sm:px-8 sm:py-4 text-md xl:text-lg rounded-lg shadow-lg transition-transform transform hover:scale-105"
              data-aos="fade-up"
    data-aos-delay="900"
  >
    Unlock the Course Now
  </button>
</a>


          {/* Newsletter Opt-In */}
          <div className="mt-8 space-y-4" data-aos="fade-up" data-aos-delay="1000">
            <p className="text-white text-md xl:text-lg font-semibold">Get course updates & tips:</p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full sm:w-1/2 px-4 py-3 rounded-md bg-white text-black placeholder-gray-500"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full sm:w-1/2 px-4 py-3 rounded-md bg-white text-black placeholder-gray-500"
              />
              <button
                type="submit"
                className="bg-[#FFD700] text-black font-semibold px-6 py-3 sm:px-8 sm:py-4 text-md xl:text-lg rounded-lg shadow-lg transition-transform transform hover:scale-105"
                >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseForWho;
