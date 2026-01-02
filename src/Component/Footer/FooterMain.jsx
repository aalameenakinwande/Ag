import { useState } from "react";
import axios from "axios";
import { Linkedin, Youtube } from "lucide-react";
import { FaTiktok } from "react-icons/fa";
import Logo from "../../Images/Logo/logo.png";

const FooterMain = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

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
      setLoading(false);
    }
  };

  return (
    <footer className="bg-black text-white py-8 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between">
        {/* Left Section */}
        <div className="flex flex-col items-center lg:items-start">
          <div className="flex items-center space-x-3">
            <img src={Logo} alt="Ag Goldsmith Logo" className="h-36" />
           
          </div>
          <div className="flex space-x-6 mt-4">
            {/* <a href="https://web.facebook.com/agpart2?_rdc=1&_rdr#" className="p-2 bg-gray-700 rounded-full hover:bg-[#FFD700] hover:text-black">
              <Facebook className="w-5 h-5" />
            </a> */}
            
            <a href="https://www.linkedin.com/in/ag-goldsmith-03828327/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" className="p-2 bg-gray-700 rounded-full hover:bg-[#FFD700] hover:text-black">
              <Linkedin className="w-5 h-5" />
            </a>
             <a href="https://www.youtube.com/@Ag_Goldsmith" className="p-2 bg-gray-700 rounded-full hover:bg-[#FFD700] hover:text-black">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="https://www.tiktok.com/@aggoldsmith1" className="p-2 bg-gray-700 rounded-full hover:bg-[#FFD700] hover:text-black">
              <FaTiktok className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Center Section */}
        <div className="w-full lg:w-auto flex justify-center mt-6 lg:mt-0">
          <div className="flex flex-wrap justify-center gap-6 text-sm md:text-md xl:text-lg">
            <a href="/" className="hover:text-[#FFD700] transition">Home</a>
            <a href="/about" className="hover:text-[#FFD700] transition">About</a>
            {/* <a href="/course" className="hover:text-[#FFD700] transition">Course</a> */}
            <a href="/resources" className="hover:text-[#FFD700] transition">Resources</a>
            <a href="https://go.aggoldsmith.online/webinar" className="hover:text-[#FFD700] transition">Event</a>
            <a href="/community" className="hover:text-[#FFD700] transition">Community</a>
            <a href="/contact" className="hover:text-[#FFD700] transition">Contact</a>
          </div>
        </div>

        {/* Subscription Form */}
        <div className="mt-6 lg:mt-0 w-full lg:w-auto">
          <p className="text-sm md:text-md xl:text-lg mb-2">Subscribe to Ag Goldsmith</p>
          <form onSubmit={handleSubmit} className="flex flex-col space-y-2">
            <input
              type="text"
              placeholder="Enter your name"
              className="px-4 py-2 w-full text-black bg-white border border-gray-400 rounded-md focus:outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <div className="flex items-center border border-gray-400 rounded-md overflow-hidden w-full">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-2 xl:px-4 py-2 flex-grow text-black bg-white focus:outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                className="px-2 xl:px-5 py-2 bg-black text-white font-semibold hover:bg-[#FFD700] hover:text-black transition duration-300"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center text-sm text-gray-400 mt-6">© 2025</div>
    </footer>
  );
};

export default FooterMain;
