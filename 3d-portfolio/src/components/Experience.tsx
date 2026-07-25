import "./styles/Experience.css";

const Experience = () => {
  return (
    <div className="experience-section section-container">
      <div className="experience-container">
        <h2>
          My <span>Experience</span>
        </h2>
        <div className="experience-bubbles">
          <div className="experience-bubble">
            <div className="experience-bubble-glow"></div>
            <div className="experience-bubble-content">
              <h3>2026</h3>
              <h4>AI Full Stack Developer Intern</h4>
              <h5>Zidio Development</h5>
              <span className="experience-meta">
                May 2026 – Jul 2026 · Remote, India
              </span>
              <p>
                Contributed to full stack web development tasks spanning
                back-end services and application logic as part of a remote
                development team.
              </p>
            </div>
          </div>
          <div className="experience-bubble experience-bubble-alt">
            <div className="experience-bubble-glow"></div>
            <div className="experience-bubble-content">
              <h3>2024</h3>
              <h4>C++ Programming Developer Intern</h4>
              <h5>Rhombix Technologies</h5>
              <span className="experience-meta">
                Oct 2024 – Dec 2024 · Remote, Lahore, Punjab, Pakistan
              </span>
              <p>
                Selected as a C++ Programming Intern through a competitive
                selection process; gained hands-on experience in software
                development practices and real-world application
                development. Strengthened problem-solving and code
                optimization skills while collaborating with experienced
                developers on practical projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
