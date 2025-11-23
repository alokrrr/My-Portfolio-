// src/components/MetricsBar.jsx
import React from "react";

const Metric = ({ label, value }) => (
  <div className="text-center">
    <div className="text-2xl font-bold text-white">{value}</div>
    <div className="text-xs text-slate-400">{label}</div>
  </div>
);

const MetricsBar = ({ projects = 3, internships = 1, sgpa = "8.46" }) => {
  return (
    <section className="py-6">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex justify-around">
          <Metric label="Projects" value={projects} />
          <Metric label="Internships" value={internships} />
          <Metric label="SGPA" value={sgpa} />
        </div>
      </div>
    </section>
  );
};

export default MetricsBar;
