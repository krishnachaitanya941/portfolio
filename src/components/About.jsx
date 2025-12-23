import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { FaGraduationCap, FaTrophy, FaCertificate } from "react-icons/fa";

const About = () => {
    return (
        <section id="about" className="container" style={{ padding: "100px 20px" }}>
            <h2 className="section-title">About Me</h2>

            <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                <div style={{ textAlign: "center" }}>
                    <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#ddd" }}>
                        {portfolioData.objective}
                    </p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", marginTop: "2rem" }}>

                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        style={{ background: "rgba(255,255,255,0.05)", padding: "20px", borderRadius: "10px" }}
                    >
                        <div style={{ color: "var(--accent-purple)", fontSize: "2rem", marginBottom: "10px" }}><FaGraduationCap /></div>
                        <h3 style={{ marginBottom: "10px" }}>Education</h3>
                        {portfolioData.education.map((edu, i) => (
                            <div key={i} style={{ marginBottom: "10px", fontSize: "0.9rem" }}>
                                <div style={{ fontWeight: "bold" }}>{edu.degree}</div>
                                <div style={{ color: "var(--text-secondary)" }}>{edu.institution}</div>
                            </div>
                        ))}
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        style={{ background: "rgba(255,255,255,0.05)", padding: "20px", borderRadius: "10px" }}
                    >
                        <div style={{ color: "var(--accent-cyan)", fontSize: "2rem", marginBottom: "10px" }}><FaCertificate /></div>
                        <h3 style={{ marginBottom: "10px" }}>Certifications</h3>
                        <ul style={{ paddingLeft: "15px" }}>
                            {portfolioData.certifications.map((cert, i) => (
                                <li key={i} style={{ marginBottom: "5px", fontSize: "0.9rem" }}>{cert}</li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        style={{ background: "rgba(255,255,255,0.05)", padding: "20px", borderRadius: "10px" }}
                    >
                        <div style={{ color: "var(--accent-pink)", fontSize: "2rem", marginBottom: "10px" }}><FaTrophy /></div>
                        <h3 style={{ marginBottom: "10px" }}>Achievements</h3>
                        <ul style={{ paddingLeft: "15px" }}>
                            {portfolioData.achievements.map((ach, i) => (
                                <li key={i} style={{ marginBottom: "5px", fontSize: "0.9rem" }}>{ach}</li>
                            ))}
                        </ul>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
