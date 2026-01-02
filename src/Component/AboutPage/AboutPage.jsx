// import React from 'react'
// import AboutHero from './AboutHero'
// import AboutStory from './AboutStory'
// import AboutChoose from './AboutChoose'
// // import AboutCta from './AboutCta'
// import HomeTestimonials from '../Home/HomeTestimonials'
// import ClosingCTA from '../CoursePage/ClosingCTA'

// const AboutPage = () => {
//   return (
//    <><AboutHero /><AboutStory />
//    <AboutChoose />
//    <HomeTestimonials />
//    {/* <AboutCta /> */}
//    <ClosingCTA />
//    </>
//   )
// }

// export default AboutPage


import React from 'react';
import { Helmet } from 'react-helmet';
import AboutHero from './AboutHero';
import AboutStory from './AboutStory';
import AboutChoose from './AboutChoose';
import HomeTestimonials from '../Home/HomeTestimonials';
import ClosingCTA from '../CoursePage/ClosingCTA';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About | Car Dealership Sales Training Expert</title>
        <meta
          name="description"
          content="Discover the story behind Ag Goldsmith – a trusted leader in automotive sales training. Learn how we help car dealerships and sales reps close more deals and grow their businesses."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aggoldsmith.online/about" />
      </Helmet>

      <AboutHero />
      <AboutStory />
      <AboutChoose />
      <HomeTestimonials />
      <ClosingCTA />
    </>
  );
};

export default AboutPage;

