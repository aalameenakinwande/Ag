import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X, Calendar } from "lucide-react";
import Logo from "../../Images/Logo/logo.png"; // Ensure the correct path

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.1) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Determine the text color based on the route
  const isDarkBackground = location.pathname === "/" || location.pathname === "/contact" ? false : true;
  

  return (
    <nav
    className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white shadow-md"

    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex justify-between items-center h-20">
        {/* Logo + Text */}
             {/* Logo + Text */}
        <a href="/" className="flex items-center">
  <img src={Logo} alt="Ag Goldsmith Logo" className="h-20" />
</a>

        {/* Desktop Menu */}
        <ul
          className={`hidden lg:flex space-x-10 text-sm xl:text-lg font-medium transition-colors duration-300 text-black
          }`}
        >
          {[
            { name: "Home", link: "/" },
            { name: "About", link: "/about" },
            { name: "Resources", link: "/resources" },
            { name: "Community", link: "/community" },
            { name: "Event", link: "https://go.aggoldsmith.online/webinar" },
            { name: "Contact", link: "/contact" },
          ].map((item, index) => (
            <li key={index} className="relative group">
              <a href={item.link} className="hover:text-[#FFD700] transition">
                {item.name}
              </a>
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#FFD700] transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
  href="https://links.aggoldsmith.online/widget/form/kDZiaM1nirJiz0rvU1zi?notrack=true"
  target="_blank"
  rel="noopener noreferrer"
  className="hidden lg:inline-flex items-center border px-8 py-3 rounded-xl text-sm 2xl:text-lg font-semibold shadow-lg bg-[#BD9A35] text-black  hover:scale-105 transition duration-300"
>
  <Calendar className="w-5 h-5 mr-2" />
Apply To See If You Qualify</a>



        {/* Mobile Menu Button */}
        <button
          className={`lg:hidden flex items-center transition-colors duration-300 text-black`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <>
              <X size={20} />
              <span className="text-sm font-medium ml-1">CLOSE</span>
            </>
          ) : (
            <>
              <Menu size={20} />
              <span className="text-sm font-medium ml-1">MENU</span>
            </>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
  className={`lg:hidden fixed top-20 right-0 h-96 w-full bg-black shadow-lg transform ${
    menuOpen ? "translate-x-0" : "translate-x-full"
  } transition-transform duration-300 ease-in-out ${
    isDarkBackground ? "text-white" : "text-black"
  }`}
>

        <div className="p-6 flex flex-col space-y-10 font-semibold bg-white text-center text-black text-lg">
        {[
            { name: "Home", link: "/" },
            { name: "About", link: "/about" },
            { name: "Resources", link: "/resources" },
             { name: "Event", link: "https://go.aggoldsmith.online/webinar" },
            { name: "Community", link: "/community" },
            { name: "Contact", link: "/contact" },
          ].map((item, index) => (
            <a key={index} href={item.link} className="hover:text-[#FFD700]">
              {item.name}
            </a>
          ))}

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSf0tYIgUrDjSGTTlG1-GqjoqVxpTFbc1Dj-Bs9PNbFFS4SI6g/viewform"          target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center bg-black border text-white px-6 py-3 rounded-xl text-lg font-semibold shadow-lg hover:scale-105 transition"
          >
            <Calendar className="w-5 h-5 mr-2" />
Apply To See If You Qualify        </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
