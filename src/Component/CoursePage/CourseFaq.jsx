import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

const faqData = {
  "Course Information": [
    {
      question: "How do I know this course is worth it?",
      answer:
        "The course gives you a proven step-by-step system used by top performers in dealerships. When you follow the process, you’ll close more deals, increase your confidence, and finally have a predictable way to grow your income. The real question is: what is staying where you are right now costing you?"
    },
    {
      question: "Who is this course for?",
      answer:
        "This course is for new and struggling car salespeople looking for a proven system to close deals and increase commissions."
    },
    {
      question: "I’m brand new to car sales. Will this course work for me?",
      answer:
        "Yes, this course is perfect for beginners. It provides a step-by-step system to help you go from zero to confidently closing deals."
    },
    {
      question: "What makes this course different from other sales training?",
      answer:
        "This course focuses on real dealership strategies that work today. It’s actionable, practical, and designed to help you close more deals and increase commissions quickly."
    },
    {
      question: "How long does it take to see results?",
      answer:
        "Most people begin seeing results within the first 30 days. By the end of 60 days, you’ll be confidently closing 15+ cars per month using the system."
    },
    {
      question: "What if I don’t have natural sales skills?",
      answer:
        "Sales is a skill you can learn. This course provides clear, actionable strategies that anyone can follow, regardless of experience."
    },
    {
      question: "What if I’m afraid of rejection?",
      answer:
        "Rejection is part of sales. You’ll learn how to handle it confidently and use proven techniques to turn 'No' into 'Yes.'"
    },
    {
      question: "How is the course delivered?",
      answer:
        "After enrolling, you'll receive instant access to the full course portal with step-by-step video lessons, worksheets, and scripts you can start using immediately. You can complete the course at your own pace and revisit the material anytime."
    },
    {
      question: "What if I have a full-time job or a busy schedule?",
      answer:
        "This course is flexible. You can go through the content at your own pace and apply what you learn immediately."
    },
    {
      question: "What happens after I complete the course?",
      answer:
        "By the end of the course, you’ll have a proven system for consistently closing 15+ deals per month, increasing your commissions, and building the confidence needed for long-term success. You’ll also have the opportunity to access exclusive 1:1 coaching with AG at a special rate to further accelerate your growth."
    }
  ]
};

const CourseFaq = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const faqList = faqData["Course Information"];

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div
      className="max-w-4xl mx-auto text-center p-6 py-10 lg:py-20"
      data-aos="fade-up"
    >
      <h1
        className="text-2xl md:text-5xl lg:text-5xl font-bold leading-tight"
        data-aos="fade-up"
      >
        Some questions, some answers
      </h1>
      <p className="text-gray-600 mb-4 text-md lg:text-xl mt-5">
        Here are our most frequently asked questions
      </p>

      <div
        className="bg-gray-100 p-4 rounded-lg shadow-md border border-black mt-6"
        data-aos="fade-up"
      >
        {faqList.map((faq, index) => (
          <div
            key={index}
            className="border-b border-gray-300 text-md lg:text-xl"
            data-aos="fade-left"
          >
            <button
              className="w-full flex justify-between items-center p-4 text-left"
              onClick={() => toggleAccordion(index)}
            >
              <span>{faq.question}</span>
              <span className="text-sm md:text-md">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            {openIndex === index && (
              <div className="p-4 text-gray-700 bg-gray-50 border-t border-black">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      <Link to="/contact">
        <button
          className="bg-[#BD9A35] mt-10 text-black font-semibold px-10 lg:px-16 xl:py-6 py-4 text-lg md:text-xl xl:text-2xl rounded-lg shadow-lg transition-transform transform hover:scale-105"
          data-aos="zoom-in"
        >
          Contact us
        </button>
      </Link>
    </div>
  );
};

export default CourseFaq;
