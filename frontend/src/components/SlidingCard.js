import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import linkedinLogo from '../assets/icons/linkedin.png';
import github from '../assets/icons/social.png';
import instagram from '../assets/icons/icons8-instagram-circle-120.png';
import mail from '../assets/icons/icons8-message-100.png';
import book from '../assets/icons/open-book.png';
import './SlidingCard.css';

function SlidingCard({ onClose }) {
  const [selectedTab, setSelectedTab] = useState('quickConnect');
  const [animateIn, setAnimateIn] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const gitEmail = 'kavinkumar2112202@gmail.com';
  // Use localStorage for theme and respect user choice
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) return saved === "true";
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Effect: apply dark or light theme when darkMode changes
  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    document.body.classList.toggle('light-mode', !darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Animation (unchanged)
  useEffect(() => {
    setAnimateIn(true);
  }, []);

  // Auto close success message (unchanged)
  useEffect(() => {
    if (showSuccess) {
      const id = setTimeout(() => {
        setAnimateIn(false);
        setTimeout(onClose, 400);
      }, 2500);
      return () => clearTimeout(id);
    }
  }, [showSuccess, onClose]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      alert('Please fill all fields');
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/messages/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        form.reset();
        setShowSuccess(true);
      } else {
        const errorData = await response.json();
        alert("Error: " + JSON.stringify(errorData));
      }
    } catch (error) {
      alert("Failed to send message. Try again later.");
      console.error("Error:", error);
    }
  };

  const handleClose = () => {
    setAnimateIn(false);
    setTimeout(() => {
      onClose();
    }, 400);
  };

  const logos = [
    { id: 1, imgSrc: linkedinLogo, link: 'https://www.linkedin.com/in/kavinkumar-k-b36a90313/', alt: 'LinkedIn' },
    { id: 2, imgSrc: github, link: 'https://github.com/KAVINKUMARKUMAR', alt: 'GitHub' },
    { id: 3, imgSrc: instagram, link: 'https://www.example3.com', alt: 'Instagram' },
  ];

  // Optional: Theme toggle UI for the user
  // Place this inside your JSX where you want the theme toggle switch:
  // <label>
  //   <input
  //     type="checkbox"
  //     checked={darkMode}
  //     onChange={() => setDarkMode((prev) => !prev)}
  //   /> Dark mode
  // </label>

  return (
    <div role="dialog" aria-modal="true" className="overlay" onClick={handleClose}>
      <div className={`cards ${animateIn ? 'slide-in' : 'slide-out'}`} onClick={e => e.stopPropagation()}>
        {/* Optional: insert theme toggle here if you want */}
        {/* <input type="checkbox" checked={darkMode} onChange={() => setDarkMode((prev) => !prev)} /> */}
        {showSuccess ? (
          <div className="success-card-appear">
            <div className="tick-animation">
              <svg width="56" height="56" viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="27" fill="#e7ffe7" stroke="#1abc1a" strokeWidth="2" />
                <path
                  d="M15 29L25 39L41 21"
                  fill="none"
                  stroke="#1abc1a"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ strokeDasharray: 40, strokeDashoffset: 40, animation: 'dash 0.8s ease forwards' }}
                />
                <style>{`
                  @keyframes dash {
                    to { stroke-dashoffset: 0; }
                  }
                `}</style>
              </svg>
            </div>
            <h2 className="success-message">Your message is sent!</h2>
            <div className="success-sub">We will reach you. Thank you.</div>
            <button className="close-btn" onClick={handleClose}>
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="top-logos">
              {logos.map(({ id, imgSrc, link, alt }) => (
                <a
                  key={id}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-circle"
                  title={`Go to ${alt}`}
                  aria-label={`Navigate to ${alt}`}
                >
                  <img src={imgSrc} alt={alt} />
                </a>
              ))}
            </div>

            <div className="tab-selector">
              {['quickConnect', 'fillForm'].map(tab => (
                <div
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`tab-option ${selectedTab === tab ? 'selected' : ''}`}
                >
                  {tab === 'quickConnect' ? 'Quick connect' : 'Fill a form'}
                </div>
              ))}
            </div>

            {selectedTab === 'quickConnect' ? (
              <div className="quick-connect-cards">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${gitEmail}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="email-card"
                >
                  <div className="email-card-header">
                    <div className="email-image-wrapper">
                        <img style={{ width: '22px', height: '23px',objectFit:'cover',}} src={mail} alt="Email Logo" />
                      </div>
                      <span style={{ marginLeft: "8px" }}>Email</span>
                    </div>
                  <div>{gitEmail}</div>
                  <div className="additional-card-body">Send me an email directly</div>
                </a>

                <Link className="email-card" to="/book">
                  <div className="additional-card-title">
                    <div className="book-image-wrapper">
                      <img style={{ width: '26px', height: '18px',objectFit:'cover',}} src={book} alt="Book Icon" />
                    </div>
                    <span style={{ marginLeft: "8px" }}>Book</span>
                  </div>
                  <div>Schedule a time slot</div>
                  <div className="additional-card-body">Book a call on my calendar</div>
                </Link>
                <button className="close-btn" onClick={handleClose}>
                  Close
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSendMessage}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input id="name" name="name" type="text" required placeholder="Enter your name" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" required placeholder="Enter your email" />
                  </div>
                </div>
                <div className="form-group full-width">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={5} required placeholder="Enter your message" />
                </div>
                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default SlidingCard;
