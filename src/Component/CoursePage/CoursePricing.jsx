


import WorkbookPDF from "../../document/3-Day-5-Car Challenge-Workbook-AG Goldsmith.pdf";
import GuidePDF from "../../document/Pain–Vision–Fit-Close-Guide -by-AG Goldsmith.pdf";




import communityImage from '../../Images/AboutImages/WorkBook2.png'
import guideImage from '../../Images/AboutImages/Workook1.png'

import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Loader2 } from "lucide-react";
import axios from "axios";

const CoursePricing = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState({ newsletter: false });

  // ✅ Direct download function
  const handleDownload = (url, filename) => {
    const link = document.createElement("a");
    link.href = url;
    if (filename) link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ✅ Newsletter subscription (only for form)
  const subscribe = async () => {
    const apiKey = "nwxz_brR9nZ5sjOegxHWHQ";
    const formId = "7828608";
    const res = await axios.post(
      `https://api.convertkit.com/v3/forms/${formId}/subscribe`,
      { api_key: apiKey, email, first_name: name },
      { headers: { "Content-Type": "application/json" } }
    );
    return !!res.data?.subscription;
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setLoading({ newsletter: true });
    try {
      const ok = await subscribe();
      if (ok) {
        alert("Please check your email to confirm your subscription.");
        setName("");
        setEmail("");
      } else {
        alert("Subscription failed. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error.response ? error.response.data : error);
      alert("Error occurred. Please try again later.");
    } finally {
      setLoading({ newsletter: false });
    }
  };

  return (
    <section className="bg-white py-10 lg:py-20 px-6">
      {/* Hero Intro */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1
          className="text-3xl md:text-5xl lg:text-5xl font-bold leading-tight mb-5"
          data-aos="fade-up"
        >
          Want to sharpen your game for free?
        </h1>
        <p
          className="text-md md:text-xl mx-auto mt-4"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Grab AG Goldsmith’s top resources and join thousands of salespeople
          leveling up every week.
        </p>
      </div>

      {/* Free Resource Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Playbook */}
        <div
          className="bg-gray-50 rounded-2xl shadow-sm p-6 flex flex-col items-center text-center hover:shadow-lg transition"
          data-aos="fade-up"
        >
          <img
            src={communityImage}
            alt="AG’s Book Cover"
            className="w-48 h-64 object-contain mb-6"
          />
          <h3 className="text-xl xl:text-2xl font-bold text-[#181349]">
            Free Workbook
          </h3>
          <p className="text-gray-700 mt-2 text-md xl:text-xl">
3 Day 5 Car Challenge Workbook          </p>
          <button
            type="button"
            onClick={() =>
              handleDownload(WorkbookPDF, "3 Day 5 Car Challenge Workbook.pdf")
            }
            className="bg-[#BD9A35] mt-5 text-black font-bold px-10 py-4 text-lg md:text-xl xl:text-2xl rounded-lg shadow-lg transition-transform transform hover:scale-105 whitespace-nowrap"
          >
            Download Free Workbook
          </button>
        </div>

        {/* Scripts */}
        <div
          className="bg-gray-50 rounded-2xl shadow-sm p-6 flex flex-col items-center text-center hover:shadow-lg transition"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <img
            src={guideImage}
            alt="Elite Script Playbook"
            className="w-48 h-64 object-contain mb-6"
          />
          <h3 className="text-xl xl:text-2xl font-bold text-[#181349]">
            Free Guide
          </h3>
          <p className="text-gray-700 mt-2 text-md xl:text-xl">
Pain–Vision–Fit Close Guide

          </p>
          <button
            type="button"
            onClick={() =>
              handleDownload(GuidePDF, "Pain–Vision–Fit Close Guide.pdf")
            }
            className="bg-[#BD9A35] mt-5 text-black font-bold px-10 py-4 text-lg md:text-xl xl:text-2xl rounded-lg shadow-lg transition-transform transform hover:scale-105 whitespace-nowrap"
          >
            Download Free Guide
          </button>
        </div>
      </div>

      {/* Newsletter Section */}
      <div
        className="mt-24 max-w-3xl mx-auto text-center bg-black text-white rounded-2xl p-10 shadow-lg"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold leading-tight mb-5">
          Weekly Newsletter
        </h1>
        <p className="text-md md:text-xl mx-auto text-gray-200 mb-6">
          Straight talk on sales, mindset, and scaling – delivered every week.
        </p>

        <form onSubmit={handleNewsletterSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-3 lg:py-6 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
            required
          />
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-3 lg:py-6 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
            required
          />
          <button
            type="submit"
            disabled={loading.newsletter}
            className="bg-[#BD9A35] mt-5 text-black font-bold px-10 py-4 text-lg md:text-xl xl:text-2xl rounded-lg shadow-lg transition-transform transform hover:scale-105 whitespace-nowrap"
          >
            {loading.newsletter ? (
              <Loader2 className="animate-spin mx-auto" />
            ) : (
              "Join the Newsletter"
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default CoursePricing;
