// import React from "react";
// import CourseHero from "./CourseHero";
// import CourseBreakdown from "./CourseBreakdown";
// import CourseRoadmap from "./CourseRoadmap";
// import CoursePricing from "./CoursePricing";
// import CourseFaq from "./CourseFaq";
// import HomeTestimonials from "../Home/HomeTestimonials";
// import CourseDetails from "./CourseDetails";
// import CourseLearn from "./CourseLearn";
// import CourseForWho from "./CourseForWho";
// import CourseGet from "./CourseGet";
// import ClosingCTA from "./ClosingCTA";
// import HomeHero from "../Home/HomeHero";

// const CoursePage = () => {
//   return (
//     <>
//     <HomeHero />

//       <CourseDetails />
//       <CoursePricing />

//       <CourseLearn />
// <CourseBreakdown id="course-breakdown" />
//       <CourseRoadmap />
//       <HomeTestimonials />
//       <CourseForWho />
//       <CourseGet />

//       <CourseFaq />
//       <CourseHero />

//       <ClosingCTA />
//     </>
//   );
// };

// export default CoursePage;

import { Helmet } from "react-helmet";
import CourseHero from "./CourseHero";
import CourseBreakdown from "./CourseBreakdown";
import CourseRoadmap from "./CourseRoadmap";
import CoursePricing from "./CoursePricing";
import CourseFaq from "./CourseFaq";
import HomeTestimonials from "../Home/HomeTestimonials";
import CourseDetails from "./CourseDetails";
import CourseLearn from "./CourseLearn";
import CourseForWho from "./CourseForWho";
import CourseGet from "./CourseGet";
import ClosingCTA from "./ClosingCTA";
import HomeHero from "../Home/HomeHero";
import CoursePrice from "./CoursePrice";
import CourseJumpstart from "./CourseJumpstart";
import CourseTestimonials from "./CourseTestimonials";
import CourseWebiner from "./CourseWebiner";
import CourseCommunity from "./CourseCommunity";
import CourseLocker from "./CourseLocker";
import CourseChallenge from "./CourseChallenge";
// import CourseVideo from "./CourseVideo";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Ag Goldsmith</title>

        <meta
          name="description"
          content="Enhance your dealership's performance with proven sales scripts, daily tips, and expert strategies from Ag Goldsmith. Join our 60-day transformation program to close more deals and boost your sales."
        />

        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aggoldsmith.online/" />
      </Helmet>

      <main>
        {/* Your homepage content */}
        <HomeHero />

        <CourseTestimonials />
        <CourseJumpstart />
        <CourseWebiner />
        {/* <CoursePrice /> */}

        <CourseDetails />
        <CourseLocker />


        <CoursePricing />



        <CourseChallenge />

        {/* <CourseLocker /> */}


        {/* <CourseCommunity /> */}

            <CourseFaq />
{/* 
        <CourseLearn />
        <CourseBreakdown id="course-breakdown" />
        <CourseRoadmap />
        <HomeTestimonials />
        <CourseVideo />
        <CourseForWho />
        <CourseGet />

        <CourseHero />

        <ClosingCTA /> */}
      </main>
    </>
  );
};

export default Home;
