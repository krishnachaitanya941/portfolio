import { useEffect } from 'react';
import './styles/variables.css';
import './styles/global.css';

import ParticlesBackground from './components/ParticlesBackground';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';

function App() {

  // Custom cursor logic could go here

  return (
    <div className="App" style={{ position: "relative" }}>
      <ParticlesBackground />

      <nav style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 100,
        padding: "20px",
        display: "flex",
        justifyContent: "center",
        backdropFilter: "blur(5px)"
      }}>
        <div className="glass-card" style={{ padding: "10px 30px", borderRadius: "50px", display: "flex", gap: "20px" }}>
          {['Hero', 'About', 'Skills', 'Projects', 'Resume'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{ fontWeight: "600", fontSize: "0.9rem", color: "var(--text-primary)" }}
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById(item.toLowerCase());
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Resume />

      <footer style={{ textAlign: "center", padding: "40px", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
        <p>&copy; {new Date().getFullYear()} Krishna Chaitanya Katam. All rights reserved.</p>
        <p>Built with React & Cosmic Energy 🚀</p>
      </footer>
    </div>
  );
}

export default App;
