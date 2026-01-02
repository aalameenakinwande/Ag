// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import "@fontsource/roboto"; // Default weight
// import "./index.css"; // Import Tailwind styles
// // import Home from "./Component/Home/Home";
// import Navbar from "./Component/Navbar/Navbar";
// import ContactPage from "./Component/ContactPage/ContactPage";
// import CoursePage from "./Component/CoursePage/CoursePage";
// import AboutPage from "./Component/AboutPage/AboutPage";
// import FooterMain from "./Component/Footer/FooterMain";
// import NewsletterPopup from "./Component/Newsletter/NewsletterPopup";
// import Community from "./Component/Community/Community";
// import Resource from "./Component/Resources/Resource";

// function App() {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         {/* <Route path="/" exact element={<Home />} /> */}
//         <Route path="/" exact element={<CoursePage />} />
//         <Route path="/about" exact element={<AboutPage />} />
//         <Route path="/resources" exact element={<Resource />} />
//         <Route path="/community" exact element={<Community />} />
//         <Route path="/contact" exact element={<ContactPage />} />
//       </Routes>
//       <FooterMain />
      
//       {/* Newsletter Popup (Appears 8 seconds after page load) */}
//       <NewsletterPopup />
//     </Router>
//   );
// }

// export default App;


// import { useEffect } from "react";
// import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
// import "@fontsource/roboto";
// import "./index.css";
// import Navbar from "./Component/Navbar/Navbar";
// import ContactPage from "./Component/ContactPage/ContactPage";
// import CoursePage from "./Component/CoursePage/CoursePage";
// import AboutPage from "./Component/AboutPage/AboutPage";
// import FooterMain from "./Component/Footer/FooterMain";
// import NewsletterPopup from "./Component/Newsletter/NewsletterPopup";
// import Community from "./Component/Community/Community";
// import Resource from "./Component/Resources/Resource";

// // ✅ Component to handle route changes and send GA4 page_view
// function RouteChangeTracker() {
//   const location = useLocation();

//   useEffect(() => {
//     if (window.gtag) {
//       window.gtag("event", "page_view", {
//         page_path: location.pathname,
//         page_title: document.title,
//       });
//     }
//   }, [location]);

//   return null;
// }

// function App() {
//   return (
//     <Router>
//       {/* 🔄 Track route changes */}
//       <RouteChangeTracker />

//       <Navbar />
//       <Routes>
//         {/* <Route path="/" exact element={<Home />} /> */}
//         <Route path="/" exact element={<CoursePage />} />
//         <Route path="/about" exact element={<AboutPage />} />
//         <Route path="/resources" exact element={<Resource />} />
//         <Route path="/community" exact element={<Community />} />
//         <Route path="/contact" exact element={<ContactPage />} />
//       </Routes>
//       <FooterMain />
//       <NewsletterPopup />
//     </Router>
//   );
// }

// export default App;



import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./Component/Navbar/Navbar";
import Contact from "./Component/Contact/Contact";
import CoursePage from "./Component/CoursePage/CoursePage";
import AboutPage from "./Component/AboutPage/AboutPage";
import FooterMain from "./Component/Footer/FooterMain";
import NewsletterPopup from "./Component/Newsletter/NewsletterPopup";
import Community from "./Component/Community/Community";
import Resource from "./Component/Resources/Resource";
import RouteChangeTracker from "./RouteChangeTracker";
import Event from "./Component/Event/Event";
import Jumpstart from "./Component/Jumpstart/Jumpstart";

function AppContent() {
  const location = useLocation();

  // Define paths where Navbar and Footer shouldn't show
const hiddenPaths = ["/event", "/15k-call-prep"];
const hideLayout = hiddenPaths.includes(location.pathname);

  useEffect(() => {
    window.scrollTo(0, 0); // optional: scroll to top on route change
  }, [location]);

  return (
    <>
      <RouteChangeTracker />
      {!hideLayout && <Navbar />}
      <Routes>
        <Route path="/" exact element={<CoursePage />} />
        <Route path="/about" exact element={<AboutPage />} />
        <Route path="/resources" exact element={<Resource />} />
        <Route path="/community" exact element={<Community />} />
        <Route path="/contact" exact element={<Contact />} />
        <Route path="/event" exact element={<Event />} />
        <Route path="/15k-call-prep" exact element={<Jumpstart />} />
      </Routes>
      {!hideLayout && <FooterMain />}
      <NewsletterPopup />
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
