import { useState, useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import logo from "../assets/logo.png"; // your logo file

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed w-full z-50 bg-gradient-to-r from-blue-900 to-blue-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-4">
          <img src={logo} alt="AA4SD" className="h-14 w-auto" />
          <div className="text-white">
            <h1 className="text-lg font-bold leading-tight">
              Asia-Pacific Association
            </h1>
            <p className="text-sm text-gray-200">
              For Sports Dentistry
            </p>
          </div>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-white font-medium">
          <button onClick={() => scrollTo("home")}>Home</button>
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("membership")}>Membership</button>
          <button onClick={() => scrollTo("events")}>Events</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-white text-lg"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          <button
            onClick={() => scrollTo("contact")}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full"
          >
            Join Us
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
