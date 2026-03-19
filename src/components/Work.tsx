import "./styles/Work.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    id: "01",
    name: "Next-Gen Fitness Tracker",
    category: "AI & Computer Vision",
    period: "Apr 2025 – Jan 2026",
    tools: "Python, OpenCV, MediaPipe, gTTS, Pygame, Tkinter",
    description:
      "Real-time AI-based fitness tracking system using pose estimation for posture analysis, repetition counting, and voice feedback.",
    highlights: [
      "Designed and developed a real-time AI-based fitness tracking system using Python and OpenCV for posture analysis and repetition counting.",
      "Implemented pose estimation algorithms using MediaPipe to calculate joint angles dynamically, improving exercise accuracy and reducing incorrect posture detection.",
      "Integrated real-time voice feedback using gTTS and Pygame to provide corrective guidance during workouts.",
      "Built a Tkinter-based GUI application with workout logging, performance analytics, and session data storage.",
    ],
  },
  {
    id: "02",
    name: "AI-Powered Travel Planner",
    category: "Full-Stack AI Application",
    period: "Apr 2024 – Feb 2025",
    tools: "Python, LangChain, OpenAI API, Streamlit, REST APIs",
    description:
      "AI travel assistant chatbot with personalized itineraries, real-time flight & hotel search, and automated email delivery.",
    highlights: [
      "Developed an AI-powered travel assistant chatbot using LangChain and OpenAI API to generate personalized travel itineraries.",
      "Integrated RESTful APIs for real-time flight and hotel search with dynamic pricing and availability retrieval.",
      "Automated itinerary generation and email delivery workflows, improving system efficiency and user engagement.",
      "Designed and deployed a responsive Streamlit web application for seamless user interaction.",
    ],
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (box.length === 0) return;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project) => (
            <div className="work-box" key={project.id}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.id}</h3>
                  <div>
                    <h4>{project.name}</h4>
                    <p className="work-category">{project.category}</p>
                    <p className="work-period">{project.period}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                <div className="work-highlights">
                  <ul>
                    {project.highlights.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
