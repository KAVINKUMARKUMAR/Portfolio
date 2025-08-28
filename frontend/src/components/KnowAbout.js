import React, { useEffect } from "react";
import styled from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css";
import profilePhoto from '../assets/profile/20250408_164144.jpg';
// Replace these imports with your actual image imports or paths
import linkedinLogo from '../assets/icons/linkedin.png';
import github from '../assets/icons/social.png';
import twitter from '../assets/icons/twitter.png';

const logos = [
  {
    id: 1,
    imgSrc: linkedinLogo,
    link: "https://www.example1.com",
    alt: "LinkedIn Logo",
  },
  {
    id: 2,
    imgSrc: github,
    link: "https://www.example2.com",
    alt: "GitHub Logo",
  },
  {
    id: 3,
    imgSrc: twitter,
    link: "https://www.example3.com",
    alt: "Twitter Logo",
  },
];

const KnowAboutMe = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
    });
    AOS.refresh();
  }, []);

  return (
    <Wrapper>
      <LeftSection data-aos="fade-right">
        <SmallHeading>Know About Me</SmallHeading>
        <BigHeading>Full-Stack Developer and a little bit of everything</BigHeading>
        <Paragraph>
          I am a passionate full stack developer who loves learning and exploring new technologies. I enjoy building projects that solve real-world problems and create meaningful impact. With experience in web applications across different domains, I focus on efficiency, user experience, and continuous improvement. Collaboration and creativity guide my approach to development.
        </Paragraph>
        <Paragraph>
          I am a dedicated developer who enjoys creating web applications that are practical and user-friendly. My focus is on problem-solving, continuous learning, and delivering impactful solutions.
        </Paragraph>
        <Paragraph>
          Passionate developer, eager to learn and build applications that make a difference
        </Paragraph>

        <IconsContainer>
          {logos.map(({ id, imgSrc, link, alt }) => (
            <IconLink key={id} href={link} target="_blank" rel="noopener noreferrer" aria-label={alt} data-aos="zoom-in" data-aos-delay={id * 100}>
              <IconImage src={imgSrc} alt={alt} />
            </IconLink>
          ))}
        </IconsContainer>
      </LeftSection>

      <RightSection data-aos="fade-left">
        <ProfileImage src={profilePhoto} alt="Profile Photo" />
      </RightSection>

      <style>{`
        :root {
          --bg-color: #ffffff;
          --text-color: #222222;
          --heading-color: #111;
          --paragraph-color: #444;
          --icon-opacity-hover: 0.8;
        }
        body.light-mode {
          --bg-color: #ffffff;
          --text-color: #222222;
          --heading-color: #111;
          --paragraph-color: #444;
          --icon-opacity-hover: 0.8;
          background-color: var(--bg-color);
          color: var(--text-color);
        }
        body.dark-mode {
          --bg-color: #121212;
          --text-color: #ddd;
          --heading-color: #eee;
          --paragraph-color: #bbb;
          --icon-opacity-hover: 0.7;
          background-color: var(--bg-color);
          color: var(--text-color);
        }
      `}</style>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  display: flex;
  max-width: 1200px;
  margin: 60px auto;
  padding: 0 24px;
  gap: 50px;
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: background-color 0.3s ease, color 0.3s ease;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 40px;
  }
`;

const LeftSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const SmallHeading = styled.h6`
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: var(--paragraph-color);
  margin-bottom: 8px;
`;

const BigHeading = styled.h1`
  font-size: 3rem;
  font-weight: 900;
  color: var(--heading-color);
  margin-bottom: 32px;
  line-height: 55px;
  width: 497px;

  @media (max-width: 600px) {
    font-size: 2rem;
  }
`;

const Paragraph = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--paragraph-color);
  margin-bottom: 20px;

  @media (max-width: 600px) {
    font-size: 1rem;
  }
`;

const IconsContainer = styled.div`
  display: flex;
  gap: 24px;
  max-width: 240px;
`;

const IconLink = styled.a`
  display: inline-block;
  width: 27px;
  height: 27px;
  cursor: pointer;
  transition: opacity 0.3s ease;

  &:hover {
    opacity: var(--icon-opacity-hover);
  }
`;

const IconImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: brightness(0) invert(1);
`;

const RightSection = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ProfileImage = styled.img`
  width: 100%;
  max-width: 463px;
  height: auto;
  border-radius: 40px 40px 0 40px;
  object-fit: cover;
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);

  @media (max-width: 600px) {
    max-width: 100%;
    border-radius: 30px 30px 0 30px;
    display:none;
  }
`;

export default KnowAboutMe;
