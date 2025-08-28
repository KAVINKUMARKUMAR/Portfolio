import React, { useState, useEffect,useContext } from "react";
import styled from "styled-components";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { ThemeContext } from "./ThemeContext";
import ToggleSwitch from './ToggleSwitch';
import './SlidingCard.css';
import SlidingCard from "./SlidingCard";

const Footer = () => {
  const [isCardVisible, setIsCardVisible] = useState(false);
  const [isPageBlurred, setIsPageBlurred] = useState(false);
  const gitlinkText = "https://github.com/yourusername";
  const onGitLogoClick = () => {
    navigator.clipboard.writeText(gitlinkText);
    setIsPageBlurred(true);
    setIsCardVisible(true);
  };

  const onCloseCard = () => {
    setIsCardVisible(false);
    setTimeout(() => {
      setIsPageBlurred(false);
    }, 400); // match SlidingCard animation duration
  };
  const { darkMode, setDarkMode } = useContext(ThemeContext);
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
  return (
    <>
    <FooterWrapper>
      <ContentContainer>
        <BrandSection>
          <BrandLogo>KK</BrandLogo>
          <BrandDescription>
            I'm Kavin - a full-stack developer, freelancer & problem solver.
            Thanks for checking out my site!
          </BrandDescription>
        </BrandSection>

        <LinksSection>
          <LinksColumn>
            <LinksTitle>General</LinksTitle>
            <FooterLink href="/">Home</FooterLink>
            <FooterLink href="/MainAbout">About</FooterLink>
            <FooterLink href="/work">work</FooterLink>
          </LinksColumn>

          <LinksColumn>
            <LinksTitle>Specifics</LinksTitle>
            <FooterLink href="/book-call">Guest Book</FooterLink>
            <FooterLink href="/bucket-list">Bucket List</FooterLink>
            <FooterLink href="/uses">Uses</FooterLink>
            <AttributionLink disabled>Attribution</AttributionLink>
          </LinksColumn>

          <LinksColumn>
            <LinksTitle>More</LinksTitle>
            <FooterLink onClick={onGitLogoClick}>Book a call</FooterLink>
            <FooterLink href="/links">Links</FooterLink>
            <FooterLink href="/rss">RSS</FooterLink>
          </LinksColumn>
        </LinksSection>
      </ContentContainer>

      <BottomBar>
        <CopyRight>© 2025 Kavin. All rights reserved</CopyRight>
        <PolicyLinks>
          <PolicyLink href="/privacy-policy">Privacy Policy</PolicyLink>
          <Separator>|</Separator>
          <PolicyLink href="/terms-conditions">Terms &amp; Conditions</PolicyLink>
        </PolicyLinks>

        <SocialIcons>
          <ToggleSwitch checked={darkMode} onChange={setDarkMode} />
          <IconLink
            aria-label="LinkedIn"
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </IconLink>
          <IconLink
            aria-label="GitHub"
            href="https://github.com/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </IconLink>
          <IconLink
            aria-label="Twitter"
            href="https://twitter.com/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTwitter />
          </IconLink>
        </SocialIcons>

      </BottomBar>

      {/* CSS Variables for light/dark themes */}
      <style>{`
        :root {
          --footer-bg: #f7f7f7;
          --brand-color: #000;
          --text-color: #444;
          --link-color: #444;
          --link-hover-color: #4a90e2;
          --policy-color: #666;
          --separator-color: #ccc;
          --social-icon-color: #444;
          --social-icon-hover: #4a90e2;
        }
        body.light-mode {
          --footer-bg: #f7f7f7;
          --brand-color: #000000;
          --text-color: #444444;
          --link-color: #444444;
          --link-hover-color: #4a90e2;
          --policy-color: #666666;
          --separator-color: #cccccc;
          --social-icon-color: #444444;
          --social-icon-hover: #4a90e2;
          background-color: white;
          color: var(--text-color);
        }
        body.dark-mode {
          --footer-bg: #000000ff;
          --brand-color: #eee;
          --text-color: #bbb;
          --link-color: #ddd;
          --link-hover-color: #7ea6db;
          --policy-color: #999999;
          --separator-color: #666666;
          --social-icon-color: #bbb;
          --social-icon-hover: #7ea6db;
          background-color: #121212;
          color: var(--text-color);
        }
        
      `}</style>
    </FooterWrapper>
    {isCardVisible && <SlidingCard onClose={onCloseCard} />}
    </>
  );
};

// Styled Components

const FooterWrapper = styled.footer`
  background-color: var(--footer-bg);
  padding: 40px 24px 23px;
  border-radius: 20px;
  max-width: 1200px;
  margin: 40px auto 33px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  color: var(--text-color);
  transition: background-color 0.3s ease, color 0.3s ease;
`;

const ContentContainer = styled.div`
  display: flex;
  gap: 60px;
  margin-bottom: 40px;
  justify-content: space-between;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 32px;
    margin-bottom: 30px;
  }
`;

const BrandSection = styled.div`
  flex: 1.5;
  max-width: 312px;
`;

const BrandLogo = styled.div`
  font-weight: 900;
  font-size: 2rem;
  letter-spacing: -2px;
  margin-bottom: 16px;
  color: var(--brand-color);
`;

const BrandDescription = styled.p`
  font-size: 1rem;
  color: var(--text-color);
  line-height: 1.6;
`;

const LinksSection = styled.div`
  flex: 3;
  max-width: 400px;
  display: flex;
  justify-content: space-between;

  @media (max-width: 900px) {
    justify-content: flex-start;
    gap: 40px;
  }
`;

const LinksColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const LinksTitle = styled.h6`
  font-weight: 700;
  font-size: 1rem;
  color: var(--text-color);
  margin-bottom: 16px;
`;

const FooterLink = styled.a`
  color: var(--link-color);
  font-size: 0.95rem;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
    color: var(--link-hover-color);
  }
`;

const AttributionLink = styled.span`
  color: #aaa;
  font-size: 0.95rem;
  cursor: default;
  user-select: none;
  text-decoration: none;
`;

const BottomBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.9rem;
  color: var(--policy-color);
  transition: color 0.3s ease;

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 16px;
  }
`;

const CopyRight = styled.div`
  flex: 1;
`;

const PolicyLinks = styled.div`
  flex: 2;
  display: flex;
  justify-content: center;
  gap: 12px;

  @media (max-width: 600px) {
    justify-content: center;
  }
`;

const PolicyLink = styled.a`
  color: var(--policy-color);
  text-decoration: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

const Separator = styled.span`
  user-select: none;
  color: var(--separator-color);
`;

const SocialIcons = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-end;
  gap: 20px;

  @media (max-width: 600px) {
    justify-content: center;
  }
`;

const IconLink = styled.a`
  color: var(--social-icon-color);
  font-size: 1.25rem;
  transition: color 0.3s ease;

  &:hover {
    color: var(--social-icon-hover);
  }
`;

export default Footer;
