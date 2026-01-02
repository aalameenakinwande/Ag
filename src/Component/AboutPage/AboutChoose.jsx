import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { TrendingUp, Users, ListChecks, Gauge } from "lucide-react";

const AboutChoose = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section
      className="w-full bg-black text-white py-12 lg:py-20 px-4 text-center"
      data-aos="fade-up"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-16">Why Choose AG?</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Proven Success */}
          <div
            className="p-6 border rounded-lg shadow-md transition-transform transform hover:scale-105 hover:bg-gray-800"
            data-aos="fade-up"
          >
            <TrendingUp className="mb-4 w-10 h-10 text-white mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Proven Success</h3>
            <p className="text-sm md:text-md">
              He has real experience in sales, from struggling at the start to becoming a top performer. He knows what works.
            </p>
          </div>
          {/* Strong Mentorship */}
          <div
            className="p-6 bg-gray-900 rounded-lg shadow-md transition-transform transform hover:scale-105 hover:bg-gray-800"
            data-aos="fade-up"
          >
            <Users className="mb-4 w-10 h-10 text-white mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Strong Mentorship</h3>
            <p className="text-sm md:text-md">
              To Ignite the Pride, Purpose, and Respect to the Sales and Sales Leadership Profession.
            </p>
          </div>
          {/* Clear & Practical Strategies */}
          <div
            className="p-6 border rounded-lg shadow-md transition-transform transform hover:scale-105 hover:bg-gray-800"
            data-aos="fade-up"
          >
            <ListChecks className="mb-4 w-10 h-10 text-white mx-auto" />
            <h3 className="text-xl font-semibold mb-4">Clear & Practical Strategies</h3>
            <p className="text-sm md:text-md">
              He teaches simple, step-by-step methods that anyone can follow to increase sales and confidence.
            </p>
          </div>
          {/* Consistency & Motivation */}
          <div
            className="p-6 bg-gray-900 rounded-lg shadow-md transition-transform transform hover:scale-105 hover:bg-gray-800"
            data-aos="fade-up"
          >
            <Gauge className="mb-4 w-10 h-10 text-white mx-auto" />
            <h3 className="text-xl font-semibold mb-4">Consistency & Motivation</h3>
            <p className="text-sm md:text-md">
              He helps salespeople stay focused, build good habits, and win, even in tough times.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutChoose;
