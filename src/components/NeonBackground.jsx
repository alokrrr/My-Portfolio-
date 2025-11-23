// src/components/NeonBackground.jsx
import React, { useEffect, useRef } from "react";

const NeonBackground = () => {
  const containerRef = useRef();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      el.style.setProperty("--nx", `${x}deg`);
      el.style.setProperty("--ny", `${y}deg`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div ref={containerRef} aria-hidden className="pointer-events-none fixed inset-0 -z-10 neon-bg">
      <div className="neon-layer neon-layer-1" />
      <div className="neon-layer neon-layer-2" />
      <div className="neon-orbs">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
        <span className="orb orb-4" />
      </div>
    </div>
  );
};

export default NeonBackground;
