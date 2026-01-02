import React from "react";
import EventsHero from "./EventsHero";
import EventsFaq from "./EventsFaq";
import EventInfo from "./EventInfo";
import EventInvestor from "./EventInvestor";
import EventGustav from "./EventGustav";
import EventLearn from "./EventLearn";
import EventBanner from "./EventBanner";
import EventCtaThree from "./EventCtaThree";
import EventGet from "./EventGet";
import EventTestimonials from "./EventTestimonials";

const Event = () => {
  return (
    <>
      <EventBanner />
      <EventsHero />

      <EventInvestor />
      <EventLearn />

      <EventGustav />

      <EventInfo />

      <EventGet />
      <EventTestimonials />
      <EventsFaq />
      <EventCtaThree />
    </>
  );
};

export default Event;