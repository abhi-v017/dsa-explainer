import React, { useState, useEffect, useCallback } from "react";
import { Search, SlidersHorizontal, TrendingUp, BookOpen, CheckCircle, Zap, RefreshCw } from "lucide-react";
import ProblemCard from "../components/ProblemCard";
import { problemsAPI } from "../utils/api";
import { useAuth } from "../context/AuthContext";

const CATEGORIES = ["All", "Arrays", "Stack", "Binary Search", "Dynamic Programming", "Design", "Linked List", "Tree", "Graph"];
const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];

const StatCard = ({ icon, label, value, color }) => (
  <div style={{ ...sStyles.stat, borderColor: color + "22" }}>
    <div style={{ ...sStyles.statIcon, background: color + "18", color }}>{icon}</div>
    <div>
      <div style={sStyles.statValue}>{value}</div>
      <div style={sStyles.statLabel}>{label}</div>
    </div>
  </div>
);
const sStyles = {
  stat: {
    display: "flex", alignItems: "center", gap: 12,
    background: "#141b2d", border: "1px solid",
    borderRadius: 10, padding: "14px 16px", flex: 1,
  },
  statIcon: {
    width: 36, height: 36, borderRadius: 8,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  statValue: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: "#e2e8f0" },
  statLabel: { fontSize: 12, color: "#64748b" },
};

const Home = ({ onSelectProblem }) => {
  const { user } = useAuth();
  const [problems, setProblems] = useState([]);
  const [stats, setStats] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [solved, setSolved] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

  const loadProblems = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, sRes] = await Promise.all([
        problemsAPI.getAll({ category, difficulty, search }),
        problemsAPI.getStats(),
      ]);
      setProblems(pRes.data.problems || []);
      setStats(sRes.data);
    } catch (e) {
      console.error(e);
      setProblems([]);
    }
    setLoading(false);
  }, [category, difficulty, search]);

  useEffect(() => { loadProblems(); }, [loadProblems]);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      problemsAPI.getUserBookmarks(user.uid),
      problemsAPI.getUserProgress(user.uid),
    ]).then(([bRes, pRes]) => {
      setBookmarks(bRes.data.bookmarks || []);
      const s = (pRes.data.progress || []).filter((p) => p.status === "solved").map((p) => p.problemId);
      setSolved(s);
    }).catch(() => {});
  }, [user]);

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await problemsAPI.seed();
      await loadProblems();
    } catch (e) { console.error(e); }
    setSeeding(false);
  };

  const toggleBookmark = async (problemId) => {
    if (!user) return alert("Sign in to bookmark problems");
    try {
      const res = await problemsAPI.toggleBookmark({ userId: user.uid, problemId });
      setBookmarks((prev) =>
        res.data.bookmarked ? [...prev, problemId] : prev.filter((id) => id !== problemId)
      );
    } catch (e) { console.error(e); }
  };

  return (
    <div style={styles.page}>
      {/* Hero */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.badge}>
            <Zap size={12} color="#f59e0b" /> Interview Prep
          </div>
          <h1 style={styles.heroTitle}>
            Master DSA<br />
            <span style={styles.heroAccent}>One Problem at a Time</span>
          </h1>
          <p style={styles.heroSub}>
            Step-by-step visual explanations, multiple language solutions, and progress tracking for top coding interview problems.
          </p>
          {problems.length === 0 && !loading && (
            <button style={styles.seedBtn} onClick={handleSeed} disabled={seeding}>
              {seeding ? <><RefreshCw size={14} className="spin" /> Seeding...</> : "🚀 Load Problems"}
            </button>
          )}
        </div>
      </div>

      {/* Stats */}
      {stats && (
        <div style={styles.stats}>
          <StatCard icon={<BookOpen size={16} />} label="Total Problems" value={stats.total} color="#3b82f6" />
          <StatCard icon={<CheckCircle size={16} />} label="Easy" value={stats.difficulties?.Easy || 0} color="#10b981" />
          <StatCard icon={<TrendingUp size={16} />} label="Medium" value={stats.difficulties?.Medium || 0} color="#f59e0b" />
          <StatCard icon={<Zap size={16} />} label="Hard" value={stats.difficulties?.Hard || 0} color="#ef4444" />
        </div>
      )}

      {/* Filters */}
      <div style={styles.filters}>
        <div style={styles.searchWrap}>
          <Search size={15} color="#4a5568" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
          <input
            type="text"
            placeholder="Search problems, tags, categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
        </div>
        <div style={styles.filterRow}>
          <SlidersHorizontal size={14} color="#64748b" />
          <div style={styles.filterTabs}>
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                style={{ ...styles.filterTab, ...(difficulty === d ? styles.filterTabActive : {}) }}
                onClick={() => setDifficulty(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
        <div style={styles.categoryRow}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              style={{ ...styles.categoryChip, ...(category === c ? styles.categoryChipActive : {}) }}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Problem Grid */}
      <div style={styles.grid}>
        {loading
          ? Array(6).fill(0).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 220, borderRadius: 12 }} />
            ))
          : problems.length === 0
          ? <div style={styles.empty}>No problems found. Try adjusting your filters or load the seed data.</div>
          : problems.map((p) => (
              <ProblemCard
                key={p.id}
                problem={p}
                onClick={() => onSelectProblem(p.id)}
                isBookmarked={bookmarks.includes(p.id)}
                onToggleBookmark={toggleBookmark}
                isSolved={solved.includes(p.id)}
              />
            ))
        }
      </div>
    </div>
  );
};

const styles = {
  page: { maxWidth: 1200, margin: "0 auto", padding: "32px 24px 60px" },
  hero: {
    marginBottom: 40,
    background: "linear-gradient(135deg, #0f1629 0%, #141b2d 100%)",
    border: "1px solid #1e2d4a",
    borderRadius: 16, padding: "40px 40px",
    position: "relative", overflow: "hidden",
  },
  heroContent: { position: "relative", zIndex: 1, maxWidth: 560 },
  badge: {
    display: "inline-flex", alignItems: "center", gap: 6,
    fontSize: 11, fontWeight: 600, color: "#f59e0b",
    background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)",
    padding: "4px 12px", borderRadius: 20, marginBottom: 16,
    fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase", letterSpacing: "0.5px",
  },
  heroTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 40, fontWeight: 700, color: "#e2e8f0",
    lineHeight: 1.2, marginBottom: 14,
  },
  heroAccent: {
    background: "linear-gradient(90deg, #3b82f6, #06b6d4)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
  },
  heroSub: { fontSize: 16, color: "#64748b", lineHeight: 1.6, marginBottom: 24 },
  seedBtn: {
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: "10px 24px", borderRadius: 10,
    background: "rgba(59,130,246,0.15)",
    border: "1px solid rgba(59,130,246,0.3)",
    color: "#3b82f6", cursor: "pointer", fontSize: 15, fontWeight: 600,
  },
  stats: { display: "flex", gap: 16, marginBottom: 32, flexWrap: "wrap" },
  filters: { marginBottom: 28, display: "flex", flexDirection: "column", gap: 12 },
  searchWrap: { position: "relative" },
  searchInput: {
    width: "100%", padding: "10px 12px 10px 38px",
    background: "#141b2d", border: "1px solid #1e2d4a",
    borderRadius: 10, color: "#e2e8f0", fontSize: 14,
  },
  filterRow: { display: "flex", alignItems: "center", gap: 10 },
  filterTabs: { display: "flex", gap: 4 },
  filterTab: {
    padding: "5px 14px", borderRadius: 20,
    background: "none", border: "1px solid #1e2d4a",
    color: "#64748b", cursor: "pointer", fontSize: 13,
    transition: "all 0.2s",
  },
  filterTabActive: {
    background: "rgba(59,130,246,0.12)",
    border: "1px solid rgba(59,130,246,0.3)",
    color: "#3b82f6",
  },
  categoryRow: { display: "flex", gap: 6, flexWrap: "wrap" },
  categoryChip: {
    padding: "4px 12px", borderRadius: 20,
    background: "#141b2d", border: "1px solid #1e2d4a",
    color: "#64748b", cursor: "pointer", fontSize: 12,
    transition: "all 0.2s",
  },
  categoryChipActive: {
    background: "rgba(6,182,212,0.1)",
    border: "1px solid rgba(6,182,212,0.25)",
    color: "#06b6d4",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
    gap: 16,
  },
  empty: {
    gridColumn: "1/-1", textAlign: "center",
    padding: 60, color: "#4a5568", fontSize: 15,
  },
};

export default Home;
