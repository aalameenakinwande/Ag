import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import AboutHeroImage from "../../Images/AboutImages/DSC07438.jpg";

const AboutHero = () => {
  useEffect(() => {
    AOS.init({ disable: "mobile" });
  }, []);

  return (
    <section className="relative bg-black text-white py-16 px-4 sm:px-6 md:px-12 w-full mt-0 min-h-[500px] sm:min-h-[600px] md:min-h-[800px] lg:min-h-[850px]">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-8 md:gap-10 mt-6 sm:mt-24">
        {/* Text Section */}
        <div
          className="w-full md:w-1/2 text-center md:text-left space-y-6 sm:space-y-8"
          data-aos="fade-left"
        >
          <h1 className="text-xl sm:text-3xl md:text-xl xl:text-3xl font-bold text-white leading-tight">
         "Success isn’t just what we achieve—it’s a gift and a responsibility. Every opportunity, every lesson, and every victory is by God’s grace. Honor Him in the journey, and He will guide your steps." - AG Goldsmith
          </h1>

          {/* <p
            className="text-sm sm:text-lg text-gray-300"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            From a nervous rookie to a top performer—This is the journey of
            resilience, mentorship, and mastering the art of sales.
          </p> */}
    <a
  href="https://calendly.com/aggoldsmith1/30min"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-4 sm:mt-6 inline-block text-white font-semibold text-base sm:text-md xl:text-lg border-b-2 border-white hover:text-[#FFD700] transition"
  data-aos="fade-up"
  data-aos-delay="800"
>
  Get Started →
</a>

        </div>

        {/* Image Section */}
        <div
          className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-md xl:max-w-xl overflow-hidden rounded-xl border-[4px] border-gray-700 shadow-xl group"
          data-aos="fade-right"
        >
          <img
            src={AboutHeroImage}
            alt="Group of people working together"
            className="rounded-lg w-full h-auto max-h-[500px] xl:max-h-[620px] object-cover object-top"
            loading="lazy"
          />
        </div>
      </div>

      {/* Footer Section */}
      <div
        className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center mt-10 px-4 text-center sm:text-left"
        data-aos="fade-up"
        data-aos-delay="1000"
      >
        <div className="text-[#FFD700] text-sm sm:text-md xl:text-lg">
        Charleston County, South Carolina
        </div>
        <div className="flex flex-wrap justify-center sm:justify-end gap-4 sm:gap-6 text-gray-400 text-sm sm:text-md xl:text-lg mt-4 sm:mt-0">
          <a
            href="https://www.linkedin.com/in/ag-goldsmith-03828327/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFD700]"
          >
            LINKEDIN
          </a>
            <a
            href="https://www.tiktok.com/@aggoldsmith1"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFD700]"
          >
            TIKTOK
          </a>
           <a
            href="https://web.facebook.com/agpart2"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFD700]"
          >
            FACEBOOK
          </a>
          <a
            href="https://www.instagram.com/agpart2/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFD700]"
          >
            INSTAGRAM
          </a> 
          <a
              href="https://www.youtube.com/@Ag_Goldsmith"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFD700]"
          >
            YOUTUBE
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
