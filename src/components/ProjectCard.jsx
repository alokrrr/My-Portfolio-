// src/components/ProjectCard.jsx
import React from "react";

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-emerald-500/40 transition-all shadow-lg hover:shadow-emerald-900/20">
      {project.image && (
        <img src={project.image} alt={project.title} className="w-full h-40 object-cover rounded-md mb-4" />
      )}
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-bold text-white">{project.title}</h3>
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-emerald-400 text-sm hover:text-emerald-300">View →</a>
      </div>
      <p className="text-slate-400 text-sm mb-4">{project.desc}</p>
      <p className="text-xs text-emerald-500/80 font-mono">{project.tech}</p>
    </div>
  );
};

export default ProjectCard;
