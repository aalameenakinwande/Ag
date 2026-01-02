import React from 'react';
import { Helmet } from 'react-helmet';
import CommunityHero from './CommunityHero';

const Community = () => {
  return (
    <>
      <Helmet>
        <title>Community | Ag Goldsmith</title>
        <meta
          name="description"
          content="Connect with car sales professionals inside the Ag Goldsmith community. Share your wins, get tips, and grow your dealership sales with daily motivation and expert insights."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aggoldsmith.online/community" />
      </Helmet>

      <CommunityHero />
    </>
  );
};

export default Community;
