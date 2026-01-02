import { useState } from "react";
import axios from "axios";


import WorkbookPDF from "../../document/3-Day-5-Car Challenge-Workbook-AG Goldsmith.pdf";
import GuidePDF from "../../document/Pain–Vision–Fit-Close-Guide -by-AG Goldsmith.pdf";
import PlaybookDoc from "../../document/AG_7_day_Jumpstart.pdf";
import ScriptDoc from "../../document/Elite_Car_Sales_Playbook.pdf";
import communityImage from '../../Images/AboutImages/CourseHero.jpg'
import guideImage from '../../Images/AboutImages/Workook1.png'
import workbookImage from '../../Images/AboutImages/WorkBook2.png'
import PlaybookCover from "../../Images/CourseImages/new.png";
import ScriptCover from "../../Images/LeadMagnetImages/Playbook.png";

const LeadMagnetWithModal = () => {
  const [showModal, setShowModal] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const apiKey = "nwxz_brR9nZ5sjOegxHWHQ";

  const formIds = {
    workbook: "7828608",
    guide: "7828608",
    community: "7828608",
    teaser: "7828608",
  };

  const downloadLinks = {
    workbook: WorkbookPDF,
    guide: GuidePDF,
    playbook: PlaybookDoc,
    script: ScriptDoc,

  };

  const teaserVideoLink =
    "https://res.cloudinary.com/deofmlywm/video/upload/v1761900527/324148d4-f69f-4a85-819b-ce28ea9875a0_aedkmm.mov";

  const handleSubmit = async (e, formId, resourceKey) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        `https://api.convertkit.com/v3/forms/${formId}/subscribe`,
        {
          api_key: apiKey,
          email,
          first_name: name,
        }
      );

      if (response.data.subscription) {
        setFormSubmitted(true);
        setName("");
        setEmail("");

        setTimeout(() => {
          if (resourceKey === "community") {
            window.open("https://www.skool.com/eliteautosalesacademy", "_blank");
          } else if (resourceKey === "teaser") {
            window.open(teaserVideoLink, "_blank");
          } else {
            const link = document.createElement("a");
            link.href = downloadLinks[resourceKey];
            link.download = "AG_Free_Resource.pdf";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }
          setShowModal(null);
          setFormSubmitted(false);
        }, 1500);
      } else {
        alert("Subscription failed. Try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const resources = [
    {
      id: "workbook",
      title: "3 Day 5 Car Challenge Workbook",
      type: "Workbook",
      color: "text-blue-400",
      image: workbookImage,
      description:
        "The action plan used in AG’s live challenge to help reps move from 2 deals a week to 5 in just 3 days. Includes mindset reset and daily action checklist.",
      button: "Unlock Workbook",
    },
    {
      id: "guide",
      title: "Pain–Vision–Fit Close Guide",
      type: "Guide",
      color: "text-yellow-400",
      image: guideImage,
      description:
        "A concise e-guide breaking down AG’s signature closing framework with emotional connection and real-world dealership examples.",
      button: "Unlock Guide",
    },
        {
      id: "playbook",
      title: "7-Day Jumpstart Plan for New Car Salespeople Playbook",
      type: "playbook",
      color: "text-blue-400",
      image: PlaybookCover,
      description:
        "The action plan used in AG’s live challenge to help reps move from 2 deals a week to 5 in just 3 days. Includes mindset reset and daily action checklist.",
      button: "Unlock Playbook",
    },
    {
      id: "script",
      title: "Elite Car Sales Script",
      type: "script",
      color: "text-yellow-400",
      image: ScriptCover,
      description:
        "A concise e-guide breaking down AG’s signature closing framework with emotional connection and real-world dealership examples.",
      button: "Unlock Script",
    },
    {
      id: "community",
      title: "Locker Room Access (Community)",
      type: "Community",
      color: "text-white",
      image: communityImage,
      description:
        "Join the private Skool community where motivated car sales pros train, role play, and share wins.",
      button: "Join Community",
    },
  ];

  const teaserVideo = {
    id: "teaser",
    title: "What Salespeople Are Saying About the 15K Blueprint",
    description:
      "Listen to Marco’s testimony on how he moved from Struggling to Elite closer, using my closing strategy and teachings.",
  };

  return (
    <section className="bg-black text-white py-32 px-6">
      <div className="max-w-7xl mx-auto mb-14 text-center">
        <h2 className="text-xl sm:text-5xl font-bold tracking-tight">
          Workbooks, Guides & Community Access
        </h2>
        <p className="text-gray-400 text-sm lg:text-lg mt-4 max-w-2xl mx-auto">
          Unlock AG’s proven resources to sell smarter, faster, and with more confidence.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {resources.map((item) => (
          <div
            key={item.id}
            className="bg-gradient-to-br from-[#1a1a1a] to-[#111] rounded-2xl shadow-xl p-5 flex flex-col justify-between hover:scale-[1.03] transition-transform"
          >
            <img
              src={item.image}
              alt={item.title}
              className="rounded-lg object-contain w-full h-72 mb-4"
            />
            <div>
              <p className={`text-sm uppercase font-semibold tracking-wide ${item.color}`}>
                {item.type}
              </p>
              <h3 className="text-xl font-bold mt-1 mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{item.description}</p>
              <button
                onClick={() => setShowModal(item.id)}
                className="bg-yellow-400 text-black py-2 px-5 rounded-lg font-semibold text-sm hover:scale-105 transition"
              >
                {item.button}
              </button>
            </div>
          </div>
        ))}

        {/* TEASER VIDEO CARD — Now with autoplay video and NO button */}
        <div
          key={teaserVideo.id}
          className="bg-gradient-to-br from-[#1a1a1a] to-[#111] rounded-2xl shadow-xl p-5 hover:scale-[1.03] transition-transform"
        >
         <video
  src={teaserVideoLink}
  autoPlay
  loop
  muted
  playsInline
  controls
  className="rounded-lg w-full h-72 object-contain mb-4"
/>


          <p className="text-sm text-yellow-400 uppercase font-semibold tracking-wide">
            Video
          </p>

          <h3 className="text-xl font-bold mt-1 mb-2">{teaserVideo.title}</h3>

          <p className="text-gray-400 text-sm mb-4">{teaserVideo.description}</p>

          {/* Button removed completely */}
        </div>
      </div>

      {/* Modal remains unchanged */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white text-black rounded-2xl max-w-md w-full p-6 relative">
            <button
              className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-black"
              onClick={() => setShowModal(null)}
            >
              &times;
            </button>

       <h2 className="text-2xl font-bold mb-4 text-center">
  {showModal === "workbook"
    ? "Unlock the 3 Day 5 Car Challenge Workbook"
    : showModal === "guide"
    ? "Unlock the Pain–Vision–Fit Close Guide"
    : showModal === "playbook"
    ? "7-Day Jumpstart Plan for New Car Salespeople Playbook"
    : showModal === "script"
    ? "Elite Car Sales Script"
    : showModal === "community"
    ? "Join the Locker Room Community"
    : "Watch the 15K Blueprint Teaser"}
</h2>


            {!formSubmitted ? (
              <form
                onSubmit={(e) =>
                  handleSubmit(e, formIds[showModal] || "7828608", showModal)
                }
                className="space-y-4"
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg"
                />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-yellow-400 text-black py-3 rounded-lg font-bold hover:scale-105 transition-transform"
                >
                  {loading ? "Submitting..." : "Submit & Unlock"}
                </button>
              </form>
            ) : (
              <div className="text-green-600 text-center font-medium py-4">
                Thank you! Your resource will open shortly.
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default LeadMagnetWithModal;
