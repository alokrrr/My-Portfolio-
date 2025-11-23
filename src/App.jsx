// src/App.jsx
import React from "react";

// ---- IMPORT COMPONENTS (WITH .jsx EXTENSION) ----
import NeonBackground from "./components/NeonBackground.jsx";
import HeroPremium from "./components/HeroPremium.jsx";
import SkillsGrid from "./components/SkillsGrid.jsx";
import MetricsBar from "./components/MetricsBar.jsx";
import Timeline from "./components/Timeline.jsx";
import ProjectsPremium from "./components/ProjectsPremium.jsx";
import MagneticCursor from "./components/MagneticCursor.jsx";

// ---------------------
// YOUR DATA
// ---------------------
const DATA = {
  name: "Alok Kumar Gupta",
  role: "Computer Engineering Student",
  location: " Pune, Maharashtra India",
  about:
    "Results-driven Computer Engineering student with strong skills in Machine Learning, Data Analytics, and real-world model deployment.",

  skills: [
    "Python",
    "C++",
    "DSA",
    "Machine Learning",
    "Data Analysis",
    "SQL",
    "Power BI",
    "OpenCV",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "HTML/CSS/JS",
  ],

  education: [
    {
      degree: "B.E. Computer Engineering",
      school: "SPPU",
      year: "2023 - 2027",
      grade: " 8.5",
    },
  ],

  experience: [
    {
      role: "Data Analytics Intern",
      company: "Panch Shakti Films & Studio",
      period: "Apr 2025 - Sep 2025",
      location: "Pune",
      desc: "Built Power BI dashboards, automated data cleaning pipelines, and analyzed engagement patterns.",
    },
    {
      role: "Secretary",
      company: "E-Cell JSPM NTC",
      period: "Sep 2024 - May 2025",
      location: "Pune",
      desc: "Organized events, automated workflows, and improved team operations.",
    },
  ],

  projects: [
    {
      title: "Diabetes Prediction Model",
      tech: "Python, Scikit-learn, Streamlit",
      desc: "ML model using Decision Trees with preprocessing & batch CSV prediction.",
      link: "https://github.com/alokrrr/Diabetes-Prediction.git",
    },
    {
      title: "Whiteboard OpenCV System",
      tech: "OpenCV, Python, Image Processing",
      desc: "Automatically detects whiteboards and applies perspective correction for clean documents.",
      link: "https://github.com/alokrrr/Whiteboard-OpenCV-Project.git",
    },
    {
      title: "Ticket-Verse-Buddy",
      tech: "Web Dev, Analytics",
      desc: "Museum ticket booking system with real-time availability and analytics dashboard.",
      link: "https://github.com/alokrrr/ticket-verse-buddy.git",
    },
  ],
};

// -------------------------
// MAIN APP COMPONENT
// -------------------------
export default function App() {
  return (
    <div className="bg-slate-950 min-h-screen text-slate-300 overflow-x-hidden">

      {/* 🔥 Neon Background */}
      <NeonBackground />

      {/* 🔥 Hero Section */}
      <HeroPremium data={DATA} />

      {/* 🔥 Metrics (Projects / Internships / SGPA) */}
      <MetricsBar
        projects={DATA.projects.length}
        internships={1}
        sgpa={DATA.education[0].grade.replace("SGPA: ", "")}
      />

      {/* 🔥 Skills */}
      <SkillsGrid skills={DATA.skills} />

      {/* 🔥 Projects */}
      <ProjectsPremium projects={DATA.projects} />

      {/* 🔥 Experience Timeline */}
      <section id="experience" className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-white mb-6">Experience</h2>
          <Timeline items={DATA.experience} />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} {DATA.name} — Portfolio v2.0 Premium
      </footer>
    </div>
  );
}
