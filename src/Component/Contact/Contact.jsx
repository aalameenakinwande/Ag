import { Helmet } from 'react-helmet';
import ContactPage from './ContactPage';



const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contact - AG Goldsmith</title>

              <meta name="description" content="Get in touch with AG Goldsmith, your trusted car scales dealership. Reach out for inquiries, referrals, and more." />

        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aggoldsmith.online/contact" />
      </Helmet>

         <ContactPage />

    </>
  );
};

export default Contact;
