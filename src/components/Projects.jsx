import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectCard = ({ project, index }) => (
    <motion.div
        className="glass-card"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.2, duration: 0.5 }}
        viewport={{ once: true }}
        style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%"
        }}
    >
        <div>
            <h3 style={{ fontSize: "1.5rem", color: "var(--accent-cyan)", marginBottom: "0.5rem" }}>{project.title}</h3>
            <p style={{ color: "var(--text-secondary)", marginBottom: "1rem" }}>{project.description}</p>

            <div style={{ marginBottom: "1rem" }}>
                {project.techStack.map(tech => (
                    <span key={tech} style={{
                        fontSize: "0.8rem",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        background: "rgba(112, 0, 255, 0.2)",
                        color: "var(--accent-purple)",
                        marginRight: "8px",
                        display: "inline-block",
                        marginBottom: "5px"
                    }}>
                        {tech}
                    </span>
                ))}
            </div>

            <ul style={{ paddingLeft: "20px", marginBottom: "1.5rem", color: "#ddd" }}>
                {project.details.map((detail, i) => (
                    <li key={i} style={{ listStyleType: "disc", marginBottom: "8px" }}>{detail}</li>
                ))}
            </ul>
        </div>

        <div style={{ display: "flex", gap: "15px", marginTop: "auto" }}>
            {project.github !== "#" && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "5px", color: "white", textDecoration: "underline" }}>
                    <FaGithub /> Code
                </a>
            )}
            {project.link !== "#" && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "5px", color: "var(--accent-cyan)", textDecoration: "underline" }}>
                    <FaExternalLinkAlt /> Live Demo
                </a>
            )}
        </div>
    </motion.div>
);

const Projects = () => {
    return (
        <section id="projects" className="container" style={{ padding: "100px 20px" }}>
            <h2 className="section-title">Deployments</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "2rem" }}>
                {portfolioData.projects.map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} />
                ))}
            </div>
        </section>
    );
};

export default Projects;
