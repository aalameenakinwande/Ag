import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const modules = [
  {
    title: " Module 1: Mindset & Message Mastery",
    transformation: "From scattered, self-doubting → to confident, emotionally durable, and persuasive",
    bullets: [
      "Rebuild belief and handle pressure like a pro",
      "Set elite habits, routines, and internal language",
      "Learn what to say and when to say it",
      "Intro to the Pain–Vision–Fit Close",
      "Emotional communication and tension-building",
    ],
    note:
      "This fuses your identity coaching with real sales psychology. You can’t sell if you don’t believe — and you can’t lead a buyer if you’re unsure of what to say.",
  },
  {
    title: " Module 2: Closer Presence & Dealership Control",
    transformation: "From invisible → to respected, influential, and trusted inside the dealership",
    bullets: [
      "Voice, tone, posture, pace — “Closer body language”",
      "Controlling the sale without sounding pushy",
      "Dealership politics: how to win over managers, BDC, and desk",
      "Build your insider brand so you get TOs, not skipped",
      "Lead buyers emotionally through each step",
    ],
    note: "This teaches reps how to carry themselves like a closer — on the floor and in the store.",
  },
  {
    title: " Module 3: The 5 Emotional Checkpoints of the Sale",
    transformation: "From winging it → to executing a dependable, deal-making process",
    bullets: [
      "Full sales process from greeting to TO",
      "5 Emotional Checkpoints every buyer must pass",
      "Test drive with purpose",
      "Building toward the close throughout the process",
    ],
    note:
      "This gives them structure. It’s the system under the surface of every elite rep.",
  },
  {
    title: " Module 4: Objections, Closing, & Money Momentum",
    transformation: "From reactive to powerful — with consistent $10K–$15K+ income",
    bullets: [
      "Deep dive into objection handling",
      "Master the Pain–Vision–Fit Close",
      "Lead flow, follow-up, service strategies",
      "Referrals, repeat business, and your name ringing inside the store",
      "Career building beyond one-hit months",
    ],
    note:
      "This closes the loop: confidence, consistency, and career leverage.",
  },
  {
    title: "Bonus Module: Promotion Track – From Closer to Leader",
    transformation: "From strong earner → to future finance/sales manager",
    bullets: [
      "How to position for promotion",
      "Mentor others while building leadership equity",
      "Start building your internal influence at the top level",
    ],
    note: "",
  },
];

export default function CourseBreakdown() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="max-w-7xl mx-auto py-10 lg:py-20 px-4" id="course-breakdown">
      <h2
        className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-10"
        data-aos="fade-up"
      >
        Course Breakdown & Timeline
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {modules.map((mod, index) => (
          <div
            key={index}
            className={`border border-black rounded-xl p-5 sm:p-6 shadow-md hover:shadow-lg transition-shadow duration-300 bg-white ${
              index === modules.length - 1 ? "md:col-span-2 md:mx-auto md:w-1/2" : ""
            }`}
            data-aos="fade-up"
          >
            <h3 className="text-base sm:text-lg lg:text-xl font-semibold mb-2">{mod.title}</h3>
            <p className="text-sm sm:text-base text-gray-600 italic mb-3">
              Transformation: {mod.transformation}
            </p>
            <ul className="list-disc pl-5 text-sm sm:text-base text-gray-800 space-y-1">
              {mod.bullets.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
            {mod.note && (
              <p className="text-sm sm:text-base text-gray-600 mt-3">{mod.note}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}


