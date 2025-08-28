import React, { useState, useEffect } from "react";
import styled from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css";
import SlidingCard from "./SlidingCard"; // adjust path as needed

const BigHeadingComponent = () => {
  const [isCardVisible, setIsCardVisible] = useState(false);
  const [isPageBlurred, setIsPageBlurred] = useState(false);
  const gitlinkText = "https://github.com/yourusername";

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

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

  return (
    <>
      <Wrapper className={isPageBlurred ? "blurred" : ""}>
        <FirstLine data-aos="fade-down">FROM CONCEPT TO CREATION</FirstLine>

        <BigHeading data-aos="fade-up" data-aos-delay="100">
          LET&apos;s MAKE IT HAPPEN!
        </BigHeading>

        <Button
          onClick={onGitLogoClick}
          aria-label="Get in Touch"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <ButtonText>Get in Touch</ButtonText>
          <IconSVG
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2Z"
              stroke="var(--stroke-color)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8 12L11 15L16 10"
              stroke="var(--stroke-color)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </IconSVG>
        </Button>

        <MediumParagraph data-aos="fade-up" data-aos-delay="300">
          I&apos;m available for full-time roles &amp; freelance projects.
        </MediumParagraph>

        <SmallParagraph data-aos="fade-up" data-aos-delay="400">
          I thrive on crafting dynamic web applications, and delivering seamless user experiences.
        </SmallParagraph>
      </Wrapper>

      {isCardVisible && <SlidingCard onClose={onCloseCard} />}

      <style>{`
        :root {
          --bg-color: #ffffff;
          --text-color: #111111;
          --button-bg-hover: #000000ff;
          --button-color: #000000ff;
          --stroke-color: #4a90e2;
        }
        body.light-mode {
          --bg-color: #ffffff;
          --text-color: #111111;
          --button-bg-hover: #000000ff;
          --button-color: #000000ff;
          --stroke-color: #000000ff;
          background-color: var(--bg-color);
          color: var(--text-color);
        }
        body.dark-mode {
          --bg-color: #121212;
          --text-color: #eeeeee;
          --button-bg-hover: #ffffff;
          --button-color: #dddddd;
          --stroke-color: #ffffffff;
          background-color: var(--bg-color);
          color: var(--text-color);
        }
      `}</style>
    </>
  );
};

const Wrapper = styled.section`
  max-width: 900px;
  margin: 80px auto;
  padding: 0 24px;
  text-align: center;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: background-color 0.3s ease, color 0.3s ease;

  &.blurred {
    filter: blur(4px);
    pointer-events: none;
    user-select: none;
  }
`;

const FirstLine = styled.h6`
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 3px;
  color: var(--text-color);
  margin-bottom: 8px;
  text-transform: uppercase;
`;

const BigHeading = styled.h1`
  font-size: 3.5rem;
  font-weight: 900;
  color: var(--text-color);
  margin-bottom: 28px;

  @media (max-width: 600px) {
    font-size: 2.5rem;
  }
`;

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: 2px solid var(--button-color);
  border-radius: 30px;
  padding: 12px 24px;
  color: var(--button-color);
  font-weight: 700;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s ease, color 0.3s ease;
  margin-bottom: 27px;

  &:hover {
    background: var(--button-bg-hover);
    color: var(--bg-color);

    svg path {
      stroke: var(--bg-color);
    }
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px ;
  }
`;

const ButtonText = styled.span`
  user-select: none;
`;

const IconSVG = styled.svg`
  width: 24px;
  height: 24px;
  stroke: var(--stroke-color);
`;

const MediumParagraph = styled.p`
  font-size: 1.2rem;
  color: var(--text-color);
  margin-bottom: 14px;
`;

const SmallParagraph = styled.p`
  font-size: 0.95rem;
  color: var(--text-color);
  max-width: 600px;
  margin: 0 auto;
`;

export default BigHeadingComponent;
