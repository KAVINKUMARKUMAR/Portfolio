import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";

const FeaturedCaseStudies = () => {
  const [projects, setProjects] = useState([]);
  const [active, setActive] = useState(0);
  const projectRefs = useRef([]);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  useEffect(() => {
    fetch("http://localhost:8000/api/projects/")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch projects");
        return res.json();
      })
      .then((data) => setProjects(data))
      .catch((err) => {
        console.error(err);
        setProjects([]);
      });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;
      let newActive = 0;
      for (let i = 0; i < projectRefs.current.length; i++) {
        const proj = projectRefs.current[i];
        if (!proj) continue;
        const offsetTop = proj.getBoundingClientRect().top + window.scrollY;
        if (scrollPos >= offsetTop) {
          newActive = i;
        }
      }
      if (newActive !== active) setActive(newActive);
    };

    let ticking = false;
    const throttledOnScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          onScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledOnScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", throttledOnScroll);
  }, [active, projects]);

  if (projects.length === 0) {
    return <LoadingMessage>Loading projects...</LoadingMessage>;
  }

  return (
    <Wrapper>
      <Header>
        <SubTitle>FEATURED CASE STUDIES</SubTitle>
        <MainTitle>Curated & Detailed Projects</MainTitle>
      </Header>
      <Content>
        <LeftPanel>
          {projects.map((proj, i) => (
            <ProjectCard
              data-aos="fade-up"
              data-aos-delay={i * 100}
              key={proj.id}
              ref={(el) => (projectRefs.current[i] = el)}
            >
              <ImageWrapper>
                <ProjectImage
                  src={proj.image_url}
                  alt={proj.title}
                  whileHover={{ scale: 1.07, rotate: -3 }}
                  transition={{ duration: 0.35 }}
                />
                <Overlay />
                <TitleOverlay>{proj.title}</TitleOverlay>
              </ImageWrapper>
            </ProjectCard>
          ))}
        </LeftPanel>
        <RightPanel data-aos="fade-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              <ProjectTitle>{projects[active].title}</ProjectTitle>
              <ProjectDescription>{projects[active].description}</ProjectDescription>

              <Highlights>
                {projects[active].highlights.map((point, idx) => (
                  <Highlight key={idx}>{point}</Highlight>
                ))}
              </Highlights>

              <TechList>
                {projects[active].tech.map((tech, idx) => (
                  <TechItem key={idx}>
                    <TechIcon src={tech.logo_url} alt={tech.name} />
                    <TechName>{tech.name}</TechName>
                  </TechItem>
                ))}
              </TechList>
            </motion.div>
          </AnimatePresence>
        </RightPanel>
      </Content>

      <style>{`
        :root {
          --bg-color: #fafafa;
          --text-color: #000000;
          --right-bg-light: #ffffff;
          --right-text-light: #000000;
          --right-bg-dark: #000000;
          --right-text-dark: #ffffff;
          --card-shadow: rgba(0, 0, 0, 0.08);
          --highlight-color: #2ca02c;
          --tech-bg: #222;
          --tech-bg-hover: #2a2a2a;
          --tech-text: #eee;
        }
        body.light-mode {
          --bg-color: #fafafa;
          --text-color: #000000;
          --right-bg: var(--right-bg-light);
          --right-text: var(--right-text-light);
          --card-shadow: rgba(0, 0, 0, 0.08);
          --highlight-color: #2ca02c;
          --tech-bg: #222;
          --tech-bg-hover: #2a2a2a;
          --tech-text: #eee;
          background-color: var(--bg-color);
          color: var(--text-color);
        }
        body.dark-mode {
          --bg-color: #000000ff;
          --text-color: #eeeeee;
          --right-bg: var(--right-bg-dark);
          --right-text: var(--right-text-dark);
          --card-shadow: rgba(0, 0, 0, 0.9);
          --highlight-color: #5ad35a;
          --tech-bg: #444;
          --tech-bg-hover: #666;
          --tech-text: #ddd;
          background-color: var(--bg-color);
          color: var(--text-color);
        }
        section {
          background-color: var(--bg-color);
          color: var(--text-color);
          transition: background-color 0.4s ease, color 0.4s ease;
        }
        .right-panel {
          background: var(--right-bg);
          color: var(--right-text);
          box-shadow: 0 8px 32px var(--card-shadow);
          transition: background-color 0.4s ease, color 0.4s ease, box-shadow 0.4s ease;
        }
        ul li::before {
          color: var(--highlight-color);
        }
        div.tech-item {
          background: var(--tech-bg);
          color: var(--tech-text);
          transition: background-color 0.4s ease, color 0.4s ease;
        }
        div.tech-item:hover {
          background: var(--tech-bg-hover);
        }
      `}</style>
    </Wrapper>
  );
};


const LoadingMessage = styled.div`
  text-align: center;
  margin-top: 150px;
  font-size: 1.2rem;
  color: #666;
`;


const Wrapper = styled.section`
  width: 100vw;
  padding: 0 24px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;

  @media (max-width: 1024px) {
    margin-bottom: 100px;
  }

  @media (max-width: 600px) {
    margin-bottom: 60px;
  }
`;


const Content = styled.main`
  display: flex;
  gap: 56px;
  align-items: flex-start;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 30px;
  }
`;


const RightPanel = styled.aside.attrs(() => ({
  className: "right-panel",
}))`
  flex: none;
  width: 672px;
  height: auto;
  border-radius: 20px;
  padding: 48px 40px 56px;
  position: sticky;
  top: 35px;
  margin-bottom: 70px;

  @media (max-width: 900px) {
    position: static;
    width: 100%;
    padding: 24px 20px;
    border-radius: 15px;
  }

  @media (max-width: 400px) {
    padding: 20px 12px;
  }
`;


const LeftPanel = styled.div`
  flex: 1;
  padding: 16px 20px 20px 24px;
  max-width: 628px;

  @media (max-width: 900px) {
    padding: 0;
  }
`;


const ProjectCard = styled.div`
  margin-bottom: 56px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 12px 28px rgb(0 0 0 / 0.15);
  cursor: pointer;
  transition: box-shadow 0.35s ease;

  &:hover {
    box-shadow: 0 20px 44px rgb(0 0 0 / 0.25);
  }

  @media (max-width: 600px) {
    margin-bottom: 40px;
  }
`;


const ProjectImage = styled(motion.img)`
  object-fit: cover;
  width: 100%;
  height: 100%;
  user-select: none;

  @media (max-width: 600px) {
    height: 240px;
  }
`;


const Header = styled.header`
  text-align: center;
  margin-bottom: 50px;

  @media (max-width: 600px) {
    margin-bottom: 30px;
  }
`;


const MainTitle = styled.h1`
  font-size: 3rem;
  font-weight: 900;
  letter-spacing: -1.5px;

  color: var(--text-color);

  @media (max-width: 600px) {
    font-size: 2rem;
  }
`;


const SubTitle = styled.h6`
  color: #666;
  font-weight: 700;
  letter-spacing: 2.5px;
  margin-bottom: 6px;
  text-transform: uppercase;

  @media (max-width: 600px) {
    font-size: 0.85rem;
    letter-spacing: 1.5px;
  }
`;


const ProjectTitle = styled.h2`
  font-size: 2.6rem;
  font-weight: 900;
  margin-bottom: 24px;

  color: var(--text-color);

  @media (max-width: 600px) {
    font-size: 1.8rem;
    margin-bottom: 16px;
  }
`;


const ProjectDescription = styled.p`
  font-size: 1.15rem;
  line-height: 1.6;
  margin-bottom: 40px;
  color: var(--text-color);

  @media (max-width: 600px) {
    font-size: 1rem;
    margin-bottom: 30px;
  }
`;


const Highlights = styled.ul`
  list-style: none;
  padding-left: 18px;
  margin-bottom: 48px;
  color: var(--text-color);

  @media (max-width: 600px) {
    margin-bottom: 30px;
  }
`;


const Highlight = styled.li`
  font-size: 1.05rem;
  margin-bottom: 16px;
  position: relative;

  &::before {
    content: "✓";
    position: absolute;
    left: -18px;
    color: var(--highlight-color);
    font-weight: 700;
  }

  @media (max-width: 600px) {
    font-size: 0.95rem;
    margin-bottom: 12px;
  }
`;


const TechList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;

  @media (max-width: 400px) {
    gap: 10px;
  }
`;


const TechItem = styled.div.attrs(() => ({ className: "tech-item" }))`
  background: var(--tech-bg);
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.7);
  padding: 8px 12px;
  min-width: 120px;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  cursor: pointer;
  color: var(--tech-text);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.9);
    background: var(--tech-bg-hover);
  }
`;


const TechIcon = styled.img`
  height: 18px;
  width: auto;
  object-fit: contain;
  filter: brightness(0) invert(1);
`;


const TechName = styled.span`
  font-weight: 700;
  font-size: 0.9rem;
  color: inherit;
  user-select: none;
  padding-left: 15px;
`;


const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 320px;
  border-radius: 20px;
  overflow: hidden;

  @media (max-width: 600px) {
    height: 240px;
  }
`;


const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    transparent 30%,
    rgba(0, 0, 0, 0.7) 90%
  );
  pointer-events: none;
`;


const TitleOverlay = styled.div`
  position: absolute;
  bottom: 28px;
  width: 100%;
  text-align: center;
  color: #fff;
  font-weight: 700;
  font-size: 2rem;
  text-shadow: 0 4px 10px rgba(0, 0, 0, 0.85);
  user-select: none;

  @media (max-width: 600px) {
    font-size: 1.5rem;
    bottom: 16px;
  }
`;


export default FeaturedCaseStudies;
