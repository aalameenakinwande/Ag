import { BookOpen, FileText, MessageCircle, Video } from "lucide-react";
import React from "react";

const CourseGet = () => {
  const items = [
    { icon: BookOpen, text: "1-on-1 Coaching Call: Get personalized feedback to supercharge your progress." },
    { icon: FileText, text: "Dealership Scripts: Copy/paste frameworks for every situation." },
    { icon: MessageCircle, text: "Private Community: Connect with other top-performing salespeople for accountability and support." },
    { icon: Video, text: "1-Year Access to the Course & Certificate of Completion." },
    // { icon: CalendarCheck, text: "Weekly Newsletter & Private Community Access – Stay sharp with consistent insights, AG’s personal playbook and expertise." },
  ];

  return (
    <section className="bg-[#0D0D0D] text-white py-10 lg:py-20 px-6">
      <div className="max-w-6xl mx-auto text-center" data-aos="fade-up">
        <h2 className="text-2xl lg:text-2xl xl:text-4xl  font-extrabold text-[#FFD700] mb-6">What You Get</h2>
        <p className="text-md xl:text-lg text-gray-300 mb-12 max-w-2xl mx-auto">
          Here’s everything you’ll receive when you join:
        </p>

        <ul className="space-y-6 mb-12 text-left max-w-3xl mx-auto">
          {items.map(({ icon: Icon, text }, index) => (
            <li key={index} className="flex items-start" data-aos="fade-up" data-aos-delay={index * 100}>
              <Icon className="text-[#FFD700] w-6 h-6 xl:w-6 xl:h-6 mt-1 mr-4" />
              <p className="text-md xl:text-lg text-gray-200">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default CourseGet;
