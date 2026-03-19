import "./styles/TechGrid.css";

const techCategories = [
  {
    title: "LANGUAGES",
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    title: "WEB TECHNOLOGIES",
    skills: ["HTML5", "CSS3", "Bootstrap", "React.js"],
  },
  {
    title: "BACKEND",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Auth"],
  },
  {
    title: "DATABASES",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "AI & TOOLS",
    skills: [
      "OpenCV",
      "MediaPipe",
      "Scikit-learn",
      "TensorFlow",
      "PyTorch",
      "NumPy",
      "Pandas",
      "Streamlit",
    ],
  },
  {
    title: "CORE & TOOLS",
    skills: ["DSA", "Operating Systems", "Git", "GitHub", "MS Excel"],
  },
];

const TechGrid = () => {
  return (
    <div className="techgrid-section section-container">
      <div className="techgrid-container">
        {techCategories.map((category) => (
          <div key={category.title} className="techgrid-card">
            <h4>{category.title}</h4>
            <div className="techgrid-tags">
              {category.skills.map((skill) => (
                <span key={skill} className="techgrid-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechGrid;
