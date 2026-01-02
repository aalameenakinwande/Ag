import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Luke from "../../Images/HomeImages/TestimonialImages/Luke.avif";


const testimonials = [
  {
    text: "I was overthinking everything and stuck at average. After this course, I smashed my first 15+ car month and haven’t looked back. AG’s system is straight to the point and WORKS",
    name: "Luke G.",
    role: "Sales Consultant",
    image: Luke,
  },
  {
    text: "AG Goldsmith isn’t just another sales coach, he’s the real deal. His training is clear, practical, and powerful. I’ve learned how to sell with confidence and integrity, and it’s changed everything for me.",
    name: "Marcus T.",
    role: "Business Development Center Rep",
    image: "https://images.pexels.com/photos/30767572/pexels-photo-30767572/free-photo-of-professional-portrait-of-a-smiling-man.jpeg?auto=compress&cs=tinysrgb&w=600",
  },


  {
    text: "AG doesn’t just teach sales, he teaches a mindset. His coaching completely changed how I approach prospects, handle objections, and close deals. My numbers have never been better!",
    name: "David K.",
    role: "Sales Consultant",
    image: "https://images.pexels.com/photos/5082976/pexels-photo-5082976.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    text: "Before working with AG, I was struggling to hit my targets. His guidance gave me the confidence, strategy, and consistency I needed to win. Now, I’m not just surviving in sales, I’m thriving",
    name: "Jessica M.",
    role: "Business Development Center Rep",
    image: "https://images.pexels.com/photos/8374345/pexels-photo-8374345.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  // {
  //   text: "AG Goldsmith isn’t just another sales coach, he’s the real deal. His training is clear, practical, and powerful. I’ve learned how to sell with confidence and integrity, and it’s changed everything for me.",
  //   name: "Olufemi A.",
  //   role: "Sales Executive",
  //   image: "https://images.pexels.com/photos/12666764/pexels-photo-12666764.png?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  // },
  {
    text: "AG’s coaching goes beyond sales, it’s about becoming the best version of yourself. He helped me not just improve my numbers, but also find purpose in my work. Grateful for his mentorship!",
    name: "Sandra L.",
    role: "Sales Consultant",
    image: "https://images.pexels.com/photos/8872492/pexels-photo-8872492.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
];

const HomeTestimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const { text, name, role, image } = testimonials[currentIndex];

  return (
    <section className="max-w-[1440px] mx-auto px-6 py-16 flex flex-col md:flex-row gap-10 items-start">
  {/* Left Section */}
  <div className="md:w-1/2">
    <h2 
      className="text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-semibold leading-tight"
      data-aos="fade-down"
    >
      Real Salespeople. <span className="font-bold">Real Results.</span>
    </h2>
    <p 
      className="text-gray-600 mt-4 text-sm md:text-md xl:text-lg"
      data-aos="fade-up"
    >
      See how sales professionals like you have boosted their confidence, closed more deals, and achieved real success.
    </p>
    <div className="flex gap-6 mt-6">
      <button
        onClick={handlePrev}
        className="w-10 h-10 md:w-10 xl:w-14 md:h-10 xl:h-14 flex items-center justify-center border border-black rounded-full hover:bg-gray-200 transition"
        data-aos="fade-right"
      >
        <ArrowLeft size={28} />
      </button>
      <button
        onClick={handleNext}
        className="w-10 h-10 md:w-10 xl:w-14 md:h-10 xl:h-14  flex items-center justify-center border border-black rounded-full hover:bg-gray-200 transition"
        data-aos="fade-left"
      >
        <ArrowRight size={28} />
      </button>
    </div>
  </div>

  {/* Right Section */}
  <div className="md:w-1/2 max-w-[550px] self-start">
    <blockquote 
      className="text-xl md:text-3xl lg:text-xl xl:text-3xl font-semibold tracking-wide text-gray-900 leading-snug relative"
      data-aos="zoom-in"
    >
      <span className="text-[#FFD700] text-6xl font-serif ">“</span>
      {text}
    </blockquote>
    <div className="flex items-center mt-6" data-aos="fade-up">
      <img 
        key={image} 
        src={image} 
        alt={name} 
        className="w-14 h-14 rounded-full object-cover"
        loading="lazy"
      />
      <div className="ml-4">
        <p className="font-semibold text-sm md:text-md xl:text-lg" data-aos="fade-right">{name}</p>
        <p className="text-gray-500 text-xs" data-aos="fade-left">{role}</p>
      </div>
    </div>
  </div>
</section>

  );
};

export default HomeTestimonials;
