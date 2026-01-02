import React, { useEffect } from "react";
import { CheckCircle } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const CourseDetails = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="bg-black text-white py-5 lg:py-20 px-4">
      <div className="max-w-6xl mx-auto text-center" data-aos="fade-up">
        <h1
          className="text-3xl md:text-5xl lg:text-5xl font-bold leading-tight mt-6 text-[#BD9A35]"
          data-aos="fade-up"
        >
          {" "}
          Elite Auto Sales Academy
        </h1>
        <p
          className="text-lg md:text-xl mx-auto text-gray-200 mt-5"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          A 60 day game plan Built for One Thing:{" "}
          <span className="text-[#BD9A35]"> Results</span>
        </p>

        <p
          className="text-lg md:text-xl max-w-4xl mx-auto text-gray-200 mt-5 mb-10"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Inside this academy, you’ll master the exact mindset, process, and
          closing strategies top-performing reps use to dominate their
          dealerships—and stay at the top.{" "}
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-2">
        {/* How It Works */}
        <div
          className="bg-white/5 rounded-2xl p-8 border border-white/10"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h3 className="text-2xl font-bold text-[#BD9A35] mb-4">
            How It Works
          </h3>
          
          <ul className="space-y-4 text-gray-300 text-lg md:text-xl">
            <li className="flex gap-2 items-start">
              <CheckCircle className="text-[#BD9A35] mt-1" size={20} />
              Jumpstart Call – Confirm fit and map your 60-day game plan
            </li>
            <li className="flex gap-2 items-start">
              <CheckCircle className="text-[#BD9A35] mt-1" size={20} />
              1-Year Access – Complete course library + Certificate of
              Completion
            </li>
            <li className="flex gap-2 items-start">
              <CheckCircle className="text-[#BD9A35] mt-1" size={20} />
              Elite Community – Join AG’s private circle of closers for ongoing
              tactics, accountability, and wins{" "}
            </li>
          </ul>
          <p className="text-gray-300 leading-relaxed mt-5 text-lg md:text-xl">
            These are the same frameworks I’ve used to turn rookies into
            6-figure closers at dealerships across the country.{" "}
          </p>
        </div>

        <div
          className="bg-white/5 rounded-2xl p-8 border border-white/10"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <h3 className="text-2xl font-bold text-[#BD9A35] mb-4">
            What You’ll Learn
          </h3>
          <ul className="space-y-4 text-gray-300 text-lg md:text-xl">
            <li className="flex gap-3 items-start">
              <CheckCircle className="text-[#BD9A35] mt-1 shrink-0" size={20} />
              <span>
                Build confidence fast and master the full sales process
              </span>
            </li>
            <li className="flex gap-3 items-start">
              <CheckCircle className="text-[#BD9A35] mt-1 shrink-0" size={20} />
              <span>
                Carry yourself with closer presence and control inside the
                dealership
              </span>
            </li>
            <li className="flex gap-3 items-start">
              <CheckCircle className="text-[#BD9A35] mt-1 shrink-0" size={20} />
              <span>
                Execute the 5 Emotional Checkpoints of the Sale — from greeting
                to TO
              </span>
            </li>
            <li className="flex gap-3 items-start">
              <CheckCircle className="text-[#BD9A35] mt-1 shrink-0" size={20} />
              <span>
                {" "}
                Handle objections like a pro and close with total confidence
              </span>
            </li>

            <li className="flex gap-3 items-start">
              <CheckCircle className="text-[#BD9A35] mt-1 shrink-0" size={20} />
              <span>
                {" "}
                Consistently hit 15+ deals per month and increase your
                commission checks by 30%+
              </span>
            </li>
          </ul>
          {/* <p className="text-gray-300 leading-relaxed">
This is not for everyone. It’s for new or underperforming car salespeople who are ready to put in the work, follow a proven blueprint, and start making serious money in the next 90 days.
         </p>
  <p className="text-gray-300 mt-6">
   If that’s you—schedule a call. We’ll walk through the game plan and make sure it’s the right fit.
  </p> */}
        </div>

        {/* Centered End Goal */}
        <div className="lg:col-span-2 flex justify-center">
          <div
            className="bg-white/5 rounded-2xl p-8 border border-white/10"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <h3 className="text-2xl font-bold text-[#BD9A35] mb-4">
              This Is for You If
            </h3>
            <ul className="space-y-4 text-gray-300 text-lg md:text-xl">
              <li className="flex gap-2 items-start">
                <CheckCircle className="text-[#BD9A35] mt-1" size={20} />
                You’re new and overwhelmed, or stuck spinning your wheels
              </li>
              <li className="flex gap-2 items-start">
                <CheckCircle className="text-[#BD9A35] mt-1" size={20} />
                You’re tired of relying on luck, slow days, or random walk-ins
              </li>
              <li className="flex gap-2 items-start">
                <CheckCircle className="text-[#BD9A35] mt-1" size={20} />
                You’ve faced rejection, burnout, or bad leads—and want real
                systems
              </li>
              <li className="flex gap-2 items-start">
                <CheckCircle className="text-[#BD9A35] mt-1" size={20} />
                You know you’re capable of more, but need structure and coaching
                to break through
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* CTA */}
   <div
  className="text-center mt-20 max-w-5xl mx-auto px-4"
  data-aos="fade-up"
  data-aos-delay="400"
>
  <p className="text-lg xl:text-xl max-w-3xl mx-auto font-semibold mb-10 text-white">
    You’re not unmotivated. You’ve just never been trained the right way.
    Let’s close the gap between where you are now—and where you know you
    could be.
  </p>
  <a
    target="_blank"
    rel="noopener noreferrer"
    href="https://links.aggoldsmith.online/widget/form/NxwYmrjUxBzpCQu7K18q?notrack=true"
    className="bg-[#BD9A35] text-black font-bold px-6 sm:px-10 lg:px-16 py-4 xl:py-6 text-base sm:text-lg md:text-xl xl:text-2xl rounded-lg shadow-lg transition-transform transform hover:scale-105 inline-block w-full sm:w-auto"
  >
    Join the Elite Auto Sales Academy Today
  </a>
</div>

    </section>
  );
};

export default CourseDetails;
