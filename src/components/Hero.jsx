import { motion } from "framer-motion";
import { TypeAnimation } from 'react-type-animation'; // Assuming or manual implementation
import { portfolioData } from "../data/portfolioData";
import { FaGithub, FaLinkedin, FaEnvelope, FaFileDownload } from "react-icons/fa";

const Hero = () => {
    return (
        <section id="hero" style={{ height: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", position: "relative", zIndex: 1, overflow: "hidden" }}>
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{ textAlign: "center" }}
            >
                <h2 style={{ fontSize: "1.5rem", color: "var(--accent-cyan)", marginBottom: "1rem", letterSpacing: "3px" }}>HELLO, I AM</h2>
                <h1 style={{ fontSize: "4rem", fontFamily: "var(--font-display)", margin: "0", background: "linear-gradient(to right, #fff, var(--text-secondary))", WebkitBackgroundClip: "text", color: "transparent" }}>
                    {portfolioData.name.split(" ")[0]} <span style={{ color: "var(--accent-purple)" }}>{portfolioData.name.split(" ")[1]}</span>
                </h1>

                <div style={{ fontSize: "2rem", margin: "1.5rem 0", color: "var(--text-secondary)" }}>
                    I am a{" "}
                    <span style={{ color: "var(--accent-pink)", fontWeight: "bold" }}>
                        AI/ML Engineer
                    </span>
                </div>

                <p style={{ maxWidth: "600px", margin: "0 auto 2rem", fontSize: "1.1rem", lineHeight: "1.6", color: "#ccc" }}>
                    {portfolioData.objective.substring(0, 100)}...
                </p>

                <div style={{ display: "flex", gap: "20px", justifyContent: "center", marginBottom: "3rem" }}>
                    <a href={portfolioData.github} target="_blank" rel="noopener noreferrer" className="glass-card" style={{ padding: "15px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRadius: "50%" }}>
                        <FaGithub size={24} color="white" />
                    </a>
                    <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className="glass-card" style={{ padding: "15px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRadius: "50%" }}>
                        <FaLinkedin size={24} color="#0077b5" />
                    </a>
                    <a href={`mailto:${portfolioData.email}`} className="glass-card" style={{ padding: "15px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRadius: "50%" }}>
                        <FaEnvelope size={24} color="#EA4335" />
                    </a>
                </div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary"
                    onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
                >
                    Explore Work
                </motion.button>
            </motion.div>
        </section>
    );
};

export default Hero;
