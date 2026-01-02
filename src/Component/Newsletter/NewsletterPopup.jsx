import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const NewsletterPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const hasSubscribed = localStorage.getItem("newsletterSubscribed");
    if (!hasSubscribed) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 8000); // Show after 8 seconds

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem("newsletterSubscribed", "true");
  };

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
          first_name: name,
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
        handleClose();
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
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 w-[90%] max-w-lg relative"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl"
            >
              &times;
            </button>

            {/* Title & Subtitle */}
            <h2 className="text-2xl font-bold text-center mt-4 text-gray-800">
              Join Our Newsletter
            </h2>
            <p className="text-gray-600 text-center mt-2 text-sm">
              Stay updated with our latest news, deals, and exclusive offers.
            </p>

            {/* Subscription Form */}
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
              placeholder="you@example.com"
                className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                className="w-full px-5 py-2 bg-black text-white font-semibold hover:bg-[#FFD700] hover:text-black transition duration-300"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Subscribe Now"}
              </button>
            </form>

            {/* Privacy Note */}
            <p className="text-xs text-gray-500 text-center mt-3">
              We respect your privacy. No spam, ever.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NewsletterPopup;
