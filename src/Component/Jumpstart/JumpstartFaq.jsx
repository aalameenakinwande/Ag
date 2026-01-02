import React from "react";
import { motion } from "framer-motion";

const JumpstartFaq = () => {
  const faqs = [
    {
      question: "Is this another sales pitch?",
      answer:
        "No. You’ll walk away with a real plan. If you’re a fit, I’ll show you how I can help you go faster. That’s it.",
    },
    {
      question: "What if I’ve taken training before and it didn’t work?",
      answer:
        "Most training is fluff or outdated. I built this to work right now — with real dealership psychology, not scripts from 2006.",
    },
    // {
    //   question: "Is this really worth $3,000?",
    //   answer:
    //     "If you’re trying to make $10K/month consistently, the real question is: how long can you afford to stay stuck?",
    // },
  ];

  return (
    <section className="bg-black text-white py-10 lg:py-20 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
   <h1
            className="text-2xl md:text-5xl font-bold leading-snug"
            data-aos="fade-up"
          >            FAQ –{" "}
            <span className="text-[#BD9A35]">
              Read Before the Call
            </span>
          </h1>
          <p className="text-gray-400 mt-4 text-lg lg:text-xl">
            Get clarity before you join — here’s exactly what to expect.
          </p>
        </div>

        {/* FAQ List */}
        <div className="grid gap-8">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-800 hover:border-[#FFD700] hover:shadow-[#FFD700]/20 shadow-lg transition duration-300"
            >
              <h3 className="text-lg lg:text-2xl font-semibold text-[#BD9A35] mb-3">
                Q: {faq.question}
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                A: {faq.answer}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Extra Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-20 text-lg bg-gray-900 rounded-xl p-6 border-l-4 border-[#BD9A35] shadow-lg"
        >
          <p className="text-gray-200 font-medium leading-relaxed">
            Still unsure?{" "}
            <span className="font-semibold text-[#BD9A35]">
              Watch another student win above
            </span>{" "}
            — and ask yourself,{" "}
            <span className="italic">
              what if that could be you?
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default JumpstartFaq;
