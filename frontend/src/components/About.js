import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css";
import profilePhoto from '../assets/profile/20250408_164144.jpg';

const ExperienceComponent = () => {
  const containerRef = useRef(null);
  const [circleTop, setCircleTop] = useState(0);
  const [experienceData, setExperienceData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/experience/");
        if (!response.ok) throw new Error("Failed to fetch experience data");
        const data = await response.json();
        setExperienceData(data);
      } catch (error) {
        console.error(error);
        setExperienceData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Smooth scroll for circle indicator
  useEffect(() => {
    let latestTop = 0;
    let animationFrameId;

    const updateCirclePosition = () => {
      setCircleTop(latestTop);
      animationFrameId = null;
    };

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      let ratio =
        (window.innerHeight - rect.top) /
        (window.innerHeight + rect.height);
      ratio = Math.min(Math.max(ratio, 0), 1);
      latestTop = ratio * rect.height;

      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(updateCirclePosition);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (loading) {
    return <Wrapper>Loading experience...</Wrapper>;
  }

  if (!experienceData) {
    return <Wrapper>Error loading experience data.</Wrapper>;
  }

  return (
    <MainWrapper ref={containerRef}>
      {/* Timeline Line and Circle */}
      <LineWrapper>
        <VerticalLine />
        <VerticalLineFill style={{ height: circleTop }} />
        <Circle style={{ top: circleTop }}>
          <CircleImg src={profilePhoto} alt="Profile" />
        </Circle>
      </LineWrapper>

      {/* Experience Items */}
      <ContentWrapper>
        {experienceData.map((experience, index) => (
          <Wrapper key={experience.id || index} data-aos="fade-up">
            <LeftSidebar data-aos="fade-right">
              <DateRange>{experience.date_range}</DateRange>
              <Company>{experience.company}</Company>
              <Location>{experience.location}</Location>
              <Remote>{experience.remote}</Remote>
            </LeftSidebar>

            <RightContent data-aos="fade-left">
              <JobTitle>{experience.job_title}</JobTitle>

              {(experience.descriptions || []).map((desc, idx) => (
                <Description
                  key={idx}
                  dangerouslySetInnerHTML={{ __html: desc }}
                  data-aos="fade-up"
                  data-aos-delay={idx * 100}
                />
              ))}

              <Skills
                data-aos="fade-up"
                data-aos-delay={(experience.descriptions?.length || 0) * 100}
              >
                {(experience.skills || []).map(skill => (
                  <SkillBadge
                    key={skill.id}
                    data-aos="zoom-in"
                    data-aos-delay={100}
                  >
                    <SkillLogo src={skill.logo_url} alt={skill.name} />
                    {skill.name}
                  </SkillBadge>
                ))}
              </Skills>
            </RightContent>
          </Wrapper>
        ))}
      </ContentWrapper>

      {/* Theme styles */}
      <style>{`
        :root {
          --bg-color: #ffffff;
          --text-color: #111;
          --line-bg: #ddd;
          --line-fill-bg: linear-gradient(180deg, #4a90e2, #a14fe6);
          --circle-bg: #fff;
          --circle-shadow: rgba(74, 144, 226, 0.9);
          --left-sidebar-color: #666;
          --right-content-color: #111;
          --skill-bg: #f3f3f3;
          --skill-color: #444;
        }
        body.light-mode {
          --bg-color: #ffffff;
          --text-color: #111;
          --line-bg: #ddd;
          --line-fill-bg: linear-gradient(180deg, #4a90e2, #a14fe6);
          --circle-bg: #fff;
          --circle-shadow: rgba(74, 144, 226, 0.9);
          --left-sidebar-color: #666;
          --right-content-color: #111;
          --skill-bg: #f3f3f3;
          --skill-color: #444;
          background-color: var(--bg-color);
          color: var(--text-color);
        }
        body.dark-mode {
          --bg-color: #121212;
          --text-color: #eee;
          --line-bg: #555;
          --line-fill-bg: linear-gradient(180deg, #4286f4, #7d3cff);
          --circle-bg: #222;
          --circle-shadow: rgba(66, 134, 244, 0.8);
          --left-sidebar-color: #aaa;
          --right-content-color: #eee;
          --skill-bg: #444;
          --skill-color: #ddd;
          background-color: var(--bg-color);
          color: var(--text-color);
        }
      `}</style>
    </MainWrapper>
  );
};

/* Styled components with CSS variables used etc. */

const MainWrapper = styled.div`
  position: relative;
  max-width: 1100px;
  margin: 80px auto;
  display: flex;
  background: var(--bg-color);
  color: var(--text-color);
  transition: background-color 0.3s ease, color 0.3s ease;
`;

const LineWrapper = styled.div`
  position: relative;
  flex: 0 0 40px;
  min-height: 100%;
`;

const VerticalLine = styled.div`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 100%;
  background: var(--line-bg);
  border-radius: 2px;
  z-index: 0;
`;

const VerticalLineFill = styled.div`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  background: var(--line-fill-bg);
  border-radius: 2px;
  z-index: 1;
  top: 0;
  transition: height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
`;

const Circle = styled.div`
  position: absolute;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 25px;
  height: 25px;
  background: var(--circle-bg);
  border-radius: 50%;
  box-shadow: 0 0 10px var(--circle-shadow);
  overflow: hidden;
  z-index: 2;
  transition: top 0.4s cubic-bezier(0.4, 0, 0.2, 1);
`;

const CircleImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const ContentWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const Wrapper = styled.div`
  display: flex;
  gap: 40px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  position: relative;
  min-height: 250px;
  margin-bottom: 80px;
`;

const LeftSidebar = styled.div`
  flex: 0 0 160px;
  color: var(--left-sidebar-color);
  font-size: 0.8rem;
  line-height: 1.4;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const DateRange = styled.span`
  font-weight: 600;
  font-size: 0.7rem;
  text-transform: uppercase;
`;

const Company = styled.h4`
  margin: 0;
  font-weight: 900;
  font-size: 1.1rem;
`;

const Location = styled.span`
  font-size: 0.9rem;
`;

const Remote = styled.span`
  font-size: 0.9rem;
`;

const RightContent = styled.div`
  flex: 1;
  color: var(--right-content-color);
  line-height: 1.6;
`;

const JobTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 900;
  margin-bottom: 20px;
`;

const Description = styled.p`
  font-size: 1rem;
  margin-bottom: 16px;
`;

const Skills = styled.div`
  margin-top: 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const SkillBadge = styled.span`
  background: var(--skill-bg);
  border-radius: 12px;
  padding: 6px 12px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--skill-color);
  user-select: none;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const SkillLogo = styled.img`
  width: 16px;
  height: 16px;
  object-fit: contain;
  border-radius: 3px;
`;

export default ExperienceComponent;
