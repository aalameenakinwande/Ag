import React from 'react';
import { Helmet } from 'react-helmet';
import LeadMagnet from './LeadMagnet';

const Resource = () => {
  return (
    <>
      <Helmet>
        <title>Resources | Ag Goldsmith</title>
        <meta
          name="description"
          content="Download free sales scripts, templates, and tools to boost your car dealership's performance. Resources designed by Ag Goldsmith to help you close more deals."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aggoldsmith.online/resources" />
      </Helmet>

      <LeadMagnet />
    </>
  );
};

export default Resource;
