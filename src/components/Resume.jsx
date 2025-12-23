import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { portfolioData } from "../data/portfolioData";
import { FaDownload } from "react-icons/fa";

const Resume = () => {
    const resumeRef = useRef();

    const handleDownload = async () => {
        const element = resumeRef.current;
        const canvas = await html2canvas(element, { scale: 2 });
        const data = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(data, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save("Krishna_Chaitanya_Katam_Resume.pdf");
    };

    return (
        <section id="resume" className="container" style={{ padding: "100px 20px", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <h2 className="section-title">Interactive Resume</h2>

            <button onClick={handleDownload} className="btn-primary" style={{ marginBottom: "2rem", display: "flex", alignItems: "center", gap: "10px" }}>
                <FaDownload /> Download PDF
            </button>

            <div
                ref={resumeRef}
                className="glass-card"
                style={{
                    width: "100%",
                    maxWidth: "800px",
                    padding: "40px",
                    color: "white",
                    background: "rgba(10, 10, 20, 0.95)" // Slightly darker for readability
                }}
            >
                <header style={{ borderBottom: "1px solid var(--glass-border)", paddingBottom: "20px", marginBottom: "20px", textAlign: "center" }}>
                    <h1 style={{ margin: "0 0 10px 0", color: "var(--accent-purple)", fontFamily: "var(--font-display)" }}>{portfolioData.name}</h1>
                    <p style={{ margin: "0 0 10px 0", fontSize: "1.2rem" }}>{portfolioData.role}</p>
                    <p style={{ margin: "0", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                        {portfolioData.email} | {portfolioData.phone} | {portfolioData.location}
                    </p>
                    <a href={portfolioData.linkedin} style={{ color: "var(--accent-cyan)", fontSize: "0.9rem" }}>LinkedIn</a>
                </header>

                <div style={{ marginBottom: "20px" }}>
                    <h3 style={{ borderBottom: "2px solid var(--accent-pink)", paddingBottom: "5px", display: "inline-block", marginBottom: "15px" }}>OBJECTIVE</h3>
                    <p style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>{portfolioData.objective}</p>
                </div>

                <div style={{ marginBottom: "20px" }}>
                    <h3 style={{ borderBottom: "2px solid var(--accent-pink)", paddingBottom: "5px", display: "inline-block", marginBottom: "15px" }}>EDUCATION</h3>
                    {portfolioData.education.map((edu, index) => (
                        <div key={index} style={{ marginBottom: "15px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold" }}>
                                <span>{edu.institution}</span>
                                <span>{edu.duration}</span>
                            </div>
                            <div>{edu.degree}</div>
                            <div style={{ color: "var(--accent-cyan)" }}>{edu.score}</div>
                        </div>
                    ))}
                </div>

                <div style={{ marginBottom: "20px" }}>
                    <h3 style={{ borderBottom: "2px solid var(--accent-pink)", paddingBottom: "5px", display: "inline-block", marginBottom: "15px" }}>PROJECTS</h3>
                    {portfolioData.projects.map((proj, index) => (
                        <div key={index} style={{ marginBottom: "15px" }}>
                            <div style={{ fontWeight: "bold", fontSize: "1.1rem" }}>{proj.title}</div>
                            <p style={{ margin: "5px 0" }}>{proj.description}</p>
                            <ul style={{ paddingLeft: "20px", margin: "5px 0" }}>
                                {proj.details.map((d, i) => <li key={i} style={{ fontSize: "0.9rem" }}>{d}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>

                <div style={{ marginBottom: "20px" }}>
                    <h3 style={{ borderBottom: "2px solid var(--accent-pink)", paddingBottom: "5px", display: "inline-block", marginBottom: "15px" }}>SKILLS</h3>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                        <div>
                            <strong>Languages:</strong> {portfolioData.skills.languages.join(", ")}<br />
                            <strong>Libraries:</strong> {portfolioData.skills.libraries.join(", ")}
                        </div>
                        <div>
                            <strong>Concepts:</strong> {portfolioData.skills.concepts.join(", ")}<br />
                            <strong>Tools:</strong> {portfolioData.skills.tools.join(", ")}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Resume;
