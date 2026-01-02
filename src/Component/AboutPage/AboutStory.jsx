import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import AboutStoryOne from "../../Images/AboutImages/AboutStoryOne.jpg";
import AboutStoryTwo from "../../Images/AboutImages/AboutStoryTwo.jpg";

const AboutStory = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // Initialize AOS with a 1s animation duration
  }, []);

  return (
    <section
      className="bg-white text-white py-10 md:py-20 px-6 md:px-12 w-full"
      id="about-story"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header and paragraph on top */}
        <h2
          className="text-black text-2xl lg:text-4xl font-bold text-center mb-4"
          data-aos="fade-up"
        >
          AG Goldsmith’s Story
        </h2>
        <p
          className="text-center text-gray-400 mb-12 max-w-2xl mx-auto text-sm lg:text-md"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Discover the journey behind Ag Goldsmith and the passion that drives
          him.
        </p>

        {/* First Section - Image Left, Text Right */}
        <div className="flex flex-col md:flex-row items-start gap-10">
          {/* Image */}
          <div
            className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl overflow-hidden rounded-xl border-[2px] border-gray-700 shadow-xl group"
            data-aos="fade-right"
          >
            <img
              src={AboutStoryOne}
              alt="Group of people working together"
              className="rounded-lg w-full h-[500px] lg:h-[700px] xl:h-[800px] object-cover"
              loading="lazy"
            />
          </div>

          {/* Text Content */}
          <div
            className="w-full md:w-2/2 text-justify self-start"
            data-aos="fade-left"
          >
            <h2 className="text-xl md:text-2xl lg:text-2xl xl:text-4xl font-bold leading-tight mb-6 text-black">
              The Journey of Ag
              <span className="text-[#FFD700]"> Gold</span>
              <span className="text-black">smith</span>
            </h2>

            <p className="text-black text-sm  lg:text-md xl:text-lg leading-relaxed">
              In 2002, fresh out of college, I started my first real job as an
              optician at Eyeglass World. It was a commission-based sales
              position, and I was nervous about the uncertainty of my income.
              However, my background as a former athlete had instilled in me a
              competitive spirit, and I quickly adapted. By following the
              structured sales presentation with confidence, I exceeded
              expectations within my first month.
            </p>
            <br />
            <p className="text-black text-sm  lg:text-md xl:text-lg leading-relaxed">
              Unfortunately, after three months, the company went through
              layoffs, and as the last salesperson hired, I was let go. At the
              time, I was in the market for a car and had to put my purchase on
              hold due to my job situation. That’s when one of the top
              salespeople at the dealership saw potential in me and suggested I
              apply for a sales position there.
            </p>
            <br />
            <p className="text-black text-sm  lg:text-md xl:text-lg leading-relaxed">
              My initial impression of car sales was that it was a profession
              for highly skilled and polished individuals—something I didn’t
              feel I was ready for. However, I needed a job, and the dealership
              was willing to give me an opportunity. Stepping into this new
              environment, I was overwhelmed by my lack of product knowledge and
              a major fear of rejection.
            </p>
            <br />
            <p className="text-black text-sm  lg:text-md xl:text-lg  leading-relaxed">
              Fortunately, I had access to strong sales mentors and an
              exceptional in-house trainer. This made a significant difference
              in my development. Unlike many new salespeople today, who often
              struggle without proper training, I was fast-tracked through
              consistent coaching that helped me avoid common mistakes. This
              support system was vital in a highly competitive and often
              cutthroat industry.
            </p>
          </div>
        </div>

        {/* Second Section - Text Left, Image Right */}
        <div className="flex flex-col md:flex-row-reverse items-start gap-10 mt-20">
          {/* Image */}
          <div
            className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl overflow-hidden rounded-xl border-[2px] border-gray-700 shadow-xl group"
            data-aos="fade-left"
          >
            <img
              src={AboutStoryTwo}
              alt="Group of people working together"
              className="rounded-lg w-full h-[500px] lg:h-[950px] xl:h-[800px]  object-cover "
              loading="lazy"
            />
          </div>

          {/* Text Content */}
          <div
            className="w-full md:w-1/2 text-justify self-start"
            data-aos="fade-right"
          >
            <h2 className="text-xl md:text-2xl lg:text-2xl xl:text-4xl font-bold leading-tight mb-6 text-black">
              From Nervous Beginner to Consistent Performer
            </h2>
            <p className="text-black text-sm  lg:text-md xl:text-lg leading-relaxed">
            The first major milestone in my career was selling a car independently without any assistance. Successfully guiding a customer through the sales process, handling objections, and securing a commitment to buy gave me a significant confidence boost. This experience made me realize the crucial role that mindset and support play in achieving success. As I gained more experience, I saw continuous improvement in my sales numbers and delved into the psychology of selling, which had a profound impact on my performance. I also studied top sales professionals like Isaac Coulter, Terry Breedlove, Mike Mercaldo, and Jerry Pannell, adopting their best practices to refine my approach.
            </p>
            <br />
            <p className="text-black text-sm  lg:text-md xl:text-lg leading-relaxed">
            However, my journey was not without challenges. I struggled with generating business during slow periods, understanding the importance of daily activities that lead to sales, handling tough customers who repeatedly said no, and navigating economic downturns that affected the market. These obstacles tested my resilience and forced me to adapt. One of the biggest motivators that kept me pushing forward was my reputation—I became known as "Mr. Consistent" due to my steady sales performance, and I was determined to uphold that title.            </p>
            <br />
            <p className="text-black text-sm  lg:text-md xl:text-lg leading-relaxed">
            I maintained my success through strong habits, such as being attentive to showroom walk-ins, staying engaged with sales calls, and building relationships with the service department to create additional business opportunities. Looking back, my journey has been shaped by mindset, mentorship, and consistency—principles I now pass on to new sales professionals striving for success.            </p>
            {/* <br />
            <p className="text-black text-sm md:text-lg leading-relaxed">
            One of my biggest motivators was my reputation, earning the nickname "Mr. Consistent" due to my steady sales performance. I maintained my success through strong habits—being attentive to showroom walk-ins, staying engaged with sales calls, and building relationships with the service department to create additional business opportunities. Looking back, my journey has been shaped by mindset, mentorship, and consistency—principles I now pass on to new sales professionals striving for success.
            </p> */}
            {/* <br />
            <p className="text-black text-sm md:text-lg leading-relaxed">
              Looking back, my journey in sales has been defined by a strong
              mindset, the right mentorship, and consistent effort. These are
              the same principles I now teach to new sales professionals who
              want to achieve success in their careers.
            </p> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStory;
