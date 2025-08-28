import React, { useRef, useEffect, useState } from 'react';
import Navbar from './Navbar';
import profilePhoto from '../assets/profile/mr_shaarp_-20241223-0001.jpg';
import './HomePage.css';
import linkedinLogo from '../assets/icons/linkedin.png';
import github from '../assets/icons/social.png';
import mail from '../assets/icons/mail.png';
import book from '../assets/icons/open-book.png';
import AOS from 'aos';
import 'aos/dist/aos.css';
import AboutMe from './AboutMe';
import FeaturedCase from './FeaturedCase';
import MySkill from './MySkill';
import KnowAboutMe from './KnowAbout';
import Connect from './ConnectContact'
import Footer from './Footer';
import SlidingCard from './SlidingCard';

function HomePage() {
  const videoRef = useRef(null);
  const [isCardVisible, setIsCardVisible] = useState(false);
  const [isPageBlurred, setIsPageBlurred] = useState(false);
  const gitlinkText = "https://github.com/yourusername"; // Change to your actual git link


  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 800,   // animation duration in ms
      easing: 'ease-in-out',
      once: true       // whether animation should happen only once - while scrolling down
    });
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.3; // Slow down video speed
    }
  }, []);

  // Copy git link text to clipboard and show blur + card
  const onGitLogoClick = () => {
    navigator.clipboard.writeText(gitlinkText);
    setIsPageBlurred(true);
    setIsCardVisible(true);
  };

  // Close the card and remove page blur
  const onCloseCard = () => {
    setIsCardVisible(false);
    setTimeout(() => setIsPageBlurred(false), 400); // match animation duration
  };
  const openSlidingCard = () => {
    setIsCardVisible(true);
    setIsPageBlurred(true);
  };

  // Function to close the modal and remove blur
  const closeSlidingCard = () => {
    setIsCardVisible(false);
    setTimeout(() => {
      setIsPageBlurred(false);
    }, 400); // match modal animation duration
  };

  return (
    <>
      <div className={`content-wrapper ${isPageBlurred ? 'blurred' : ''}`}>
        <Navbar openSlidingCard={openSlidingCard} />
          {/* <source src={`${process.env.PUBLIC_URL}/videos/10130349-hd_1920_1080_30fps.mp4`} type="video/mp4" /> */}

        {/* Content Section: Center Left with photo and text */}
        <div className="main-content">
          {/* Left Photo Section with angled curvy shape on right */}
          <div
            className="photo-section"
            data-aos="fade-right"
            style={{ backgroundImage: `url(${profilePhoto})` }}
          >
            <svg width="0" height="0" className="svg-clip">
              <defs>
                <clipPath id="curvyClip" clipPathUnits="objectBoundingBox">
                  <path d="
                    M0,0 
                    L0.85,0 
                    C0.95,0 1,0.2 1,0.5 
                    C1,0.8 0.95,1 0.85,1 
                    L0,1 
                    Z" />
                </clipPath>
              </defs>
            </svg>
          </div>

          {/* Right Text Section */}
          <div className="text-section" data-aos="fade-left">
            <h1 className="big-title" data-aos="zoom-in" data-aos-delay="200">
              Python{' '}
              <span className="yellow-text">Full Stack Developer</span>
            </h1>

            <p className="gradient-text" data-aos="fade-up" data-aos-delay="400">
              Passionate full stack developer with experience in creating scalable and user-friendly web applications. Focused on building efficient solutions, continuous learning, and contributing effectively to dynamic development environments.
            </p>
            <div
              className="connect-container"
              data-aos="zoom-in"
              data-aos-delay="600"
              style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: '25px',
              width: '168px',
              cursor: 'pointer',
              userSelect: 'none',
            }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  userSelect: 'none',
                  backgroundColor: 'rgb(0 0 0)',         // grey background
                  color: 'white',
                  borderRadius: '12px',
                  padding: '4px 12px',
                  gap: '8px',
                  fontSize: '16px',
                  fontWeight: '600',
                  lineHeight: '25px',
                  transition: 'background-color 0.3s ease, color 0.3s ease',
                }}
                onClick={onGitLogoClick}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#000000ff';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#000000ff';
                  e.currentTarget.style.color = 'white';
                }}
              >
                <div>Let's connect</div>
            
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    height: '25px',
                    width: '25px',
                  }}
                >
                  <svg
                    height="25px"
                    width="25px"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

            </div>
            </div>
          </div>
        </div>

        {isCardVisible && (
            <SlidingCard onClose={onCloseCard} />
        )}
        <AboutMe />
        <FeaturedCase />
        <MySkill />
        <KnowAboutMe />
        <Connect />
        <Footer />
    </>
  );
}

export default HomePage;
