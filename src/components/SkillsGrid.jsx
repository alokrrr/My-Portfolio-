// src/components/SkillsGrid.jsx
import React from "react";

const SkillBar = ({ skill, level = 70 }) => {
  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <div className="text-sm text-slate-300">{skill}</div>
        <div className="text-xs text-slate-400">{level}%</div>
      </div>
      <div className="bg-slate-800 h-2 rounded overflow-hidden">
        <div style={{ width: `${level}%` }} className="h-2 bg-emerald-400" />
      </div>
    </div>
  );
};

const SkillsGrid = ({ skills }) => {
  const left = skills.slice(0, Math.ceil(skills.length / 2));
  const right = skills.slice(Math.ceil(skills.length / 2));

  return (
    <section id="skills-premium" className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 grid md:grid-cols-2 gap-6">
          {/* Left column */}
          <div>
            <h4 className="text-white font-bold mb-4">Key Skills</h4>
            {left.map((s) => (
              <SkillBar key={s} skill={s} level={75} />
            ))}
          </div>

          {/* Right column */}
          <div>
            <h4 className="text-white font-bold mb-4">Tools & Libraries</h4>
            {right.map((s) => (
              <SkillBar key={s} skill={s} level={70} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsGrid;
