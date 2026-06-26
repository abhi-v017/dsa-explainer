import React, { useState } from "react";
import { Play, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

const VisualSteps = ({ steps, title }) => {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);

  const step = steps?.[current];

  React.useEffect(() => {
    if (!playing) return;
    if (current >= steps.length - 1) { setPlaying(false); return; }
    const t = setTimeout(() => setCurrent((c) => c + 1), 1500);
    return () => clearTimeout(t);
  }, [playing, current, steps]);

  const reset = () => { setCurrent(0); setPlaying(false); };
  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(steps.length - 1, c + 1));
  const play = () => { if (current === steps.length - 1) reset(); setPlaying(true); };

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <span style={styles.label}>Algorithm Walkthrough</span>
        <span style={styles.counter}>{current + 1} / {steps.length}</span>
      </div>

      {/* Progress bar */}
      <div style={styles.progressTrack}>
        <div style={{ ...styles.progressFill, width: `${((current + 1) / steps.length) * 100}%` }} />
      </div>

      {/* Step dots */}
      <div style={styles.dots}>
        {steps.map((_, i) => (
          <button
            key={i}
            style={{ ...styles.dot, ...(i === current ? styles.dotActive : i < current ? styles.dotDone : {}) }}
            onClick={() => { setPlaying(false); setCurrent(i); }}
          />
        ))}
      </div>

      {/* Current step */}
      <div style={styles.stepBox} key={current}>
        <div style={styles.stepNumber}>Step {step?.step}</div>
        <p style={styles.stepDesc}>{step?.description}</p>
        <div style={styles.highlight}>
          <code style={styles.highlightCode}>{step?.highlight}</code>
        </div>
      </div>

      {/* Controls */}
      <div style={styles.controls}>
        <button style={styles.ctrlBtn} onClick={reset} title="Reset">
          <RotateCcw size={14} />
        </button>
        <button style={{ ...styles.ctrlBtn, ...styles.ctrlNav }} onClick={prev} disabled={current === 0}>
          <ChevronLeft size={16} />
        </button>
        <button
          style={{ ...styles.ctrlBtn, ...styles.ctrlPlay }}
          onClick={playing ? () => setPlaying(false) : play}
        >
          {playing ? (
            <span style={styles.pauseIcon}>⏸</span>
          ) : (
            <><Play size={13} fill="white" /> {current === steps.length - 1 ? "Replay" : "Auto-play"}</>
          )}
        </button>
        <button style={{ ...styles.ctrlBtn, ...styles.ctrlNav }} onClick={next} disabled={current === steps.length - 1}>
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    background: "#0f1629",
    border: "1px solid #1e2d4a",
    borderRadius: 12, padding: 20,
    display: "flex", flexDirection: "column", gap: 16,
  },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  label: {
    fontSize: 12, fontWeight: 600, color: "#3b82f6",
    textTransform: "uppercase", letterSpacing: "0.5px",
    fontFamily: "'JetBrains Mono', monospace",
  },
  counter: { fontSize: 12, color: "#4a5568", fontFamily: "'JetBrains Mono', monospace" },
  progressTrack: {
    height: 3, background: "#1e2d4a", borderRadius: 2, overflow: "hidden",
  },
  progressFill: {
    height: "100%", background: "linear-gradient(90deg, #3b82f6, #06b6d4)",
    borderRadius: 2, transition: "width 0.4s ease",
  },
  dots: { display: "flex", gap: 6, justifyContent: "center" },
  dot: {
    width: 8, height: 8, borderRadius: "50%",
    background: "#1e2d4a", border: "none", cursor: "pointer",
    transition: "all 0.2s", padding: 0,
  },
  dotActive: { background: "#3b82f6", transform: "scale(1.4)" },
  dotDone: { background: "#10b981" },
  stepBox: {
    background: "#141b2d", border: "1px solid #1e2d4a",
    borderRadius: 10, padding: 20,
    animation: "fadeIn 0.3s ease",
    display: "flex", flexDirection: "column", gap: 10,
  },
  stepNumber: {
    fontSize: 11, fontWeight: 700, color: "#3b82f6",
    textTransform: "uppercase", letterSpacing: "0.5px",
    fontFamily: "'JetBrains Mono', monospace",
  },
  stepDesc: { fontSize: 15, color: "#e2e8f0", lineHeight: 1.6 },
  highlight: {
    display: "inline-flex",
    background: "rgba(59,130,246,0.08)",
    border: "1px solid rgba(59,130,246,0.15)",
    borderRadius: 6, padding: "4px 10px",
    alignSelf: "flex-start",
  },
  highlightCode: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12, color: "#06b6d4",
  },
  controls: { display: "flex", alignItems: "center", gap: 8, justifyContent: "center" },
  ctrlBtn: {
    display: "flex", alignItems: "center", gap: 5,
    padding: "7px 12px", borderRadius: 8,
    background: "#141b2d", border: "1px solid #1e2d4a",
    color: "#94a3b8", cursor: "pointer", fontSize: 13,
    transition: "all 0.2s",
  },
  ctrlNav: { padding: "7px 10px" },
  ctrlPlay: {
    background: "rgba(59,130,246,0.1)",
    border: "1px solid rgba(59,130,246,0.25)",
    color: "#3b82f6", fontWeight: 500, padding: "7px 16px",
  },
  pauseIcon: { fontSize: 14 },
};

export default VisualSteps;
