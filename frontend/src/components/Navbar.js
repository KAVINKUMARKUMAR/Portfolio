import React, { useState, useEffect,useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ThemeContext } from "./ThemeContext";

const navOptions = [
  { name: "Home", path: "/" },
  { name: "About", path: "/MainAbout" },
  { name: "Work", path: "/work" },
  { name: "Book a Call", path: "/book-call" },
];

function Navbar({ openSlidingCard }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    // Read from localStorage if exists, otherwise default to false
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) return saved === "true";
    return false;
  });

  // Initialize darkMode from localStorage or set to false by default

  const activePath = location.pathname;
  const active =
    navOptions.find((option) => option.path === activePath)?.name ||
    navOptions[0].name;

  // Sync body class and localStorage when darkMode changes
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      document.body.classList.remove("light-mode");
    } else {
      document.body.classList.add("light-mode");
      document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const handleNavClick = (name, path) => {
    if (name === "Book a Call") {
      openSlidingCard?.();
      setIsOpen(false);
      // Prevent navigation to /book-call route if you want to keep modal only
    } else {
      navigate(path);
      setIsOpen(false);
    }
  };


  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo" onClick={() => handleNavClick("Home", "/")}>
        <img src="/logo192.png" alt="Logo" />
      </div>

      {/* Nav Links */}
      <ul id="nav-options" className={isOpen ? "open" : ""}>
        {navOptions.map(({ name, path }) => {
          const isActive = active === name;
          return (
            <li
              key={name}
              onClick={() => handleNavClick(name, path)}
              className={isActive ? "active" : ""}
            >
              {name}
            </li>
          );
        })}
      </ul>

      {/* Right controls: Theme toggle and hamburger */}
      <div className="controls">
        <button
          id="hamburger-btn"
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Styles */}
      <style>{`
        /* Base navbar */
        :root {
          --bg-color: #ffffff;
          --text-color: #000000;
          --nav-bg: rgba(0, 0, 0, 0.1);
          --nav-active-bg: rgba(97, 97, 97, 0.3);
          --nav-active-text: #000000;
        }
        .navbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 24px;
          backdrop-filter: blur(10px);
          background-color: transparent;
          position: sticky;
          top: 0;
          z-index: 1000;
          flex-wrap: wrap;
          color: var(--text-color);
          transition: background-color 0.3s ease, color 0.3s ease;
        }
        .navbar-logo img {
          height: 36px;
          cursor: pointer;
        }
        ul#nav-options {
          display: flex;
          gap: 16px;
          list-style: none;
          margin: 0;
          padding: 5px 6px;
          flex: 1 1 auto;
          justify-content: center;
          border-radius: 30px;
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          user-select: none;
          max-width: 350px;
          background-color: var(--nav-bg);
          transition: background-color 0.3s ease;
        }
        ul#nav-options li {
          cursor: pointer;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 14px;
          color: var(--text-color);
          background-color: transparent;
          transition: background-color 0.3s ease, color 0.3s ease;
          user-select: none;
        }
        ul#nav-options li.active {
          background-color: var(--nav-active-bg);
          color: var(--nav-active-text);
        }

        /* Controls */
        .controls {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        #hamburger-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 28px;
          user-select: none;
          display: none;
          color: var(--text-color);
          transition: color 0.3s ease;
        }

        /* Media Queries */

        /* Mobile styles */
        @media (max-width: 767px) {
          #hamburger-btn {
            display: block;
          }
          ul#nav-options {
            position: absolute;
            top: 60px;
            right: 20px;
            flex-direction: column !important;
            display: none;
            width: 180px;
            background-color: rgba(0, 0, 0, 1);
            border-radius: 10px;
            padding: 10px 0;
            max-width: unset;
            --nav-bg: rgba(0,0,0,0.7);
          }
          ul#nav-options.open {
            display: flex !important;
          }
          ul#nav-options li {
            text-align: center;
            padding: 12px 0 !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.2);
            color: white !important;
          }
          ul#nav-options li:last-child {
            border-bottom: none !important;
          }
          .controls {
            gap: 6px;
          }
        }

        /* Desktop styles */
        @media (min-width: 600px) {
          #hamburger-btn {
            display: none;
          }
          ul#nav-options {
            background-color: var(--nav-bg);
            color: var(--text-color);
            transition: background-color 0.3s, color 0.3s;
          }
          ul#nav-options li {
            color: var(--text-color);
          }
          ul#nav-options li.active {
            background-color: var(--nav-active-bg);
            color: var(--nav-active-text);
          }

        }

        /* Light mode variables */
        body.light-mode {
          --bg-color: #ffffff;
          --text-color: #000000;
          --nav-bg: rgba(0, 0, 0, 0.1);
          --nav-active-bg: rgba(97, 97, 97, 0.3);
          --nav-active-text: #000000;
          background-color: var(--bg-color);
          color: var(--text-color);
        }

        body.dark-mode {
          --bg-color: #121212;
          --text-color: #ffffff;
          --nav-bg: rgba(124, 124, 124, 1);
          --nav-active-bg: rgba(60, 60, 60, 0.7);
          --nav-active-text: #ffffff;
          background-color: var(--bg-color);
          color: var(--text-color);
        }
      `}</style>
    </nav>
  );
}

export default Navbar;
