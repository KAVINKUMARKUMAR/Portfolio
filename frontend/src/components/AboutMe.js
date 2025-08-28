import { useEffect, useState, useRef } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const lines = [
  "I am a passionate developer with a strong interest in continuous learning and exploring new technologies. I enjoy building projects that solve real-world problems and create meaningful impact. Collaboration, creativity, and problem-solving drive my approach to software development. Thank you for visiting my portfolio!"
];

function AboutMe() {
  const containerRef = useRef(null);
  const [highlightedWords, setHighlightedWords] = useState(0);

  const paragraph = lines.join(' ');

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
    });
  }, []);

  useEffect(() => {
    function handleScroll() {
      if (!containerRef.current) return;
      const windowHeight = window.innerHeight;
      const paraEl = containerRef.current.querySelector('#about-paragraph');
      if (!paraEl) return;
      const paraTop = paraEl.getBoundingClientRect().top;
      if (paraTop < windowHeight * 0.75) {
        const wordsCount = paragraph.split(' ').length;
        let progress = (windowHeight * 0.75 - paraTop) / (windowHeight * 0.75);
        progress = Math.min(Math.max(progress, 0), 1);
        const wordsToHighlight = Math.floor(progress * wordsCount);
        setHighlightedWords(prev => (prev === wordsToHighlight ? prev : wordsToHighlight));
      }
    }
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [paragraph]);

  const wordsInParagraph = paragraph.split(' ');

  return (
    <div
      ref={containerRef}
      style={{
        maxWidth: '1530px',
        color: 'var(--text-color)',
        fontFamily: '"Gowun Batang", serif',
        fontWeight: 400,
        lineHeight: 3.4,
        padding: '0 50px',
        backgroundColor: 'var(--bg-color)',
        minHeight: '90vh',
        transition: 'color 0.3s ease, background-color 0.3s ease',
      }}
    >
      <h2
        data-aos="fade-down"
        style={{
          fontSize: 'clamp(24px, 5vw, 52px)',
          fontWeight: 1000,
          color: 'var(--text-color)',
        }}
      >
        About of Me
      </h2>

      <div
        style={{
          textAlign: 'center',
          fontSize: 'clamp(24px, 5vw, 52px)',
          fontWeight: 1287,
          lineHeight: 1.4,
          maxWidth: '1300px',
          paddingBottom:'50px',
          margin: '0 auto',
          color: 'var(--text-color)',
          transition: 'color 0.3s ease',
        }}
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <p
          id="about-paragraph"
          style={{
            margin: '0 0 20px 0',
            textAlign: 'center',
            display: 'inline-block',
            maxWidth: '100%',
            fontWeight: 800,
          }}
        >
          {wordsInParagraph.map((word, idx) => (
            <span
              key={idx}
              style={{
                color: idx < highlightedWords ? 'var(--text-color)' : '#888',
                transition: 'color 0.3s ease',
                marginRight: '6px',
                display: 'inline-block',
                userSelect: 'text',
              }}
            >
              {word}
            </span>
          ))}
        </p>
      </div>

      {/* Global style tag for theme colors */}
      <style>{`
        :root {
          --bg-color: #ffffff;
          --text-color: #000000;
        }
        body.dark-mode {
          --bg-color: #121212;
          --text-color: #ffffff;
        }
      `}</style>
    </div>
  );
}

export default AboutMe;
