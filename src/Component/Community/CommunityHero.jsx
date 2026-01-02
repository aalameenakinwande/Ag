import React, { useState } from "react";
import axios from "axios";
import { CheckCircle, Users, Target, TrendingUp, DollarSign } from "lucide-react";

const Community = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDownload = (fileUrl) => {
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = "file.pdf";
    link.click();
  };

  const handleSubmit = async (e, fileUrl) => {
    e.preventDefault();
    setLoading(true);

    const apiKey = "nwxz_brR9nZ5sjOegxHWHQ";
    const formId = "7828608";

    try {
      const response = await axios.post(
        `https://api.convertkit.com/v3/forms/${formId}/subscribe`,
        {
          api_key: apiKey,
          email,
          first_name: name,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.data.subscription) {
        alert("Please check your email to confirm your subscription.");
        if (fileUrl) handleDownload(fileUrl);
        setName("");
        setEmail("");
      } else {
        alert("Subscription failed. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error.response ? error.response.data : error);
      alert("Error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative bg-black text-white overflow-hidden pt-10 lg:pt-20">
      {/* Background spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#BD9A3540,_transparent_70%)]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        {/* Hero */}
        <div className="text-center mb-10 lg:mb-24">
          <h1
            className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mt-6 text-[#BD9A35] mb-5"
          >
            Elite{" "}
            <span className="bg-gradient-to-r from-[#BD9A35] to-yellow-500 bg-clip-text text-transparent">
              AutoSales Academy
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto">
            The #1 Skool Community for High-Performing Car Sales Professionals
          </p>
        </div>

        {/* Pain Points */}
        <div className="text-center mb-20 space-y-4">
          <p className="text-lg lg:text-2xl font-semibold">❌ Tired of missing sales targets?</p>
          <p className="text-lg lg:text-2xl font-semibold">
            ❌ Frustrated by price objections, endless follow-ups, or losing deals to competitors?
          </p>
          <p className="text-lg lg:text-lg text-gray-400">
            You’re not alone — and you don’t have to figure it out by yourself.
          </p>
          <p className="text-lg md:text-xl leading-relaxed max-w-3xl mb-20 mx-auto bg-gradient-to-r from-[#BD9A35]/20 to-transparent p-4 rounded-xl border border-[#BD9A35]/30">
            Inside <span className="text-[#BD9A35] font-semibold">Elite AutoSales Academy</span>, you’ll join a community of ambitious car sales reps who are{" "}
            <span className="font-semibold text-white">transforming their careers</span>, closing more deals, and building wealth the smart way.
          </p>
        </div>

        {/* Why Join */}
 <h1
            className="text-3xl md:text-5xl font-bold text-center  mt-20 text-[#BD9A35] mb-16"
          >          Why Join the Academy?
        </h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-28">
          {[
            {
              icon: Target,
              title: "Proven Sales Frameworks",
              desc: "AG Goldsmith’s battle-tested strategies that help you sell more cars without being pushy.",
            },
            {
              icon: Users,
              title: "Weekly Live Coaching",
              desc: "Get real-time answers to your toughest objections, prospecting, and closing challenges.",
            },
            {
              icon: TrendingUp,
              title: "Peer Accountability",
              desc: "Surround yourself with elite performers who push you to the next level.",
            },
            // {
            //   icon: DollarSign,
            //   title: "Career & Wealth Growth",
            //   desc: "Go beyond selling — learn how to build lasting financial success.",
            // },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-[#111111]/80 backdrop-blur-md border border-[#BD9A35]/30 rounded-2xl p-8 shadow-lg hover:shadow-[0_0_25px_#BD9A35aa] transition transform hover:-translate-y-1"
            >
              <item.icon className="w-10 h-10 text-[#BD9A35] mb-4" />
              <h4 className="text-xl font-semibold mb-3">{item.title}</h4>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* This is for you if */}
 <h1
            className="text-3xl md:text-5xl font-bold text-center  mt-20 text-[#BD9A35] mb-14"
          >           This is <span className="text-[#BD9A35]">For You</span> If…
        </h1>
        <div className="grid md:grid-cols-3 gap-8 mb-28 text-lg lg:text-xl">
          {[
            "You’re a car sales rep tired of living deal to deal",
            "You want to master objections, referrals, and repeat buyers",
            "You crave a community that holds you accountable to greatness",
          ].map((point, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] p-8 rounded-xl border border-gray-800 hover:border-[#BD9A35] transition shadow-md"
            >
              <CheckCircle className="text-[#BD9A35] w-7 h-7 mb-3" />
              <p className="text-gray-300">{point}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mb-28">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mt-6 text-[#BD9A35] mb-5">
            Ready to Sell More Cars & Build Wealth?
          </h1>
          <p className="text-lg md:text-2xl max-w-4xl mx-auto text-gray-200 mb-20">
            Join Elite AutoSales Academy on Skool today and unlock the strategies, coaching, and community that will transform your career.
          </p>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.skool.com/eliteautosalesacademy"
            className="bg-[#BD9A35] text-black font-bold px-10 lg:px-16 xl:py-6 py-4 text-lg md:text-xl xl:text-2xl rounded-lg shadow-lg transition-transform transform hover:scale-105 whitespace-nowrap"
          >
Join the Skool Community          </a>
        </div>

        {/* Newsletter */}
        <div className="bg-gradient-to-r from-[#111111] to-[#1a1a1a] p-10 md:p-16 rounded-2xl shadow-xl max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Section */}
          <div className="flex-1 text-center md:text-left space-y-6">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#BD9A35]">
              Join Our <span className="text-[#BD9A35]">Newsletter</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto md:mx-0">
              Weekly sales tips, objection-handling strategies, and insider updates —
              straight to your inbox.
            </p>
          </div>

          {/* Right Section (Form) */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 w-full md:max-w-xl"
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="flex-1 px-4 py-3 lg:py-5 rounded-lg bg-black border border-gray-700 focus:border-[#BD9A35] focus:ring-1 focus:ring-[#BD9A35] outline-none text-white"
              required
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 px-4 py-3 lg:py-5 rounded-lg bg-black border border-gray-700 focus:border-[#BD9A35] focus:ring-1 focus:ring-[#BD9A35] outline-none text-white"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="whitespace-nowrap bg-gradient-to-r from-[#BD9A35] to-yellow-500 text-black font-bold px-6 py-3 lg:py-5 rounded-lg hover:scale-105 transition disabled:opacity-60"
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Community;
