
import React from "react";

const EventBanner = () => {
  return (
    <div className="bg-black text-[#FFD700] px-6 md:px-20 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between flex-col md:flex-row gap-3">
        <p className="uppercase tracking-widest text-sm text-center md:text-left">
          LIVE Zoom Webinar | Tuesday, July 8  | Duration: 1h | Time: 7:15pm - 8:15pm EST.
        </p>
        <button
  className="bg-[#FFD700] text-[#181349] font-semibold text-lg md:text-base px-6 py-2 hover:scale-105 transition duration-300"
  onClick={() => window.open("https://us06web.zoom.us/meeting/register/d3TjzAhMTfSHNtIh_AJ5yg", "_blank")}
>
 Reserve Your Spot Now!
</button>

    {/* <button
  className="bg-[#FFD700] text-[#181349] font-semibold text-sm md:text-base px-6 py-2 hover:scale-105 transition duration-300"
  onClick={() => window.open("/", "_self")}
>
 Reserve Your Spot Now!
</button> */}

      </div>
    </div>
  );
};

export default EventBanner;
