// src/components/ProjectsPremium.jsx
import React from "react";
import ProjectCard from "./ProjectCard.jsx";

const ProjectsPremium = ({ projects }) => {
  return (
    <section id="projects" className="py-16 bg-slate-900/40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">Featured Projects</h2>
          <p className="text-sm text-slate-400">Open-source & analytics-focused projects</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={i} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsPremium;
