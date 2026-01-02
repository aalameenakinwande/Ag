// import { useState, useEffect } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import { Mail, Youtube, Linkedin, Facebook, Instagram } from "lucide-react";

// const ContactPage = () => {
//   useEffect(() => {
//     AOS.init({ disable: "mobile" });
//   }, []);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//     enquiryType: "",
//     referral: "",
//     salespersonName: "",
//     salespersonEmail: "",
//   });
  

//   const handleChange = (e) => {
//     const { id, value } = e.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       [id]: value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const { name, email, message, enquiryType, referral, salespersonName, salespersonEmail } = formData;
//     const subject = "Contact Form Submission";
//     const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0AEnquiry Type: ${enquiryType}%0D%0AReferral: ${referral}%0D%0ASalesperson Name: ${salespersonName}%0D%0ASalesperson Email: ${salespersonEmail}%0D%0AMessage: ${message}`;
    

//     const mailtoLink = `mailto:aggoldsmith1@gmail.com?subject=${encodeURIComponent(
//       subject
//     )}&body=${encodeURIComponent(body)}`;
//     window.location.href = mailtoLink;
//   };

//   return (
//     <div className="bg-white/90 text-black flex items-center justify-center py-32 lg:py-44 px-4 md:px-6">
//       <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28">
//         {/* Left Section */}
//         <div
//           className="space-y-10 lg:space-y-14 tracking-wider text-center md:text-left"
//           data-aos="fade-right"
//         >
//           <h3 className="text-2xl md:text-xl xl:text-3xl font-semibold">
//             Contact Us
//           </h3>
//           <h2 className="text-xl md:text-2xl xl:text-4xl font-semibold text-[#FFD700]">
//             Get in Touch:{" "}
//             <span className="bg-gradient-to-r from-gray-800 to-black text-transparent bg-clip-text">
//               We're Here to Answer Your Questions
//             </span>
//           </h2>

//           {/* Referral Program Message */}
//           <div
//             className="bg-yellow-100 border-l-4 border-[#FFD700] p-4 rounded-md shadow-md"
//             data-aos="fade-up"
//             data-aos-delay="200"
//           >
//             <h4 className="text-lg font-semibold text-black">
//               Referral Partner Program
//             </h4>
//             <p className="text-sm text-gray-700 mt-2">
//               Are you a dealership leader? Send your salespeople to purchase AG's course and earn a commission for every successful referral. Select Referral Partner Program and fill the form to learn more or get started as a partner!
//             </p>
//           </div>

//           {/* Contact Details */}
//           <div className="mt-6 flex flex-col sm:flex-row gap-4">
//             <a
//               href="mailto:support@aggoldsmith.online"
//               className="flex items-center bg-gray-200 p-1 xl:p-3 rounded-md w-full sm:w-2/2 xl:w-1/2 hover:bg-gray-300 transition transform hover:-translate-y-1 duration-200"
//               data-aos="fade-up"
//             >
//               <div className="bg-black text-white rounded-full p-2">
//                 <Mail size={20} />
//               </div>
//               <span className="ml-2">aggoldsmith1@gmail.com</span>
//             </a>
//             <a
//               href="https://www.youtube.com/@Ag_Goldsmith"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center bg-gray-200 p-3 rounded-md w-full sm:w-1/3 hover:bg-gray-300 transition transform hover:-translate-y-1 duration-200"
//               data-aos="fade-up"
//             >
//               <div className="bg-black text-white rounded-full p-2">
//                 <Youtube size={20} />
//               </div>
//               <span className="ml-3">Youtube</span>
//             </a>
//           </div>

//           {/* Social Media Links */}
//           <div className="mt-6 flex flex-col sm:flex-row gap-4">
//             <a
//               href="https://www.linkedin.com/in/ag-goldsmith-03828327/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center bg-gray-200 p-3 rounded-md w-full sm:w-1/3 hover:bg-gray-300 transition transform hover:-translate-y-1 duration-200"
//               data-aos="fade-up"
//             >
//               <div className="bg-black text-white rounded-full p-2">
//                 <Linkedin size={20} />
//               </div>
//               <span className="ml-3">LinkedIn</span>
//             </a>
//             <a
//               href="https://web.facebook.com/agpart2"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center bg-gray-200 p-3 rounded-md w-full sm:w-1/3 hover:bg-gray-300 transition transform hover:-translate-y-1 duration-200"
//               data-aos="fade-up"
//               data-aos-delay="200"
//             >
//               <div className="bg-black text-white rounded-full p-2">
//                 <Facebook size={20} />
//               </div>
//               <span className="ml-3">Facebook</span>
//             </a>
//             <a
//               href="https://www.instagram.com/agpart2/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center bg-gray-200 p-3 rounded-md w-full sm:w-1/3 hover:bg-gray-300 transition transform hover:-translate-y-1 duration-200"
//               data-aos="fade-up"
//               data-aos-delay="400"
//             >
//               <div className="bg-black text-white rounded-full p-2">
//                 <Instagram size={20} />
//               </div>
//               <span className="ml-3">Instagram</span>
//             </a>
//           </div>
//         </div>

//         {/* Right Section - Contact Form */}
//         <div
//           className="bg-gray-100 p-6 md:p-8 rounded-lg shadow-lg text-sm md:text-md"
//           data-aos="fade-left"
//         >
//           <h3 className="text-xl md:text-2xl font-semibold mb-4 text-gray-900">
//             Get in Touch
//           </h3>
//           <p className="text-gray-600 mb-6">You can reach us anytime</p>
//           <form className="space-y-4" onSubmit={handleSubmit}>
//   <input
//     type="text"
//     id="name"
//     value={formData.name}
//     onChange={handleChange}
//     placeholder="Full Name"
//     className="w-full p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
//     data-aos="fade-up"
//   />
//   <input
//     type="email"
//     id="email"
//     value={formData.email}
//     onChange={handleChange}
//     placeholder="Email"
//     className="w-full p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
//     data-aos="fade-up"
//     data-aos-delay="200"
//   />
//   <select
//     id="enquiryType"
//     value={formData.enquiryType}
//     onChange={handleChange}
//     className="w-full p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
//     data-aos="fade-up"
//     data-aos-delay="300"
//   >
//     <option value="">Select Enquiry Type</option>
//     <option value="1-on-1 Coaching Call">1-on-1 Coaching Call</option>
//     <option value="Course">Course</option>
//     <option value="Referral Partner Program">Referral Partner Program</option>
//     <option value="Others">Others</option>
//   </select>

//   {/* Conditional Fields for Referral Partner */}
//   {formData.enquiryType === "Referral Partner Program" && (
//     <>
//       <input
//         type="text"
//         id="salespersonName"
//         value={formData.salespersonName}
//         onChange={handleChange}
//         placeholder="Salesperson's Name"
//         className="w-full p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
//         data-aos="fade-up"
//         data-aos-delay="350"
//       />
//       <input
//         type="email"
//         id="salespersonEmail"
//         value={formData.salespersonEmail}
//         onChange={handleChange}
//         placeholder="Salesperson's Email"
//         className="w-full p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
//         data-aos="fade-up"
//         data-aos-delay="400"
//       />
//     </>
//   )}


//   <textarea
//     id="message"
//     value={formData.message}
//     onChange={handleChange}
//     placeholder="Your Message"
//     rows="4"
//     className="w-full p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
//     data-aos="fade-up"
//     data-aos-delay="500"
//   ></textarea>
//   <button
//     type="submit"
//     className="w-full bg-black hover:bg-[#FFD700] hover:text-black text-white font-semibold py-3 rounded-md transition transform hover:-translate-y-1 duration-200"
//     data-aos="fade-up"
//     data-aos-delay="600"
//   >
//     Submit
//   </button>
// </form>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default ContactPage;


import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Mail, Youtube, Linkedin } from "lucide-react";
import { FaTiktok } from "react-icons/fa";


const ContactPage = () => {
  useEffect(() => {
    AOS.init({ disable: "mobile" });
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    enquiryType: "",
    referral: "",
    salespersonName: "",
    salespersonEmail: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message, enquiryType, referral, salespersonName, salespersonEmail } = formData;
    const subject = "Contact Form Submission";
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0AEnquiry Type: ${enquiryType}%0D%0AReferral: ${referral}%0D%0ASalesperson Name: ${salespersonName}%0D%0ASalesperson Email: ${salespersonEmail}%0D%0AMessage: ${message}`;
    const mailtoLink = `mailto:aggoldsmith1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="bg-white/90 text-black flex items-center justify-center py-32 lg:py-44 px-4 md:px-6">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28">
        {/* Left Section */}
        <div className="space-y-10 lg:space-y-14 tracking-wider text-center md:text-left" data-aos="fade-right">
          <h3 className="text-2xl md:text-xl xl:text-3xl font-semibold">Contact Us</h3>
          <h2 className="text-xl md:text-2xl xl:text-4xl font-semibold text-[#BD9A35]">
            Get in Touch:{" "}
            <span className="bg-gradient-to-r from-gray-800 to-black text-transparent bg-clip-text">
              We're Here to Answer Your Questions
            </span>
          </h2>

          {/* Referral Program Message */}
          <div className="bg-yellow-100 border-l-4 border-[#FFD700] p-4 rounded-md shadow-md" data-aos="fade-up" data-aos-delay="200">
            <h4 className="text-lg font-semibold text-black">Referral Partner Program</h4>
            <p className="text-sm text-gray-700 mt-2">
              Are you a dealership leader? Send your salespeople to purchase AG's course and earn a commission for every successful referral. Select Referral Partner Program and fill the form to learn more or get started as a partner!
            </p>
          </div>

          {/* Contact Info */}
        <div className="mt-6 grid sm:grid-cols-2 gap-4">
  <a
    href="mailto:team@eliteautosalesacademy.com"
    className="flex items-center bg-gray-200 p-3 rounded-md hover:bg-gray-300 transition transform hover:-translate-y-1 duration-200 overflow-hidden break-words"
    data-aos="fade-up"
  >
    <div className="bg-black text-white rounded-full p-2 shrink-0">
      <Mail size={20} />
    </div>
    <span className="ml-0 lg:ml-3 break-all">
      team@eliteautosalesacademy.com
    </span>
  </a>

  <a
    href="https://www.youtube.com/@Ag_Goldsmith"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center bg-gray-200 p-3 rounded-md hover:bg-gray-300 transition transform hover:-translate-y-1 duration-200"
    data-aos="fade-up"
    data-aos-delay="100"
  >
    <div className="bg-black text-white rounded-full p-2 shrink-0">
      <Youtube size={20} />
    </div>
    <span className="ml-3">YouTube</span>
  </a>

  <a
    href="https://www.linkedin.com/in/ag-goldsmith-03828327/"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center bg-gray-200 p-3 rounded-md hover:bg-gray-300 transition transform hover:-translate-y-1 duration-200"
    data-aos="fade-up"
    data-aos-delay="200"
  >
    <div className="bg-black text-white rounded-full p-2 shrink-0">
      <Linkedin size={20} />
    </div>
    <span className="ml-3">LinkedIn</span>
  </a>

  <a
    href="https://www.tiktok.com/@aggoldsmith1"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center bg-gray-200 p-3 rounded-md hover:bg-gray-300 transition transform hover:-translate-y-1 duration-200"
    data-aos="fade-up"
    data-aos-delay="200"
  >
    <div className="bg-black text-white rounded-full p-2 shrink-0">
      <FaTiktok size={20} />
    </div>
    <span className="ml-3">TikTok</span>
  </a>
</div>

        </div>

        {/* Right Section - Contact Form */}
        <div className="bg-gray-100 p-6 md:p-8 rounded-lg shadow-lg text-sm md:text-md" data-aos="fade-left">
          <h3 className="text-xl md:text-2xl font-semibold mb-4 text-gray-900">Get in Touch</h3>
          <p className="text-gray-600 mb-6">You can reach us anytime</p>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              data-aos="fade-up"
            />
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              data-aos="fade-up"
              data-aos-delay="200"
            />
            <select
              id="enquiryType"
              value={formData.enquiryType}
              onChange={handleChange}
              className="w-full p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <option value="">Select Enquiry Type</option>
              <option value="1-on-1 Coaching Call">1-on-1 Coaching Call</option>
              <option value="Course">Course</option>
              <option value="Referral Partner Program">Referral Partner Program</option>
              <option value="Others">Others</option>
            </select>

            {formData.enquiryType === "Referral Partner Program" && (
              <>
                <input
                  type="text"
                  id="salespersonName"
                  value={formData.salespersonName}
                  onChange={handleChange}
                  placeholder="Salesperson's Name"
                  className="w-full p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                  data-aos="fade-up"
                  data-aos-delay="350"
                />
                <input
                  type="email"
                  id="salespersonEmail"
                  value={formData.salespersonEmail}
                  onChange={handleChange}
                  placeholder="Salesperson's Email"
                  className="w-full p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                  data-aos="fade-up"
                  data-aos-delay="400"
                />
              </>
            )}

            <textarea
              id="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows="4"
              className="w-full p-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              data-aos="fade-up"
              data-aos-delay="500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-black hover:bg-[#FFD700] hover:text-black text-white font-semibold py-3 rounded-md transition transform hover:-translate-y-1 duration-200"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
