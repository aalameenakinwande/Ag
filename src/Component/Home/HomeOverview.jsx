import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import HomeOverviewImage from "../../Images/HomeImages/HomeOverview.jpg";

const HomeOverview = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="bg-black text-white w-full px-6 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-56">
        {/* Right Side: Text Content */}
        <div
          className="lg:w-3/5 text-center lg:text-left"
          data-aos="fade-up"
        >
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold whitespace-nowrap">
  The 90-Day Sales Transformation
</h2>

          <ul className="mt-6 space-y-4 text-sm md:text-lg leading-relaxed">
            <li>
              <span className="font-bold">For Who?</span> New and struggling car
              salespeople.
            </li>
            <li>
              <span className="font-bold">What You Get?</span> Real dealership
              strategies, scripts, and deal-closing techniques.
            </li>
            <li>
              <span className="font-bold">Results?</span> 10+ car sales/month,
              30% commission increase.
            </li>
          </ul>

          {/* Enroll Now Button */}
          <div className="mt-6" data-aos="fade-up" data-aos-delay="300">
  <a href="https://calendly.com/aggoldsmith1/30min" target="_blank" rel="noopener noreferrer">
    <button className="px-5 py-2 bg-black text-white font-semibold rounded-md hover:bg-[#FFD700] hover:text-black transition duration-300 border">
      Enroll Now
    </button>
  </a>
</div>

        </div>

        {/* Left Side: Image with Floating Stats */}
        <div className="lg:w-2/5 relative">
          <div className="rounded-lg overflow-hidden shadow-lg" data-aos="fade-in">
            <img
              src={HomeOverviewImage}
              alt="Professional Recruiter"
              className="w-full h-auto"
            />
          </div>

          {/* Floating Stats */}
          <div className="hidden lg:block">
            <div
              className="absolute top-6 right-[-200px] bg-white text-black p-3 rounded-lg shadow-md w-80"
              data-aos="fade-left"
              data-aos-delay="200"
            >
              <p className="text-3xl font-bold">98%</p>
              <p className="text-md">
                Of Owners Said They Would Recruit With Ag Goldsmith Again
              </p>
            </div>
            <div
              className="absolute top-1/2 right-[-200px] bg-white text-black p-3 rounded-lg shadow-md w-80 transform -translate-y-1/2"
              data-aos="fade-left"
              data-aos-delay="400"
            >
              <p className="text-3xl font-bold">91%</p>
              <p className="text-md">
                Of Owners Said Our Recruit Was Their Best New Hire
              </p>
            </div>
            <div
              className="absolute bottom-6 right-[-200px] bg-white text-black p-3 rounded-lg shadow-md w-80"
              data-aos="fade-left"
              data-aos-delay="600"
            >
              <p className="text-3xl font-bold">100%</p>
              <p className="text-md">
                Of Owners Said We Had The Longest Guarantee
              </p>
            </div>
          </div>

          {/* Mobile Floating Stats (stacked below image) */}
          <div className="lg:hidden flex flex-col items-center mt-6 space-y-4">
            <div className="bg-white text-black p-3 rounded-lg shadow-md w-full max-w-xs text-center" data-aos="fade-up">
              <p className="text-2xl font-bold">98%</p>
              <p className="text-sm">
                Of Owners Said They Would Recruit With Ag Goldsmith Again
              </p>
            </div>
            <div className="bg-white text-black p-3 rounded-lg shadow-md w-full max-w-xs text-center" data-aos="fade-up" data-aos-delay="200">
              <p className="text-2xl font-bold">91%</p>
              <p className="text-sm">
                Of Owners Said Our Recruit Was Their Best New Hire
              </p>
            </div>
            <div className="bg-white text-black p-3 rounded-lg shadow-md w-full max-w-xs text-center" data-aos="fade-up" data-aos-delay="400">
              <p className="text-2xl font-bold">100%</p>
              <p className="text-sm">
                Of Owners Said We Had The Longest Guarantee
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeOverview;
