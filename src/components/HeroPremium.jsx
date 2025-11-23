// src/components/HeroPremium.jsx
import React, { useRef, useEffect } from "react";
import { Code } from "lucide-react";

const HeroPremium = ({ data }) => {
  const cardRef = useRef();

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--tx", `${px * 10}deg`);
      el.style.setProperty("--ty", `${py * -6}deg`);
      el.style.setProperty("--translateX", `${px * -8}px`);
      el.style.setProperty("--translateY", `${py * -8}px`);
    };
    const reset = () => {
      el.style.setProperty("--tx", `0deg`);
      el.style.setProperty("--ty", `0deg`);
      el.style.setProperty("--translateX", `0px`);
      el.style.setProperty("--translateY", `0px`);
    };
    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", reset);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <section id="about" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-300 bg-emerald-500/6 px-3 py-1 rounded-full">
            Open to opportunities • {data.location}
          </div>

          <h1 className="mt-6 text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
            <span className="block text-slate-200">Hello — I’m</span>
            <span className="relative inline-block mt-2 hero-name" title={data.name}>
              <span className="initial-a" aria-hidden>A</span>
              <span className="name-gradient">{data.name}</span>
            </span>
            <span className="block text-lg md:text-xl mt-4 text-slate-400 font-medium">{data.role} — building ML & Data products that ship to users.</span>
          </h1>

          <p className="mt-6 max-w-xl text-slate-400">
            {data.about}
            <strong className="text-emerald-300 ml-2">SGPA: {data.education[0].grade.replace('SGPA: ','')}</strong>
          </p>

          <div className="mt-8 flex gap-4 items-center">
            <a href="#projects" className="px-5 py-3 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-900 rounded-lg font-semibold shadow-lg transform-gpu transition hover:scale-[1.02]">
              View Projects <Code className="inline-block ml-2" />
            </a>

            <a href="/resume.pdf" className="px-4 py-3 border border-slate-800 rounded-lg text-slate-300 hover:border-emerald-400 transition">
              Download Resume
            </a>
          </div>

          <div className="mt-8 flex gap-8">
            <div>
              <div className="text-xs text-slate-400">Projects</div>
              <div className="text-lg font-bold text-white">3+</div>
            </div>
            <div>
              <div className="text-xs text-slate-400">Internships</div>
              <div className="text-lg font-bold text-white">1</div>
            </div>
            <div>
              <div className="text-xs text-slate-400">Open to</div>
              <div className="text-lg font-bold text-white">Data & ML Roles</div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex justify-center">
          <div
            ref={cardRef}
            className="w-full max-w-md bg-[rgba(17,24,39,0.65)] backdrop-blur-lg border border-slate-800 rounded-2xl p-6 shadow-2xl transform-gpu"
            style={{ transform: "perspective(1000px) rotateX(var(--ty)) rotateY(var(--tx)) translate3d(var(--translateX), var(--translateY), 0)", transition: "transform 120ms linear" }}
          >
            <div className="text-xs text-emerald-300 mb-3">Live snippet</div>
            <div className="bg-slate-900 p-4 rounded-lg border border-slate-800">
              <pre className="text-xs font-mono text-emerald-300 leading-snug">
                <code>import pandas as pd</code><br />
                <code>from sklearn.ensemble import RandomForestClassifier</code><br />
                <code>model = RandomForestClassifier()</code><br />
                <code>model.fit(X_train, y_train)</code>
              </pre>
            </div>

            <div className="mt-4 text-sm text-slate-400">
              <div className="flex items-center gap-3">
                <div className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-300">Python</div>
                <div className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-300">Scikit-learn</div>
                <div className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-300">Streamlit</div>
              </div>
            </div>
          </div>

          <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-3xl bg-gradient-to-tr from-emerald-400/30 to-cyan-400/10 pointer-events-none" />
        </div>
      </div>

      <div className="absolute inset-0 -z-20 flex items-center justify-center pointer-events-none">
        <span className="big-A" aria-hidden>A</span>
      </div>
    </section>
  );
};

export default HeroPremium;
