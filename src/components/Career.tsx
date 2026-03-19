import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My Education <span>&</span>
          <br /> Experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. in Computer Science & Data Science</h4>
                <h5>Acharya Institute of Technology, Bangalore</h5>
              </div>
              <h3>2022 – 2026</h3>
            </div>
            <p>
              Pursuing Bachelor of Engineering in Computer Science and Data
              Science with hands-on experience in full-stack development,
              AI/ML, and computer vision projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Higher Secondary Education (CBSE)</h4>
                <h5>Lions School, Mirzapur, India</h5>
              </div>
              <h3>2021</h3>
            </div>
            <p>
              Completed higher secondary education with a focus on science
              and mathematics, building a strong analytical foundation.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Secondary School (CBSE)</h4>
                <h5>Lions School, Mirzapur, India</h5>
              </div>
              <h3>2019</h3>
            </div>
            <p>
              Completed secondary school education, developing core academic
              skills and a passion for technology.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
