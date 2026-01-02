import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const CourseLearn = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const learnItems = [
    {
      title: "Build your confidence fast",
      description: "Think and operate like a high-earner from Day 1",
    },
    {
      title: "Master the entire sales process",
      description: `Know exactly what to say when they say "Let me think about it" or "Too expensive"`,
    },
    {
      title: "How to dominate at your dealership",
      description: "Wake up with structure and close like clockwork",
    },
     {
      title: "Handle objections like a pro",
      description: "Wake up with structure and close like clockwork",
    },
    {
      title: "And get you closing 15+ deals a month—consistently",
      description: "Get respected fast, regardless of your background",
    },
    // {
    //   title: "Relationship Selling",
    //   description: "Become a trusted advisor who gets repeat business",
    // },
    // {
    //   title: "Real Closing Scripts",
    //   description: "Proven frameworks that work right now on any floor",
    // },
  ];

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center" data-aos="fade-up">
        {/* Left Section: Heading + CTA */}
        <div>
          <h2 className="text-2xl lg:text-2xl xl:text-4xl  font-extrabold text-[#FFD700] mb-6">
            What You’ll Learn
          </h2>
          <p className="text-gray-400 text-md xl:text-lg mb-10">
            Inside the Elite Auto Sales Academy, you'll master everything you need to dominate in sales from day one.
          </p>
          <p className="text-md xl:text-lg text-gray-300 mb-5">
             Get in today before enrollment fills up.
          </p>
          <a 
  href="https://calendly.com/aggoldsmith1/30min?month=2025-05" 
  target="_blank" 
  rel="noopener noreferrer"
>
  <button
    className="bg-[#FFD700] text-black font-semibold px-6 py-3 sm:px-8 sm:py-4 text-md xl:text-lg rounded-lg shadow-lg transition-transform transform hover:scale-105 whitespace-nowrap"
  >
    Join the Close More Deals Course Today
  </button>
</a>

        </div>

        {/* Right Section: List */}
        <ul className="space-y-8">
          {learnItems.map((item, index) => (
            <li key={index} className="flex items-start" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="w-1 h-10 mt-1 mr-5 bg-[#FFD700] rounded" />
              <div>
                <h3 className="text-md xl:text-xl font-bold text-white mb-1">{item.title}</h3>
                {/* <p className="text-gray-400">{item.description}</p> */}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default CourseLearn;
