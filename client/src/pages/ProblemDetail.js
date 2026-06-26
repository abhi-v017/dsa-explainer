import React, { useState, useEffect } from "react";
import { ArrowLeft, Clock, Database, Lightbulb, BookOpen, Code, ChevronDown, CheckCircle } from "lucide-react";
import CodeViewer from "../components/CodeViewer";
import VisualSteps from "../components/VisualSteps";
import { problemsAPI } from "../utils/api";
import { useAuth } from "../context/AuthContext";

const Section = ({ title, icon, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={sStyles.section}>
      <button style={sStyles.sectionHeader} onClick={() => setOpen(!open)}>
        <div style={sStyles.sectionTitle}>{icon}{title}</div>
        <ChevronDown size={16} style={{ transform: open ? "rotate(180deg)" : "none", transition: "0.2s", color: "#4a5568" }} />
      </button>
      {open && <div style={sStyles.sectionBody}>{children}</div>}
    </div>
  );
};

const sStyles = {
  section: { border: "1px solid #1e2d4a", borderRadius: 12, overflow: "hidden" },
  sectionHeader: {
    width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "14px 20px", background: "#0f1629",
    border: "none", cursor: "pointer",
  },
  sectionTitle: {
    display: "flex", alignItems: "center", gap: 8,
    fontSize: 14, fontWeight: 600, color: "#e2e8f0",
  },
  sectionBody: { padding: 20, background: "#141b2d" },
};

const ProblemDetail = ({ problemId, onBack }) => {
  const { user } = useAuth();
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("unsolved");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await problemsAPI.getById(problemId);
        setProblem(res.data);
      } catch (e) { console.error(e); }
      setLoading(false);
    };
    load();
  }, [problemId]);

  const saveProgress = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await problemsAPI.saveProgress({ userId: user.uid, problemId, status, notes });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) { console.error(e); }
    setSaving(false);
  };

  if (loading) return (
    <div style={styles.loading}>
      <div className="skeleton" style={{ height: 32, width: 280, marginBottom: 12 }} />
      <div className="skeleton" style={{ height: 18, width: 200 }} />
    </div>
  );

  if (!problem) return <div style={styles.error}>Problem not found.</div>;

  return (
    <div style={styles.page}>
      {/* Back + Title */}
      <div style={styles.top}>
        <button style={styles.backBtn} onClick={onBack}>
          <ArrowLeft size={16} /> Back to Problems
        </button>
      </div>

      <div style={styles.titleRow}>
        <div>
          <h1 style={styles.title}>{problem.title}</h1>
          <div style={styles.meta}>
            <span className={`badge badge-${problem.difficulty?.toLowerCase()}`}>{problem.difficulty}</span>
            <span style={styles.category}>{problem.category}</span>
            <span style={styles.metaDivider}>·</span>
            <Clock size={12} color="#64748b" />
            <span style={styles.metaText}>{problem.timeComplexity}</span>
            <Database size={12} color="#64748b" />
            <span style={styles.metaText}>{problem.spaceComplexity}</span>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div style={styles.tags}>
        {problem.tags?.map((t) => <span key={t} className="tag">{t}</span>)}
      </div>

      <div style={styles.layout}>
        {/* Left column */}
        <div style={styles.left}>
          <Section title="Problem Description" icon={<BookOpen size={15} color="#3b82f6" />}>
            <p style={styles.desc}>{problem.description}</p>
          </Section>

          <Section title="Examples" icon={<Code size={15} color="#06b6d4" />}>
            {problem.examples?.map((ex, i) => (
              <div key={i} style={styles.example}>
                <div style={styles.exampleLabel}>Example {i + 1}</div>
                <div style={styles.exIO}><span style={styles.ioLabel}>Input:</span> <code style={styles.ioCode}>{ex.input}</code></div>
                <div style={styles.exIO}><span style={styles.ioLabel}>Output:</span> <code style={styles.ioCode}>{ex.output}</code></div>
                {ex.explanation && <div style={styles.explanation}>💡 {ex.explanation}</div>}
              </div>
            ))}
          </Section>

          <Section title="Constraints" icon={<span style={{ fontSize: 14 }}>⚠️</span>}>
            <ul style={styles.constraints}>
              {problem.constraints?.map((c, i) => (
                <li key={i} style={styles.constraint}>
                  <code style={styles.constraintCode}>{c}</code>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Approach & Intuition" icon={<Lightbulb size={15} color="#f59e0b" />}>
            <p style={styles.approach}>{problem.approach}</p>
          </Section>
        </div>

        {/* Right column */}
        <div style={styles.right}>
          <Section title="Step-by-Step Visualization" icon={<span style={{ fontSize: 14 }}>🎬</span>}>
            <VisualSteps steps={problem.visualSteps} />
          </Section>

          <Section title="Solution Code" icon={<Code size={15} color="#8b5cf6" />}>
            <CodeViewer solutions={problem.solutions} />
          </Section>

          {/* Progress tracker */}
          {user && (
            <div style={styles.progressCard}>
              <div style={styles.progressTitle}><CheckCircle size={15} color="#10b981" /> Track Progress</div>
              <select value={status} onChange={(e) => setStatus(e.target.value)} style={styles.select}>
                <option value="unsolved">Not Attempted</option>
                <option value="attempted">Attempted</option>
                <option value="solved">Solved ✓</option>
                <option value="review">Needs Review</option>
              </select>
              <textarea
                placeholder="Personal notes (approach, edge cases, aha moments)..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                style={styles.noteArea}
                rows={4}
              />
              <button style={styles.saveBtn} onClick={saveProgress} disabled={saving}>
                {saved ? "✓ Saved!" : saving ? "Saving..." : "Save Progress"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { maxWidth: 1200, margin: "0 auto", padding: "24px 24px 48px" },
  loading: { maxWidth: 1200, margin: "0 auto", padding: 24 },
  error: { textAlign: "center", padding: 48, color: "#64748b" },
  top: { marginBottom: 20 },
  backBtn: {
    display: "flex", alignItems: "center", gap: 6,
    background: "none", border: "1px solid #1e2d4a",
    borderRadius: 8, padding: "7px 14px",
    color: "#94a3b8", cursor: "pointer", fontSize: 13,
    transition: "all 0.2s",
  },
  titleRow: { marginBottom: 12 },
  title: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 28, fontWeight: 700, color: "#e2e8f0", marginBottom: 10,
  },
  meta: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  category: {
    fontSize: 13, color: "#3b82f6", fontWeight: 500,
    background: "rgba(59,130,246,0.08)", padding: "2px 10px",
    borderRadius: 20, border: "1px solid rgba(59,130,246,0.15)",
  },
  metaDivider: { color: "#2d3a50" },
  metaText: { fontSize: 12, color: "#64748b", fontFamily: "'JetBrains Mono', monospace" },
  tags: { display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 24 },
  layout: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 20,
  },
  left: { display: "flex", flexDirection: "column", gap: 16 },
  right: { display: "flex", flexDirection: "column", gap: 16 },
  desc: { fontSize: 15, color: "#94a3b8", lineHeight: 1.7 },
  example: {
    background: "#0a0e1a", border: "1px solid #1e2d4a",
    borderRadius: 8, padding: 14, marginBottom: 10,
    display: "flex", flexDirection: "column", gap: 6,
  },
  exampleLabel: { fontSize: 11, fontWeight: 700, color: "#3b82f6", textTransform: "uppercase", letterSpacing: "0.5px" },
  exIO: { display: "flex", gap: 8, alignItems: "flex-start", fontSize: 13 },
  ioLabel: { color: "#64748b", fontWeight: 600, minWidth: 60 },
  ioCode: {
    fontFamily: "'JetBrains Mono', monospace",
    color: "#e2e8f0", background: "#141b2d",
    padding: "2px 6px", borderRadius: 4, fontSize: 12,
  },
  explanation: { fontSize: 13, color: "#94a3b8", fontStyle: "italic", marginTop: 4 },
  constraints: { listStyle: "none", display: "flex", flexDirection: "column", gap: 8 },
  constraint: { display: "flex", alignItems: "center", gap: 8 },
  constraintCode: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 13, color: "#06b6d4",
    background: "rgba(6,182,212,0.06)",
    padding: "3px 8px", borderRadius: 6,
    border: "1px solid rgba(6,182,212,0.12)",
  },
  approach: { fontSize: 15, color: "#94a3b8", lineHeight: 1.7 },
  progressCard: {
    background: "#0f1629",
    border: "1px solid #1e2d4a",
    borderRadius: 12, padding: 20,
    display: "flex", flexDirection: "column", gap: 12,
  },
  progressTitle: {
    display: "flex", alignItems: "center", gap: 8,
    fontSize: 14, fontWeight: 600, color: "#e2e8f0",
  },
  select: {
    width: "100%", padding: "8px 12px",
    background: "#141b2d", border: "1px solid #1e2d4a",
    borderRadius: 8, color: "#e2e8f0", fontSize: 14,
    cursor: "pointer",
  },
  noteArea: {
    width: "100%", padding: "10px 12px",
    background: "#141b2d", border: "1px solid #1e2d4a",
    borderRadius: 8, color: "#e2e8f0", fontSize: 14,
    resize: "vertical", fontFamily: "'Inter', sans-serif",
    lineHeight: 1.6,
  },
  saveBtn: {
    padding: "9px 20px", borderRadius: 8,
    background: "rgba(16,185,129,0.1)",
    border: "1px solid rgba(16,185,129,0.25)",
    color: "#10b981", cursor: "pointer", fontSize: 14, fontWeight: 500,
    transition: "all 0.2s",
  },
};

export default ProblemDetail;
