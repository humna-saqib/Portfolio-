import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My education <span>&</span>
          <br /> journey
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>BS Software Engineering</h4>
                <h5>UMT Lahore</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Mar 2023 – Mar 2027. Currently in my 8th semester, focused on
              Machine Learning, Deep Learning, NLP, Web Development, Data
              Structures & Algorithms, OOP, and Database Systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Rector Award</h4>
                <h5>UMT Lahore</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Awarded the Rector Award in Spring 2025 for outstanding academic
              performance.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Dean's Award</h4>
                <h5>UMT Lahore</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Awarded the Dean's Award in both Fall 2024 and Spring 2024 for
              academic excellence.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Business Development Mastery</h4>
                <h5>LiveX, UMT</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Certification covering the fundamentals of business development
              alongside my software engineering coursework.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
