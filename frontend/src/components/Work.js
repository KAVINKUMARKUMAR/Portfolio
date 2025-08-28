import React, { useRef, useEffect, useState } from 'react';
import Navbar from './Navbar';
import KnowAboutMe from './KnowAbout';
import About from './About';
import Connect from './ConnectContact';
import Footer from './Footer';
import FeaturedCase from './FeaturedCase';
import SlidingCard from './SlidingCard';
import MySkills from './MySkill';

function MainAbout() {
  const videoRef = useRef(null);
  const [isCardVisible, setIsCardVisible] = useState(false);
  const [isPageBlurred, setIsPageBlurred] = useState(false);
  const gitlinkText = "https://github.com/yourusername";
  // Copy git link text to clipboard and show blur + modal
  const onGitLogoClick = () => {
    navigator.clipboard.writeText(gitlinkText);
    setIsPageBlurred(true);
    setIsCardVisible(true);
  };

  // Open sliding card modal and blur background
  const openSlidingCard = () => {
    setIsCardVisible(true);
    setIsPageBlurred(true);
  };

  // Close sliding card modal and remove blur after animation delay
  const onCloseCard = () => {
    setIsCardVisible(false);
    setTimeout(() => setIsPageBlurred(false), 400);
  };

  return (
    <>
      <div
        className={`content-wrapper ${isPageBlurred ? 'blurred' : ''}`}
        style={{
          position: 'relative',
          minHeight: '100vh',
          overflowX: 'hidden',
          
        }}
      >
        {/* Navbar with modal open function */}
        <Navbar openSlidingCard={openSlidingCard} />
        <MySkills onGitLogoClick={onGitLogoClick} data-aos="fade-up" />
        <Connect onGitLogoClick={onGitLogoClick} data-aos="fade-up" />
      </div>
        <FeaturedCase />
        <Footer />

      {/* Conditionally render SlidingCard modal */}
      {isCardVisible && <SlidingCard onClose={onCloseCard} />}
    </>
  );
}

export default MainAbout;
