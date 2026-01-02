import { FaTicketAlt } from "react-icons/fa";
import AgImage from "../../Images/AboutImages/AboutStoryOne.jpg";

export default function EventInvestor() {
  return (
    <>
      {/* White Notch */}
      <div className="bg-[#F3F3F3] h-20 rounded-t-[2rem] mx-16 relative z-10 -mt-10 lg:-mt-20"></div>

      <section className="bg-[#F3F3F3] py-16 lg:py-10 px-4 text-black">
   <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
  {/* Image */}
  <div className="flex justify-center h-full" data-aos="fade-right">
    <img
      src={AgImage}
      alt="Speaker"
      className="w-[300px] md:w-[350px] lg:w-full h-full object-cover rounded-lg"
    />
  </div>
          {/* Details */}
  <div
    className="space-y-6 lg:space-y-10 flex flex-col justify-center h-full"
    data-aos="fade-left"
  >            <h2 className="text-3xl lg:text-5xl font-bold">Details</h2>
            <div className="text-base space-y-6 lg:space-y-8">
              <p>
                <strong className="text-md lg:text-xl">What:</strong> A
                1-hour Live Interactive Zoom Webinar
              </p>
              <p>
                <strong className="text-md lg:text-xl">Date:</strong> July 8,
                2025
              </p>
              <p>
                <strong className="text-md lg:text-xl">Time:</strong> 7:15pm -
                8:15pm EST.
              </p>
              <p>
                <strong className="text-md lg:text-xl">Duration:</strong> 1 hour
              </p>
              <div className="text-black">
                <strong className="text-md lg:text-xl">Who is it for:</strong>
                <ul className="list-disc pl-6 space-y-2 text-sm lg:text-base">
                  <li>
                    Salespeople with 2 years or less of experience in the
                    industry
                  </li>
                  <li>
                    Struggling reps who want to start closing consistently
                  </li>
                  <li>
                    Dealership staff looking to shorten the sales cycle, improve
                    follow-ups, and attract referrals
                  </li>
                  <li>
                    Anyone ready to ditch the guesswork and sell like a pro
                  </li>
                </ul>
              </div>

              <p>
                <strong className="text-md lg:text-xl">End Goal:</strong> You'll
                leave with a mastery of the modern car buyer’s journey—how to
                detect subtle cues buyers give off during the test drive and how
                to respond in real time so you never miss a sale again, and what
                to say to convert every “maybe” to a YES without sounding pushy
                or cheesy.
              </p>

              <p>
                <strong className="text-md lg:text-xl">
                  IN ONE HOUR, I'LL HELP YOU:
                </strong>{" "}
                Understand why most test drives don’t lead to sales and what you
                can do to change that. I’ll walk you through my step-by-step
                proven framework that takes the stress out of selling and helps
                you close consistently—even if you're brand new. And I’ll
                provide real-life solutions to your toughest sales challenges.
              </p>
            </div>
          </div>
        </div>

        {/* Transformation Message */}
        <div
          className="text-center max-w-5xl mx-auto mt-16 px-4"
          data-aos="zoom-in"
        >
          {/* <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
            IN ONE HOUR, 30 MINUTES, I’LL HELP YOU…
          </h3> */}
          <p className="text-md lg:text-2xl text-black leading-relaxed">
            Take charge of your commissions{" "}
          </p>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-10" data-aos="fade-up">
          <button
            className="bg-[#FFD700] hover:scale-105  duration-300 text-black font-bold lg:py-6 py-4 px-4 lg:px-20 rounded-md text-lg lg:text-2xl shadow-lg transition mt-6 "
            onClick={() =>
              window.open(
                "https://us06web.zoom.us/meeting/register/d3TjzAhMTfSHNtIh_AJ5yg",
                "_blank"
              )
            }
          >
            <FaTicketAlt className="inline-block mr-2 text-black" />
            Join Now for free
          </button>
        </div>
      </section>
    </>
  );
}
