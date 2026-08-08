import React, { useState, useEffect } from 'react';
import styled, { createGlobalStyle, keyframes } from 'styled-components';

// --- Global Styles ---
const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: #0a0a1a;
    color: #fff;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar {
    width: 8px;
  }
  ::-webkit-scrollbar-track {
    background: #0a0a1a;
  }
  ::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #ff6b6b, #feca57, #48dbfb, #a29bfe);
    border-radius: 10px;
  }
`;

// --- Animations ---
const auroraMove = keyframes`
  0% { transform: translate(-30%, -30%) scale(1); }
  50% { transform: translate(30%, 30%) scale(1.2); }
  100% { transform: translate(-30%, -30%) scale(1); }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const glowPulse = keyframes`
  0% { box-shadow: 0 0 20px rgba(255, 107, 107, 0.3); }
  50% { box-shadow: 0 0 40px rgba(72, 219, 251, 0.5); }
  100% { box-shadow: 0 0 20px rgba(255, 107, 107, 0.3); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

// --- Styled Components ---

// Aurora Background
const AuroraBackground = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  overflow: hidden;
  background: #0a0a1a;

  .aurora-1, .aurora-2, .aurora-3 {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.6;
    animation: ${auroraMove} 20s ease-in-out infinite;
  }

  .aurora-1 {
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, #ff6b6b, transparent 70%);
    top: -100px;
    left: -100px;
    animation-delay: 0s;
  }

  .aurora-2 {
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, #feca57, transparent 70%);
    bottom: -150px;
    right: -150px;
    animation-delay: -5s;
  }

  .aurora-3 {
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, #48dbfb, transparent 70%);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    animation-delay: -10s;
  }
`;

// Main Container
const Container = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;

// Navigation
const NavBar = styled.nav`
  position: sticky;
  top: 20px;
  z-index: 100;
  background: rgba(10, 10, 26, 0.85);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 50px;
  padding: 12px 30px;
  margin-bottom: 40px;
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;

  a {
    color: rgba(255,255,255,0.7);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: all 0.3s;
    padding: 5px 15px;
    border-radius: 20px;

    &:hover {
      color: #fff;
      background: rgba(255,255,255,0.1);
      transform: translateY(-2px);
    }
  }
`;

// Header
const Header = styled.header`
  text-align: center;
  padding: 60px 20px 40px;
  animation: ${fadeInUp} 1s ease-out;

  h1 {
    font-size: 4rem;
    font-weight: 800;
    background: linear-gradient(135deg, #ff6b6b, #feca57, #48dbfb, #a29bfe, #ff6b6b);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: ${shimmer} 4s linear infinite;
    letter-spacing: 3px;
  }

  .subtitle {
    font-size: 1.3rem;
    color: rgba(255,255,255,0.7);
    margin-top: 10px;
    letter-spacing: 5px;
    font-weight: 300;
  }

  .tagline {
    margin-top: 15px;
    font-size: 1.1rem;
    color: rgba(255,255,255,0.5);
    font-style: italic;
  }
`;

// Profile Circle
const ProfileCircle = styled.div`
  width: 150px;
  height: 150px;
  border-radius: 50%;
  margin: 0 auto 25px;
  background: linear-gradient(135deg, #ff6b6b, #feca57, #48dbfb, #a29bfe);
  padding: 4px;
  animation: ${glowPulse} 3s ease-in-out infinite;

  .inner {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: #0a0a1a;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden; /* <--- CRITICAL: This cuts off the edges */
    
    /* Remove the text styles (font-size: 4rem, etc.) because you now have an image */

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;      /* Ensures it fills the circle without squishing */
      object-position: center 20%; /* Moves the crop down a bit so your face is centered */
    }
  }
`;

// Social Links
const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 20px;
  
  a {
    color: rgba(255,255,255,0.5);
    font-size: 2rem;
    transition: all 0.3s;
    text-decoration: none;
    
    &:hover {
      color: #48dbfb;
      transform: translateY(-5px) scale(1.1);
    }
  }
`;

// Glass Card
const GlassCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 30px 35px;
  margin-bottom: 30px;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  animation: ${fadeInUp} 0.8s ease-out;

  &:hover {
    transform: translateY(-5px) scale(1.01);
    border-color: rgba(255, 255, 255, 0.3);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  }

  h2 {
    font-size: 1.8rem;
    margin-bottom: 20px;
    background: linear-gradient(135deg, #feca57, #ff6b6b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    display: inline-block;
  }

  .icon {
    margin-right: 12px;
    font-size: 1.6rem;
  }
`;

// Education Item
const EduItem = styled.div`
  padding: 15px 0;
  border-bottom: 1px solid rgba(255,255,255,0.05);

  &:last-child {
    border-bottom: none;
  }

  .year {
    color: #feca57;
    font-weight: 600;
    font-size: 0.9rem;
  }

  .title {
    font-size: 1.2rem;
    font-weight: 600;
    margin: 5px 0;
  }

  .institution {
    color: rgba(255,255,255,0.6);
    font-size: 0.95rem;
  }
`;

// Address Block
const AddressBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px 0;
  color: rgba(255,255,255,0.8);
  font-size: 1.05rem;

  .emoji {
    font-size: 1.8rem;
    width: 45px;
    text-align: center;
  }
`;

// Hobbies Grid
const HobbyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 15px;
  margin-top: 10px;
`;

const HobbyItem = styled.div`
  background: rgba(255,255,255,0.04);
  border-radius: 16px;
  padding: 20px 10px;
  text-align: center;
  border: 1px solid rgba(255,255,255,0.06);
  transition: all 0.3s;

  &:hover {
    background: rgba(72, 219, 251, 0.1);
    border-color: #48dbfb;
    transform: translateY(-5px);
  }

  .hobby-emoji {
    font-size: 2.5rem;
    display: block;
    margin-bottom: 8px;
  }

  .hobby-name {
    font-size: 0.9rem;
    color: rgba(255,255,255,0.8);
  }
`;

// Tag (for interests)
const Tag = styled.span`
  display: inline-block;
  background: rgba(255, 255, 255, 0.08);
  padding: 8px 18px;
  border-radius: 50px;
  margin: 5px 8px 5px 0;
  font-size: 0.95rem;
  border: 1px solid rgba(255, 255, 255, 0.06);
  transition: all 0.3s;
  color: rgba(255,255,255,0.9);

  &:hover {
    background: rgba(255, 107, 107, 0.2);
    border-color: #ff6b6b;
    transform: scale(1.05);
  }
`;

// Project Card
const ProjectCard = styled.div`
  background: rgba(255,255,255,0.03);
  border-radius: 16px;
  padding: 25px;
  border: 1px solid rgba(255,255,255,0.06);
  transition: all 0.3s;
  margin-bottom: 20px;
  
  &:hover {
    transform: translateY(-5px);
    border-color: #48dbfb;
    box-shadow: 0 10px 30px rgba(72, 219, 251, 0.1);
    background: rgba(72, 219, 251, 0.05);
  }
  
  .project-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: 10px;
  }
  
  h3 {
    color: #48dbfb;
    font-size: 1.4rem;
    margin-bottom: 8px;
  }
  
  .project-date {
    color: rgba(255,255,255,0.4);
    font-size: 0.85rem;
  }
  
  p {
    color: rgba(255,255,255,0.7);
    font-size: 1rem;
    line-height: 1.6;
    margin-bottom: 12px;
  }
  
  .tech-stack {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 10px;
  }
  
  .project-links {
    display: flex;
    gap: 15px;
    margin-top: 15px;
    
    a {
      color: rgba(255,255,255,0.6);
      text-decoration: none;
      font-size: 0.9rem;
      transition: all 0.3s;
      padding: 5px 15px;
      border-radius: 20px;
      border: 1px solid rgba(255,255,255,0.1);
      
      &:hover {
        color: #fff;
        background: rgba(72, 219, 251, 0.2);
        border-color: #48dbfb;
      }
    }
  }
`;

// Resume Section
const ResumeSection = styled.div`
  .resume-header {
    display: flex;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
    margin-bottom: 25px;
  }
  
  .resume-preview {
    background: rgba(255,255,255,0.03);
    border-radius: 12px;
    padding: 20px;
    border: 1px solid rgba(255,255,255,0.06);
  }
`;

const ResumeButton = styled.a`
  display: inline-block;
  padding: 15px 40px;
  background: linear-gradient(135deg, #ff6b6b, #feca57);
  color: #0a0a1a;
  text-decoration: none;
  border-radius: 50px;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.3s;
  animation: ${pulse} 2s ease-in-out infinite;
  
  &:hover {
    transform: scale(1.05);
    box-shadow: 0 10px 40px rgba(255, 107, 107, 0.4);
    animation: none;
  }
`;

const ResumeInfo = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-top: 20px;
  
  .info-item {
    background: rgba(255,255,255,0.03);
    padding: 15px;
    border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.05);
    
    .label {
      color: rgba(255,255,255,0.4);
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .value {
      color: rgba(255,255,255,0.9);
      font-size: 1.1rem;
      margin-top: 5px;
      font-weight: 500;
    }
  }
`;

// Work Experience
const ExperienceItem = styled.div`
  padding: 15px 0;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  
  &:last-child {
    border-bottom: none;
  }
  
  .exp-header {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    margin-bottom: 5px;
    
    .exp-title {
      font-size: 1.2rem;
      font-weight: 600;
      color: #48dbfb;
    }
    
    .exp-company {
      color: rgba(255,255,255,0.6);
    }
    
    .exp-date {
      color: #feca57;
      font-size: 0.9rem;
    }
  }
  
  .exp-description {
    color: rgba(255,255,255,0.7);
    font-size: 0.95rem;
    line-height: 1.6;
    margin-top: 5px;
    padding-left: 20px;
    list-style-type: disc;
  }
`;

// Back to Top Button
const BackToTop = styled.button`
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: 999;
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.2);
  color: #fff;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s;
  display: ${props => props.visible ? 'block' : 'none'};

  &:hover {
    background: rgba(72, 219, 251, 0.3);
    transform: translateY(-3px);
    box-shadow: 0 5px 20px rgba(72, 219, 251, 0.3);
  }
`;

// Footer
const Footer = styled.footer`
  text-align: center;
  padding: 40px 0 20px;
  color: rgba(255,255,255,0.3);
  font-size: 0.9rem;
  border-top: 1px solid rgba(255,255,255,0.05);
  margin-top: 30px;
`;

// --- Main App Component ---
function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <GlobalStyle />
      <AuroraBackground>
        <div className="aurora-1" />
        <div className="aurora-2" />
        <div className="aurora-3" />
      </AuroraBackground>

      <Container>
        {/* ===== NAVIGATION ===== */}
        <NavBar>
          <a href="#education">🎓 Education</a>
          <a href="#experience">💼 Experience</a>
          <a href="#projects">🚀 Projects</a>
          <a href="#resume">📄 Resume</a>
          <a href="#address">📍 Address</a>
          <a href="#interests">💡 Interests</a>
          <a href="#skills">⚡ Skills</a>
          <a href="#hobbies">🎯 Hobbies</a>  
        </NavBar>

        {/* ===== HEADER ===== */}
        <Header>
          <ProfileCircle>
            <div className="inner"><img src="/Photo.png" alt="Debayan Patra" /></div>
          </ProfileCircle>
          <h1>Debayan Patra</h1>
          <p className="subtitle">✦ FULL STACK DEVELOPER ✦</p>
          <p className="tagline">"Web Developer | Block chain Developer"</p>
          
          <SocialLinks>
            {/* <a href="https://github.com/yourusername" target="_blank" rel="noopener">🐙</a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener">💼</a>
            <a href="https://twitter.com/yourusername" target="_blank" rel="noopener">🐦</a>
            <a href="https://instagram.com/yourusername" target="_blank" rel="noopener">📸</a>
            <a href="mailto:your.email@email.com">✉️</a> */}
          </SocialLinks>
        </Header>

        {/* ===== EDUCATION SECTION ===== */}
        <GlassCard id="education">
          <h2><span className="icon">🎓</span> Education</h2>
          <EduItem>
            <div className="year">2021 – 2025</div>
            <div className="title">B.Tech. in Computer Science And Engineering</div>
            <div className="institution">Budge Budge Institute Of Technology — Kolkata, West Bengal</div>
          </EduItem>
          <EduItem>
            <div className="year">2019 – 2021</div>
            <div className="title">Higher Secondary Education (Science)</div>
            <div className="institution">Sundarban Janakalyan Sangha Vidyaniketan High School — West Bengal</div>
          </EduItem>
          <EduItem>
            <div className="year">2019</div>
            <div className="title">Secondary Education</div>
            <div className="institution">Manasadwip Rama Krishna Mission High School</div>
          </EduItem>
        </GlassCard>

        {/* ===== WORK EXPERIENCE ===== */}
        <GlassCard id="experience">
          <h2><span className="icon">💼</span> Domain of Experience</h2>
          
          <ExperienceItem>
            <div className="exp-header">
              <span className="exp-title">Java Full Stack Development Trainning</span>
              <span className="exp-company">Wipro Talent Next Java Fullstack Web Development Training</span>
              <span className="exp-date">May 2024 – Sep 2024</span>
            </div>
            <ul className="exp-description">
              <li>Core Java | Object-Oriented Programming (OOP)|Eclipse IDE<br/>Exception Handling|Collections Framework|JUnit|Multithreading|SQL & PL/SQL|JDBCHibernate|Spring Core|Spring Boot|Angular</li>
              <li>Developing responsive web applications using React and Node.js</li>
              <li>Implementing RESTful APIs and database integration</li>
              <li>Collaborating with design team for UI/UX improvements</li>
            </ul>
          </ExperienceItem>

          <ExperienceItem>
            <div className="exp-header">
              <span className="exp-title">Block chain  Developer</span>
              <span className="exp-company">Self</span>
              <span className="exp-date">Sep 2025 – Present</span>
            </div>
            <ul className="exp-description">
              <li>Blockchain Fundamentals|Distributed Ledger Technology (DLT)|Cryptography|Hashing Algorithms|Digital Signature|Ethereum Blockchain|Smart Contracts|Solidity Programming<br/>
              Remix IDE|Hardhat|Truffle|Ganache|MetaMask|OpenZeppelin|Web3.js|Ethers.js|IPFS|NFT Development|ERC-20|ERC-721</li>
              <li>Developing decentralized applications (DApps) using Blockchain and Web3 technologies</li>
              <li>Implementing smart contracts, blockchain-based solutions, and secure transaction systems</li>
              <li>Integrating IPFS storage and blockchain networks for decentralized data management</li>
            </ul>
          </ExperienceItem>

          <ExperienceItem>
            <div className="exp-header">
              <span className="exp-title">Full Stack Developer</span>
              <span className="exp-company">Self</span>
              <span className="exp-date">2024 – Present</span>
            </div>
            <ul className="exp-description">
              <li>Full Stack Development|React.js|Node.js|Express.js|JavaScript|HTML5|CSS3|RESTful APIs|MongoDB|MySQL<br/>
              Frontend Development|Backend Development|API Integration|Database Management|Authentication|State Management|Responsive Web Design</li>
              <li>Developing responsive and dynamic web applications using React.js and Node.js</li>
              <li>Implementing RESTful APIs, server-side logic, and database integration using Express.js and Node.js</li>
              <li>Building scalable full-stack applications with frontend-backend communication and secure data management</li>
            </ul>
          </ExperienceItem>
        </GlassCard>

        {/* ===== PROJECTS SECTION ===== */}
        <GlassCard id="projects">
          <h2><span className="icon">🚀</span> Projects</h2>
          
          <ProjectCard>
            <div className="project-header">
              <h3>Weather App</h3>
              <span className="project-date">2024</span>
            </div>
            <p>A weather app built with HTML, CSS, and JavaScript uses an API to fetch real-time weather data for a specified location. The
app typically displays current temperature, humidity, and conditions like rain or sunshine, along with a simple, responsive
interface designed with CSS. JavaScript handles the API</p>
            <div className="tech-stack">
              <Tag style={{ background: 'rgba(72,219,251,0.15)', borderColor: '#48dbfb' }}>React</Tag>
              <Tag style={{ background: 'rgba(254,202,87,0.15)', borderColor: '#feca57' }}>Node.js</Tag>
              <Tag style={{ background: 'rgba(162,155,254,0.15)', borderColor: '#a29bfe' }}>MongoDB</Tag>
              <Tag style={{ background: 'rgba(255,107,107,0.15)', borderColor: '#ff6b6b' }}>Stripe</Tag>
            </div>
            <div className="project-links">
              {/* <a href="#" target="_blank">🔗 Live Demo</a> */}
              <a href="https://github.com/DebayanPatra7/Weather-App" target="_blank" rel="noreferrer">🐙 GitHub</a>
            </div>
          </ProjectCard>

          <ProjectCard>
            <div className="project-header">
              <h3>Visual Sorting</h3>
              <span className="project-date">2023</span>
            </div>
            <p>Java Swing application visualizes sorting algorithms like Bubble Sort, Quick Sort, and Merge Sort with real-time updates, AWS
integration, and logging.</p>
            <div className="tech-stack">
              <Tag style={{ background: 'rgba(72,219,251,0.15)', borderColor: '#48dbfb' }}>React</Tag>
              <Tag style={{ background: 'rgba(254,202,87,0.15)', borderColor: '#feca57' }}>JavaScript</Tag>
              <Tag style={{ background: 'rgba(162,155,254,0.15)', borderColor: '#a29bfe' }}>AWS</Tag>
            </div>
            <div className="project-links">
              {/* <a href="#" target="_blank">🔗 Live Demo</a> */}
              <a href="https://github.com/DebayanPatra7" target="_blank" rel="noreferrer">🐙 GitHub</a>
            </div>
          </ProjectCard>

          <ProjectCard>
            <div className="project-header">
              <h3>QuizMania:AReal-TimeWeb Platform for Enhancing Teaching,<br/> Learning and Self-Assessment for Students</h3>
              <span className="project-date">2024</span>
            </div>
            <p>QuizMania, a subject-based online quiz web application personalized for college- level academic use. the evolving landscape of
digital education, engaging assessment tools are crucial.</p>
            <div className="tech-stack">
              <Tag style={{ background: 'rgba(72,219,251,0.15)', borderColor: '#48dbfb' }}>React</Tag>
              <Tag style={{ background: 'rgba(254,202,87,0.15)', borderColor: '#feca57' }}>Node.js</Tag>
              <Tag style={{ background: 'rgba(255,107,107,0.15)', borderColor: '#ff6b6b' }}>SQL,MongoDB</Tag>
            </div>
            <div className="project-links">
              {/* <a href="#" target="_blank">🔗 Live Demo</a> */}
              <a href="https://github.com/Jshelper307/collegeQuizApp" target="_blank" rel="noreferrer">🐙 GitHub</a>
            </div>
          </ProjectCard>

                    <ProjectCard>
            <div className="project-header">
              <h3>A Blockchain-Enabled Community-Driven/Platform for Enhancing<br/> Trust and Provenance in Rural Handicraft Markets.</h3>
              <span className="project-date">2026</span>
            </div>
            <p>Rural handicraft artisans face challenges such as lack of trust, transparency, and product authenticity in digital marketplaces. This paper proposes a blockchain-enabled community-driven platform using smart contracts to provide immutable product records, secure transactions, and decentralized validation. Developed using Ethereum, Solidity, and Web3.js, the system improves product traceability, trust, and transparency while promoting inclusive digital entrepreneurship for rural artisans.</p>
            <div className="tech-stack">
              <Tag style={{ background: 'rgba(72,219,251,0.15)', borderColor: '#48dbfb' }}>React</Tag>
              <Tag style={{ background: 'rgba(162,155,254,0.15)', borderColor: '#a29bfe' }}>Node js</Tag>
              <Tag style={{ background: 'rgba(254,202,87,0.15)', borderColor: '#feca57' }}>Mysql</Tag>
              <Tag style={{ background: 'rgba(72,219,251,0.15)', borderColor: '#9c48fb' }}>Solidity</Tag>
              <Tag style={{ background: 'rgba(162,155,254,0.15)', borderColor: '#fe9bef' }}>truffle migrate</Tag>
              <Tag style={{ background: 'rgba(254,202,87,0.15)', borderColor: '#57fe5d' }}>Ganache</Tag>
              <Tag style={{ background: 'rgba(72,219,251,0.15)', borderColor: '#fb48b9' }}>ipfs</Tag>
              <Tag style={{ background: 'rgba(162,155,254,0.15)', borderColor: '#fe9b9b' }}>Ethereum testnet or Hyperledger</Tag>
            </div>
            <div className="project-links">
              {/* <a href="#" target="_blank">🔗 Live Demo</a> */}
              <a href="https://github.com/DebayanPatra7" target="_blank" rel="noreferrer">🐙 GitHub</a>
            </div>
          </ProjectCard>

          <ProjectCard>
            <div className="project-header">
              <h3>Portfolio Website</h3>
              <span className="project-date">2024</span>
            </div>
            <p>This beautiful portfolio website built with React and Styled Components. Features glass-morphism design, aurora background, and responsive layout.</p>
            <div className="tech-stack">
              <Tag style={{ background: 'rgba(72,219,251,0.15)', borderColor: '#48dbfb' }}>React</Tag>
              <Tag style={{ background: 'rgba(162,155,254,0.15)', borderColor: '#a29bfe' }}>Styled Components</Tag>
              <Tag style={{ background: 'rgba(254,202,87,0.15)', borderColor: '#feca57' }}>Framer Motion</Tag>
            </div>
            <div className="project-links">
              {/* <a href="#" target="_blank">🔗 Live Demo</a> */}
              <a href="#" target="_blank" rel="noreferrer">🐙 GitHub</a>
            </div>
          </ProjectCard>
        </GlassCard>





{/* =====  Achievements & Publication===== */}
        <GlassCard id="projects">
          <h2><span className="icon">📜</span> Achievements & Publication</h2>
          
          <ProjectCard>
            <div className="project-header">
              <h3> </h3>
              <span className="project-date">2023</span>
            </div>
            <p>Finalist of the Smart Indian Hackathon 2023</p>
          </ProjectCard>
          <ProjectCard>
            <div className="project-header">
              <h3></h3>
              <span className="project-date"><a href="https://www.routledge.com/Emerging-Trends-in-Smart-Computing-Communication-and-Automation/Biswas-Banerjee-Bhattacharyya-De-Sarigiannidis-Platos-Asad/p/book/9781041411529" target="_blank" rel="noreferrer">click me</a></span>
            </div>
            <p>
              Paper publication on the topic of QuizMania: Real – Time web Platform for Enhancing Teaching, Learning and Self -Assessment for Students
            </p>
          </ProjectCard>
        </GlassCard>






        {/* ===== RESUME SECTION ===== */}
        <GlassCard id="resume" style={{ borderColor: 'rgba(254, 202, 87, 0.3)' }}>
          <h2><span className="icon">📄</span> Resume</h2>
          
          <ResumeSection>
            <div className="resume-header">
              <ResumeButton href="./Resume_Debayan Patra.pdf" download>
                📥 Download Resume (PDF)
              </ResumeButton>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem' }}>
                Click to download my complete resume
              </p>
            </div>

            <ResumeInfo>
              <div className="info-item">
                <div className="label">👤 Full Name</div>
                <div className="value">Debayan Patra</div>
              </div>
              <div className="info-item">
                <div className="label">🎯 Current Role</div>
                <div className="value">Full Stack Developer</div>
              </div>
              <div className="info-item">
                <div className="label">📧 Email</div>
                <div className="value">debayanpatra121@email.com</div>
              </div>
              <div className="info-item">
                <div className="label">📱 Phone</div>
                <div className="value">+91 7047665693</div>
              </div>
              <div className="info-item">
                <div className="label">📍 Location</div>
                <div className="value">Sagar,South 24 pgs, West Bengal</div>
              </div>
              <div className="info-item">
                <div className="label">🎓 Education</div>
                <div className="value">B.Tech (CSE)</div>
              </div>
            </ResumeInfo>

            <div className="resume-preview">
              <h3 style={{ color: '#feca57', marginBottom: '15px' }}>📋 MySelf </h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.8' }}>
                Passionate Computer Science and Engineering student with a focus on software development. Seeking opportunities to utilize
                my technical skills and contribute effectively to organizational growth.
              </p>
            </div>
          </ResumeSection>
        </GlassCard>

        {/* ===== ADDRESS SECTION ===== */}
        <GlassCard id="address">
          <h2><span className="icon">📍</span> Address</h2>
          <AddressBlock>
            <span className="emoji">🏠</span>
            <span>
              Vill+ P.O: Rudranagar<br />
              P.S : Sagar<br />
              Dist. : South 24 Parganas, West Bengal<br />
              Pin : 743373
            </span>
          </AddressBlock>
          <AddressBlock>
            <span className="emoji">📧</span>
            <span>debayanpatra121@email.com</span>
          </AddressBlock>
          <AddressBlock>
            <span className="emoji">📱</span>
            <span>+91 7047665693</span>
          </AddressBlock>
        </GlassCard>

        {/* ===== INTERESTS SECTION ===== */}
        <GlassCard id="interests">
          <h2><span className="icon">💡</span> Interests</h2>
          <div>
            <Tag>🌐 Web Development</Tag>
            <Tag>🎨 UI/UX Design</Tag>
            <Tag>📦 Web3 & Blockchain</Tag>
            <Tag>📊 Data Structure And Algorithms</Tag>
            <Tag>🎯 Object Oriented Programming(Java)</Tag>
            <Tag>🗄️ Data Base Management Systems</Tag>
          </div>
        </GlassCard>

         {/* ===== SKILLS SECTION ===== */}
        <GlassCard id="skills" style={{ borderColor: 'rgba(72, 219, 251, 0.2)' }}>
          <h2><span className="icon">⚡</span> Skills</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <Tag style={{ background: 'rgba(255,107,107,0.15)', borderColor: '#ff6b6b' }}>React</Tag>
            <Tag style={{ background: 'rgba(254,202,87,0.15)', borderColor: '#feca57' }}>Node.js</Tag>
            <Tag style={{ background: 'rgba(72,219,251,0.15)', borderColor: '#48dbfb' }}>Java</Tag>
            <Tag style={{ background: 'rgba(162,155,254,0.15)', borderColor: '#a29bfe' }}>JavaScript</Tag>
            <Tag style={{ background: 'rgba(255,107,107,0.15)', borderColor: '#ff6b6b' }}>AWS</Tag>
            <Tag style={{ background: 'rgba(254,202,87,0.15)', borderColor: '#feca57' }}>Sql</Tag>
            <Tag style={{ background: 'rgba(72,219,251,0.15)', borderColor: '#48dbfb' }}>MongoDB</Tag>
            <Tag style={{ background: 'rgba(162,155,254,0.15)', borderColor: '#a29bfe' }}>PostgreSQL</Tag>
            <Tag style={{ background: 'rgba(255,107,107,0.15)', borderColor: '#ff6b6b' }}>Git</Tag>
            <Tag style={{ background: 'rgba(254,202,87,0.15)', borderColor: '#feca57' }}>Soliidity</Tag>
          </div>
        </GlassCard>

        {/* ===== HOBBIES SECTION ===== */}
        <GlassCard id="hobbies">
          <h2><span className="icon">🎯</span> Hobbies</h2>
          <HobbyGrid>
            <HobbyItem>
              <span className="hobby-emoji">📸</span>
              <span className="hobby-name">Photography</span>
            </HobbyItem>
            <HobbyItem>
              <span className="hobby-emoji">👨‍💻</span>
              <span className="hobby-name">coding</span>
            </HobbyItem>

            <HobbyItem>
              <span className="hobby-emoji">🎮</span>
              <span className="hobby-name">Gaming</span>
            </HobbyItem>
            <HobbyItem>
              <span className="hobby-emoji">🌱</span>
              <span className="hobby-name">Gardening</span>
            </HobbyItem>
            <HobbyItem>
              <span className="hobby-emoji">✈️</span>
              <span className="hobby-name">Travel</span>
            </HobbyItem>
            <HobbyItem>
              <span className="hobby-emoji">📚</span>
              <span className="hobby-name">Reading</span>
            </HobbyItem>
            <HobbyItem>
              <span className="hobby-emoji">🎵</span>
              <span className="hobby-name">Music</span>
            </HobbyItem>
          </HobbyGrid>
        </GlassCard>


        <Footer>
          ✦ Full Stack Developer ✦<br />
          © 2026 Debayan Patra
        </Footer>

        {/* ===== BACK TO TOP BUTTON ===== */}
        <BackToTop visible={showBackToTop} onClick={scrollToTop}>
          ↑
        </BackToTop>
      </Container>
    </>
  );
}

export default App;