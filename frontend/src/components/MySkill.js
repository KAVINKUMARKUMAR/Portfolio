import React, { useState, useEffect } from "react";
import styled from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css";

const MySkills = () => {
  const [techs, setTechs] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
    fetch("http://localhost:8000/api/techs/")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch techs");
        return res.json();
      })
      .then((data) => {
        setTechs(data);
        AOS.refresh();
      })
      .catch((err) => {
        console.error(err);
        setTechs([]);
      });
  }, []);

  return (
    <Container>
      <SmallTitle data-aos="fade-down">My Skill</SmallTitle>
      <BigHeading data-aos="fade-up" data-aos-delay="100">
        The Secret Sauce
      </BigHeading>
      <TechCardsContainer>
        {techs.map((tech, index) => (
          <TechCard key={tech.id} data-aos="zoom-in" data-aos-delay={index * 100}>
            <TechLogo src={tech.logo_url} alt={tech.name} />
            <TechName>{tech.name}</TechName>
          </TechCard>
        ))}
      </TechCardsContainer>

      {/* Theme CSS Variables */}
      <style>{`
        :root {
          --bg-color: #ffffff;
          --text-color: #222222;
          --card-bg: #222222;
          --card-hover-bg: #2a2a2a;
          --card-text: #eeeeee;
        }
        body.light-mode {
          --bg-color: #ffffff;
          --text-color: #222222;
          --card-bg: #222222;
          --card-hover-bg: #2a2a2a;
          --card-text: #eeeeee;
          background-color: var(--bg-color);
          color: var(--text-color);
        }
        body.dark-mode {
          --bg-color: #121212;
          --text-color: #eeeeee;
          --card-bg: #333333;
          --card-hover-bg: #444444;
          --card-text: #dddddd;
          background-color: var(--bg-color);
          color: var(--text-color);
        }
      `}</style>
    </Container>
  );
};

const Container = styled.section`
  max-width: 900px;
  margin: 60px auto;
  text-align: center;
  padding: 0 20px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: background-color 0.3s ease, color 0.3s ease;
`;

const SmallTitle = styled.h5`
  color: var(--text-color);
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 8px;
`;

const BigHeading = styled.h1`
  font-size: 3rem;
  font-weight: 900;
  margin-bottom: 40px;
  color: var(--text-color);
  transition: color 0.3s ease;

  @media (max-width: 600px) {
    font-size: 2.2rem;
  }
`;

const TechCardsContainer = styled.div`
  display: flex;
  gap: 24px;
  justify-content: center;
  flex-wrap: wrap;
`;

const TechCard = styled.div`
  background: var(--card-bg);
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.7);
  padding: 8px 12px;
  min-width: 120px;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: transform 0.25s ease, box-shadow 0.25s ease, background-color 0.3s ease;
  cursor: pointer;
  color: var(--card-text);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.9);
    background: var(--card-hover-bg);
  }
`;

const TechLogo = styled.img`
  height: 18px;
  width: auto;
  object-fit: contain;
  filter: brightness(0) invert(1);
`;

const TechName = styled.span`
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--card-text);
  user-select: none;
  padding-left: 15px;
`;

export default MySkills;
