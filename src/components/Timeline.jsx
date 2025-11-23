import React from "react";
import { Briefcase } from 'lucide-react';

const Timeline = ({ items }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center gap-3">
        <div className="p-2 bg-blue-500/10 rounded text-blue-400">
          <Briefcase size={20} />
        </div>
        <h3 className="text-lg font-bold text-white">Experience Timeline</h3>
      </div>

      <div className="relative">
        <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-800" />
        <div className="space-y-8 pl-12">
          {items.map((it, i) => (
            <div key={i} className="relative">
              <div className="absolute left-[-28px] top-1">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-900 border border-slate-800 shadow">
                  <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl hover:border-emerald-500 transition-all">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-slate-100">{it.role}</h4>
                    <div className="text-xs text-slate-400">{it.company} • <span className="text-slate-600">{it.location}</span></div>
                  </div>
                  <div className="text-xs font-mono text-emerald-400">{it.period}</div>
                </div>
                <p className="text-slate-400 text-sm mt-2">{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timeline;
