import React from "react";
import JumpstartFaq from "./JumpstartFaq";
import JumpstartChecklist from "./JumpstartChecklist";
import JumpstartSuccess from "./JumpstartSuccess";
import JumpstartHero from "./JumpstartHero";
import { Helmet } from "react-helmet";

const Jumpstart = () => {
  return (
    <>


   <Helmet>
        <title>15K Jumpstart Call</title>

        <meta
          name="description"
          content="Your 15K Jumpstart Call"
        />

        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aggoldsmith.online/15k-call-prep" />
      </Helmet>

      <main>

      <JumpstartHero />
      <JumpstartChecklist />
      <JumpstartSuccess />
      <JumpstartFaq />
            </main>

    </>
  );
};

export default Jumpstart;
