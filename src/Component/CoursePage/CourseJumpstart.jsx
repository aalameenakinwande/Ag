// import React from "react";
// import AGPhoto from "../../Images/AboutImages/DSC09861.jpg";

// const CourseJumpstart = () => {
//   const days = [
//     {
//       day: "Day 1",
//       title: "Mindset Reset",
//       desc: "Why most rookies stall at 4–6 cars and how to flip the switch.",
//     },
//     {
//       day: "Day 2",
//       title: "Control the Greeting",
//       desc: "Script and presence moves that make buyers lean in.",
//     },
//     {
//       day: "Day 3",
//       title: "Discovery Power Questions",
//       desc: "Stop sounding like a brochure and uncover buyer pain.",
//     },
//     {
//       day: "Day 4",
//       title: "Set Up the Close",
//       desc: "Intro to Pain–Vision–Fit for natural yeses.",
//     },
//     {
//       day: "Day 5",
//       title: "The Deal-Day Blueprint",
//       desc: "The E.A.R.N. Daily Rhythm for 10+ cars a month.",
//     },
//   ];

//   return (
//     <section
//       className="relative bg-[#181349] text-white py-10 lg:py-24 px-8"
//       style={{
//         backgroundImage: `url(${AGPhoto})`,
//         backgroundSize: "cover",
// backgroundPosition: "center 35%"
//       }}
//     >
//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/70"></div>

//       <div className="relative max-w-7xl mx-auto text-center">
//         {/* Heading */}
//   <h1
//           className="text-3xl md:text-5xl lg:text-5xl font-bold leading-tight"
//           data-aos="fade-up"
//         >          What You Get in the{" "}
//           <span className="text-[#BD9A35]">10-Car Jumpstart Challenge</span>
//         </h1>

//         {/* Copy */}
//   <p
//           className="text-lg md:text-xl mx-auto text-gray-200 mt-6 mb-6 max-w-4xl"
//           data-aos="fade-up"
//           data-aos-delay="200"
//         >          In 5 days, we’ll work together to build your foundation to hit your
//           first $10K month. Here’s what you’ll get if selected:
//         </p>

//         {/* Cards */}
//         <div className="grid gap-10">
//           {/* First row: 3 cards */}
//           <div className="grid md:grid-cols-3 gap-10">
//             {days.slice(0, 3).map((item, i) => (
//               <div
//                 key={i}
//                 className="bg-white/10 border border-white/20 rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:bg-[#BD9A35]/20 transition duration-300"
//               >
//                 <h3 className="text-xl lg:text-2xl font-bold text-[#BD9A35] mb-4">
//                   {item.day}: {item.title}
//                 </h3>
//                 <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
//                   {item.desc}
//                 </p>
//               </div>
//             ))}
//           </div>

//           {/* Second row: 2 cards centered */}
//           <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
//             {days.slice(3).map((item, i) => (
//               <div
//                 key={i}
//                 className="bg-white/10 border border-white/20 rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:bg-[#BD9A35]/20 transition duration-300"
//               >
//                 <h3 className="text-xl lg:text-2xl font-bold text-[#BD9A35] mb-4">
//                   {item.day}: {item.title}
//                 </h3>
//                 <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
//                   {item.desc}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* CTA */}
//                 <div className="mt-16">

//        <a  target="_blank"
//   rel="noopener noreferrer"
//         href="https://links.aggoldsmith.online/widget/form/kDZiaM1nirJiz0rvU1zi?notrack=true"
//         className="bg-[#BD9A35] text-black font-bold px-10 lg:px-16 xl:py-6 py-4 text-lg md:text-xl xl:text-2xl rounded-lg shadow-lg transition-transform transform hover:scale-105 whitespace-nowrap"
//       >
//         Apply to See If You Qualify
//       </a>
//       </div>
//       </div>
//     </section>
//   );
// };

// export default CourseJumpstart;

import React from "react";
import AGPhoto from "../../Images/AboutImages/DSC09861.jpg";

const CourseJumpstart = () => {
  const days = [
    {
      day: "Day 1",
      subtitle: "(Monday)",
      title: "Start Strong",
      desc: "You’ll learn and apply the first step immediately.",
    },
    {
      day: "Day 2",
      subtitle: "(Tuesday)",
      title: "Refine & Build",
      desc: "We build on it, you’ll bring back examples, and I’ll show you how to adjust on the fly.",
    },
    {
      day: "Day 3",
      subtitle: "(Thursday)",
      title: "Your 30-Day Money Map",
      desc: "We pull it all together into your personal 30-day “money map” so you leave with a concrete plan.",
    },
  ];

  return (
    <section
      className="relative bg-[#181349] text-white py-16 lg:py-24 px-6 overflow-hidden"
      style={{
        backgroundImage: `url(${AGPhoto})`,
        backgroundSize: "cover",
        backgroundPosition: "center 30%",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]"></div>

      <div className="relative max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h1
          className="text-2xl md:text-4xl lg:text-6xl font-extrabold leading-tight tracking-tight"
          data-aos="fade-up"
        >
          The <span className="text-[#BD9A35]">3-Day 5-Car Challenge</span>
        </h1>
        <p
          className="text-md md:text-2xl text-gray-200 mt-6 max-w-3xl mx-auto leading-relaxed"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          This isn’t three random webinars — it’s a{" "}
          <span className="text-[#BD9A35] font-semibold">
            live, hands-on challenge
          </span>{" "}
          designed to give you breakthroughs in real time.
        </p>

        {/* Horizontal Divider */}
        <div className="h-[2px] bg-[#BD9A35] w-24 mx-auto my-10"></div>

        {/* Day Cards */}
        <div className="grid md:grid-cols-3 gap-10 mt-10">
          {days.map((item, i) => (
            <div
              key={i}
              className="group bg-white/10 border border-white/10 rounded-3xl p-10 shadow-lg transition-all duration-300 hover:bg-[#BD9A35]/15 hover:border-[#BD9A35]/50 backdrop-blur-sm"
              data-aos="fade-up"
              data-aos-delay={200 + i * 100}
            >
              <div className="text-[#BD9A35] font-extrabold text-xl lg:text-3xl mb-2">
                {item.day}{" "}
                <span className="text-gray-300 text-base font-medium">
                  {item.subtitle}
                </span>
              </div>
              {/* <h3 className="text-2xl font-semibold mb-4 group-hover:text-[#BD9A35] transition">
                {item.title}
              </h3> */}
              <p className="text-gray-200 text-md xl:text-xl leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Section Explanation */}
        <div
          className="mt-14 text-lg md:text-xl text-gray-200 max-w-6xl mx-auto leading-relaxed"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <p className="mb-6 text-md lg:text-2xl">
            That’s why we spread it across the week. The break between sessions
            gives you time to test, practice, and come back stronger — so by the
            end of three sessions, you’re already moving cars differently.
          </p>
          <p className="mb-6 text-md lg:text-2xl">
            This is why it’s called the
            <span className="font-semibold text-[#BD9A35]">
              {" "}
              3-Day 5-Car Challenge:
            </span>{" "}
            three sessions, three breakthroughs, and a plan to add 5 more
            cars to your month
          </p>
        </div>

        {/* CTA */}
        <div className="mt-16">

       <a  target="_blank"
   rel="noopener noreferrer"
         href="https://links.aggoldsmith.online/widget/form/kDZiaM1nirJiz0rvU1zi?notrack=true"
         className="bg-[#BD9A35] text-black font-bold px-10 lg:px-16 xl:py-6 py-4 text-lg md:text-xl xl:text-2xl rounded-lg shadow-lg transition-transform transform hover:scale-105 whitespace-nowrap"
       >
         Apply to See If You Qualify
      </a>
       </div>
      </div>
    </section>
  );
};

export default CourseJumpstart;
