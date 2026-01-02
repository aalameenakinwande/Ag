
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const JumpstartSuccess = () => {
  const testimonials = [
    {
      text: "I’ve been diving into Elite Auto Sales Academy with AG Goldsmith for the past couple of months, and the M3 framework truly stands out. It helped me refine my messaging, sharpen my closing skills, and build real momentum that translated into a $13,000 month in less than 60 days. The program isn’t just about theory—it provides structure, a clear plan, and guidance from someone who has actually been in the trenches. Thanks to this, I feel more in control, confident, and I’m showing up as a leader rather than just waiting for a sale. If you’re serious about advancing your career in car sales, this academy is exactly the push you need.",
      name: "Yuslic R.",
    },
    {
      text: "I’ve been working with AG Goldsmith for about three to four months, and my experience has been nothing short of transformative. AG, also known as Mr. Consistent, helped me identify exactly where I was losing sales and struggling with closing deals. His deep knowledge of the car business—gained from years of experience—truly sets him apart. Since working with him, I’ve gained the confidence and skills I was missing, which allowed me to develop my own unique approach to closing clients. As a result, my monthly income skyrocketed from $3,000–$4,000 to my very first $10,000 month. If you’re looking for someone who knows the industry inside and out and is genuinely committed to sharing invaluable knowledge, AG Goldsmith is the mentor you need.",
      name: "Marco D.",
    },
      {
      text: "AG Goldsmith isn’t just another sales coach, he’s the real deal. His training is clear, practical, and powerful. I’ve learned how to sell with confidence and integrity, and it’s changed everything for me.",
      name: "Marcus T.",
    },
    {
      text: "AG doesn’t just teach sales, he teaches a mindset. His coaching completely changed how I approach prospects, handle objections, and close deals. My numbers have never been better!",
      name: "David K",
    },
    {
      text: "Before working with AG, I was struggling to hit my targets. His guidance gave me the confidence, strategy, and consistency I needed to win. Now, I’m not just surviving in sales, I’m thriving",
      name: "Jessica M.",
    },
    {
      text: "AG’s coaching goes beyond sales, it’s about becoming the best version of yourself. He helped me not just improve my numbers, but also find purpose in my work. Grateful for his mentorship!",
      name: "Sandra L.",
    },
    {
      text: "I was overthinking everything and stuck at average. After this course, I smashed my first 15+ car month and haven’t looked back. AG’s system is straight to the point and WORKS",
      name: "Luke G.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Right side - Testimonials only */}
        <div className="space-y-10 flex-1">
          <h1
            className="text-2xl md:text-5xl font-bold leading-snug"
            data-aos="fade-up"
          >

            Student
            <span className="text-[#BD9A35]"> Success Stories</span> &{" "}



          </h1>

          <div className="relative min-h-[160px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-r from-[#BD9A35]/20 to-transparent p-8 rounded-2xl border border-[#BD9A35]/40 shadow-xl"
              >
                <p className="text-lg md:text-xl italic leading-relaxed mb-4">
                  “{testimonials[currentIndex].text}”
                </p>
                <p className="font-semibold text-[#BD9A35] text-lg">
                  — {testimonials[currentIndex].name}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Indicator dots */}
            <div className="flex gap-3 mt-6">
              {testimonials.map((_, idx) => (
                <motion.span
                  key={idx}
                  animate={{
                    width: idx === currentIndex ? 24 : 10,
                    backgroundColor:
                      idx === currentIndex ? "#BD9A35" : "#4B5563",
                  }}
                  className="h-2 rounded-full transition-all"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JumpstartSuccess;
