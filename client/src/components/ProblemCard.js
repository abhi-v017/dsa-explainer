import React from "react";
import { Bookmark, BookmarkCheck, Clock, Database, ArrowRight, CheckCircle } from "lucide-react";

const categoryColors = {
  Arrays: "#3b82f6",
  Stack: "#8b5cf6",
  "Binary Search": "#06b6d4",
  "Dynamic Programming": "#f59e0b",
  Design: "#ec4899",
  "Linked List": "#10b981",
  Tree: "#84cc16",
  Graph: "#f97316",
};

const ProblemCard = ({ problem, onClick, isBookmarked, onToggleBookmark, isSolved }) => {
  const categoryColor = categoryColors[problem.category] || "#3b82f6";

  const handleBookmark = (e) => {
    e.stopPropagation();
    onToggleBookmark(problem.id);
  };

  return (
    <div style={styles.card} onClick={onClick} className="fade-in">
      {/* Header */}
      <div style={styles.header}>
        <div style={{ ...styles.categoryDot, background: categoryColor + "22", border: `1px solid ${categoryColor}44` }}>
          <span style={{ ...styles.categoryLabel, color: categoryColor }}>{problem.category}</span>
        </div>
        <div style={styles.headerRight}>
          {isSolved && <CheckCircle size={14} color="#10b981" title="Solved" />}
          <button style={styles.bookmarkBtn} onClick={handleBookmark}>
            {isBookmarked ? <BookmarkCheck size={16} color="#3b82f6" /> : <Bookmark size={16} color="#4a5568" />}
          </button>
        </div>
      </div>

      {/* Title */}
      <h3 style={styles.title}>{problem.title}</h3>

      {/* Description */}
      <p style={styles.description}>{problem.description?.slice(0, 100)}...</p>

      {/* Tags */}
      <div style={styles.tags}>
        {problem.tags?.slice(0, 3).map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <div style={styles.metrics}>
          <span style={styles.metric}>
            <Clock size={11} color="#94a3b8" />
            {problem.timeComplexity}
          </span>
          <span style={styles.metric}>
            <Database size={11} color="#94a3b8" />
            {problem.spaceComplexity}
          </span>
        </div>
        <div style={styles.footerRight}>
          <span className={`badge badge-${problem.difficulty?.toLowerCase()}`}>{problem.difficulty}</span>
          <ArrowRight size={14} color="#3b82f6" />
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: "#141b2d",
    border: "1px solid #1e2d4a",
    borderRadius: 12, padding: 20,
    cursor: "pointer",
    display: "flex", flexDirection: "column", gap: 12,
    transition: "all 0.2s",
    "&:hover": { borderColor: "#3b82f6", background: "#1a2235" },
  },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  categoryDot: {
    display: "inline-flex", alignItems: "center",
    padding: "3px 10px", borderRadius: 20,
  },
  categoryLabel: { fontSize: 11, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" },
  headerRight: { display: "flex", alignItems: "center", gap: 8 },
  bookmarkBtn: {
    background: "none", border: "none", cursor: "pointer",
    display: "flex", padding: 2, borderRadius: 4,
  },
  title: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 16, fontWeight: 600, color: "#e2e8f0",
    lineHeight: 1.3,
  },
  description: {
    fontSize: 13, color: "#64748b", lineHeight: 1.6,
    flex: 1,
  },
  tags: { display: "flex", flexWrap: "wrap", gap: 6 },
  footer: {
    display: "flex", alignItems: "center",
    justifyContent: "space-between", marginTop: 4,
    paddingTop: 12, borderTop: "1px solid #1e2d4a",
  },
  metrics: { display: "flex", gap: 12 },
  metric: {
    display: "flex", alignItems: "center", gap: 4,
    fontSize: 11, color: "#64748b",
    fontFamily: "'JetBrains Mono', monospace",
  },
  footerRight: { display: "flex", alignItems: "center", gap: 8 },
};

export default ProblemCard;
