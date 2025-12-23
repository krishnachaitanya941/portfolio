import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const SkillBadge = ({ skill, index }) => (
    <motion.div
        className="glass-card"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: index * 0.05, duration: 0.3 }}
        viewport={{ once: true }}
        style={{
            padding: "10px 20px",
            display: "inline-block",
            margin: "10px",
            textAlign: "center",
            cursor: "default",
            minWidth: "100px"
        }}
    >
        <span style={{ fontWeight: "600", fontSize: "1rem" }}>{skill}</span>
    </motion.div>
);

const Skills = () => {
    return (
        <section id="skills" className="container" style={{ padding: "100px 20px" }}>
            <h2 className="section-title">Technical Arsenal</h2>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>

                <div>
                    <h3 style={{ color: "var(--accent-cyan)", marginBottom: "1rem" }}>Languages & Concepts</h3>
                    <div style={{ display: "flex", flexWrap: "wrap" }}>
                        {portfolioData.skills.languages.map((skill, i) => (
                            <SkillBadge key={skill} skill={skill} index={i} />
                        ))}
                        {portfolioData.skills.concepts.map((skill, i) => (
                            <SkillBadge key={skill} skill={skill} index={i + 10} />
                        ))}
                    </div>
                </div>

                <div>
                    <h3 style={{ color: "var(--accent-pink)", marginBottom: "1rem" }}>Libraries & Frameworks</h3>
                    <div style={{ display: "flex", flexWrap: "wrap" }}>
                        {portfolioData.skills.libraries.map((skill, i) => (
                            <SkillBadge key={skill} skill={skill} index={i + 20} />
                        ))}
                    </div>
                </div>

                <div>
                    <h3 style={{ color: "var(--accent-purple)", marginBottom: "1rem" }}>Tools & Platforms</h3>
                    <div style={{ display: "flex", flexWrap: "wrap" }}>
                        {portfolioData.skills.tools.map((skill, i) => (
                            <SkillBadge key={skill} skill={skill} index={i + 30} />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Skills;
