import { useEffect } from "react";
import { useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from "axios";

export default function HomeNewsletter() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const apiKey = "nwxz_brR9nZ5sjOegxHWHQ"; // Ensure this is correct
    const formId = "7828608"; // Ensure this is correct

    try {
      const response = await axios.post(
        `https://api.convertkit.com/v3/forms/${formId}/subscribe`,
        {
          api_key: apiKey,
          email,
          first_name: name, // ConvertKit expects "first_name"
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Response:", response.data);
      if (response.data.subscription) {
        alert("Please check your email to confirm your subscription");
        setName("");
        setEmail("");
      } else {
        alert("Subscription failed. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error.response ? error.response.data : error);
      alert("Error occurred. Please try again later.");
    }
  };

  return (
    <section className="flex flex-col items-center text-center px-6 py-12 max-w-7xl mx-auto">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900" data-aos="fade-down">
        Get AG’s Top Sales Scripts & Daily Sales Tips – Free!
      </h2>
      <p className="mt-4 text-sm md:text-lg text-gray-600 max-w-3xl" data-aos="fade-up">
        Unlock proven sales scripts and expert strategies to close more deals. Get daily insights delivered straight to your inbox—100% free!
      </p>
      
      <form onSubmit={handleSubmit} className="mt-6 w-full max-w-lg text-sm md:text-lg" data-aos="zoom-in">
        <div className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full px-4 py-3 text-gray-700 border border-gray-300 rounded-full shadow-md focus:outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="flex items-center bg-white border border-gray-300 rounded-full shadow-md p-1">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full px-4 py-3 text-gray-700 focus:outline-none rounded-full flex-1"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              type="submit"
              className="px-5 py-2 bg-black text-white font-semibold hover:bg-[#FFD700] hover:text-black transition duration-300 rounded-full whitespace-nowrap"
            >
              Send Me the Scripts!
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
