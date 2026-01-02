import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
// import { Users, GraduationCap, Star } from "lucide-react";
import CourseHeroImage from '../../Images/CourseImages/CourseHero.jpg';

const CourseHero = () => {
  
  useEffect(() => {
    AOS.init({ disable: "mobile" });
  }, []);
  

  return (
    <section className="bg-black w-full py-20 md:py-0">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between px-6 lg:px-0 mt-0 max-w-4xl xl:max-w-7xl mx-auto min-h-[600px] md:min-h-[800px] lg:min-h-[550px]">
        
        {/* Text Section */}
        <div
          className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left space-y-6 md:space-y-8"
          data-aos="fade-right"
          data-aos-delay="500"
        >
          <h1 className="text-2xl lg:text-2xl xl:text-4xl font-bold text-white leading-tight">
          WHY THIS WORKS:
          </h1>
          <p
            className="text-sm md:text-sm xl:text-lg text-gray-300 max-w-xl"
            data-aos="fade-up"
            data-aos-delay="800"
          >I’m AG Goldsmith. With 22+ years of sales experience—most of that in the car business—I’ve lived every frustration you’re feeling. <br /><br />I created this course because I’ve seen what happens when salespeople have the right system vs. when they’re left to sink or swim.<br /><br />

          This program is built on real dealership experience—no fluff, no theory—just what actually works.
           </p>

          {/* <div
            className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6"
            data-aos="fade-up"
            data-aos-delay="1100"
          >
            <button
              className="bg-[#FFD700] text-black font-semibold px-6 py-3 sm:px-8 sm:py-4 text-lg rounded-lg shadow-lg transition-transform transform hover:scale-105"
              onClick={() => document.getElementById("course-breakdown")?.scrollIntoView({ behavior: "smooth" })}
            >
               Start Closing More Deals Now!
            </button>

 
            <div
              className="flex items-center justify-center sm:justify-start space-x-3"
              data-aos="fade-up"
              data-aos-delay="1400"
            >
              <div className="relative w-20 flex">
                <div className="w-9 h-9 bg-gray-700 text-white flex items-center justify-center rounded-full border-2 border-white shadow-md z-30">
                  <Users size={20} />
                </div>
                <div className="w-9 h-9 bg-gray-600 text-white flex items-center justify-center rounded-full border-2 border-white shadow-md absolute left-6 top-0 z-20">
                  <GraduationCap size={20} />
                </div>
                <div className="w-9 h-9 bg-gray-500 text-white flex items-center justify-center rounded-full border-2 border-white shadow-md absolute left-12 top-0 z-10">
                  <Star size={20} />
                </div>
              </div>
              <p className="text-gray-300 text-xs sm:text-base font-medium"> Don’t wait – your next sale starts here.</p>
            </div>
          </div> */}
        </div>

        {/* Image Section */}
        <div
          className="w-full md:w-1/2 flex justify-center items-center mb-8 md:mb-0"
          data-aos="fade-left"
          data-aos-delay="1800"
        >
          <div className="relative w-full max-w-lg sm:max-w-2xl overflow-hidden rounded-xl border-[4px] border-gray-700 shadow-xl transform transition duration-500 hover:scale-105">
            <img
              src={CourseHeroImage}
              alt="Ag"
              className="w-full h-96 md:h-auto  object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseHero;
