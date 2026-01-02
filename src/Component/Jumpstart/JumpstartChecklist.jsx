import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const JumpstartChecklist = () => {
  const checklist = [
    {
      text: (
        <>
      Fill out this short form now →{" "}
      <a
        href="https://links.aggoldsmith.online/widget/form/NxwYmrjUxBzpCQu7K18q?notrack=true"
        target="_blank"
        rel="noopener noreferrer"
        className="underline text-[#BD9A35] hover:text-gray-800 transition"
      >
        Click here to complete it
      </a>
      .
    </>
      ),
    },
    { text: "Be on time and in a quiet place (no lot, no test drives)." },
    { text: "Bring a pen and notebook." },
    { text: "Be ready to talk honestly about your goals and what’s not working." },
    {
      text: "This is NOT for the “just curious” crowd. If you’re not ready to move, reschedule.",
    },
  ];

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="bg-gray-100 py-10 lg:py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left content */}
        <div data-aos="fade-right">
   <h1
            className="text-2xl md:text-5xl font-bold leading-snug"
            data-aos="fade-up"
          >            Your Pre-Call Checklist
          </h1>
          <p className="text-lg lg:text-xl text-gray-600 mt-6 max-w-md">
            These steps make sure you get the absolute most value from your 15K Jumpstart Call — and show up ready to win.
          </p>
        </div>

        {/* Right checklist */}
        <div className="space-y-6" data-aos="fade-left">
          {checklist.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-5 p-5 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#BD9A35] text-white flex items-center justify-center font-bold text-lg lg:text-xl">
                {index + 1}
              </div>
              <p className="text-gray-700 text-lg xl:text-xl leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default JumpstartChecklist;
