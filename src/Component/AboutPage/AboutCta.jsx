import { Calendar } from "lucide-react";

const AboutCta = () => {
  return (
    <div className="bg-black text-white py-10 px-5 flex flex-col items-center text-center">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-bold mb-4">Join the 90-Day Transformation</h2>

      <a
        href="https://calendly.com/aggoldsmith1/30min"
        target="_blank"
        rel="noopener noreferrer"
        className="px-5 py-2 bg-black text-white font-semibold rounded-md hover:bg-[#FFD700] hover:text-black transition duration-300 border flex items-center"
      >
        <Calendar className="w-5 h-5 mr-2" />
        Enroll Now
      </a>
    </div>
  );
};

export default AboutCta;
