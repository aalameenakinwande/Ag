import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const faqs = [
  {
    question: "What is From Test Drive to Sold?",
    answer:
      "It’s a 1-hour webinar that breaks down why most test drives don’t end in sales and shows you how to break out of it and turn every test drive into a closed deal.",
  },
  {
    question: "Do I need prior experience in car sales?",
    answer:
      "No. It is beginner-friendly training where I’ll hand you the exact playbook that can help you go from zero sales to 15+ cars monthly and pull in $8k - $12k, even if you have zero experience.",
  },
  {
    question: "How long do I have access to the replay?",
    answer:
      "You’ll have 72 hours to rewatch and take notes.",
  },
  {
    question: "How will the live session be delivered",
    answer:
      "The session will be conducted via Zoom. After registering, you'll receive a link with your access details.",
  },
  {
    question: "Who is this seminar for?",
    answer:
      "If you're tired of guessing your way through every sale and missing opportunities and want to take control of your commissions, then this seminar is for you",
  },
  {
    question: "What is the difference between this webinar and other Car Sales Programs?",
    answer:
      "Unlike most webinars filled with theory, hype, or outdated systems, “From Test Drive to Sold” focuses on real dealership strategies that work today. It is actionable, practical, and designed to help you close more deals and increase commission quickly.",
  },
  {
    question: "Can I ask questions during the webinar?",
    answer:
      "Yes! There will be a live Q&A session at the end.",
  },
];

const Eventsfaq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration
      easing: "ease-in-out", // Animation easing
      once: true, // Animation should only happen once
    });
  }, []);

  return (
    <section className="bg-[#F3F3F3] py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">Questions & Answers</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-300 rounded-xl p-4 bg-white shadow-sm"
              data-aos="fade-up" // Apply AOS animation here
              data-aos-delay={index * 100} // Add a delay for each FAQ item for a staggered effect
            >
              <button
                onClick={() => toggle(index)}
                className="flex justify-between items-center w-full text-left text-lg font-medium"
              >
                <span className="text-md lg:text-xl">{faq.question}</span>
                <span className="text-sm lg:text-xl font-bold">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              {openIndex === index && (
                <p className="mt-3 text-gray-600 text-sm lg:text-lg">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Eventsfaq;
