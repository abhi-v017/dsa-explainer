import React, { useState, useEffect } from "react";
import { Bookmark, LogIn } from "lucide-react";
import ProblemCard from "../components/ProblemCard";
import { problemsAPI } from "../utils/api";
import { useAuth } from "../context/AuthContext";

const Bookmarks = ({ onSelectProblem }) => {
  const { user, signInWithGoogle } = useAuth();
  const [bookmarkedProblems, setBookmarkedProblems] = useState([]);
  const [bookmarkIds, setBookmarkIds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    const load = async () => {
      try {
        const bRes = await problemsAPI.getUserBookmarks(user.uid);
        const ids = bRes.data.bookmarks || [];
        setBookmarkIds(ids);
        if (ids.length > 0) {
          const probs = await Promise.all(ids.map((id) => problemsAPI.getById(id)));
          setBookmarkedProblems(probs.map((r) => r.data));
        }
      } catch (e) { console.error(e); }
      setLoading(false);
    };
    load();
  }, [user]);

  const toggleBookmark = async (problemId) => {
    try {
      const res = await problemsAPI.toggleBookmark({ userId: user.uid, problemId });
      if (!res.data.bookmarked) {
        setBookmarkedProblems((prev) => prev.filter((p) => p.id !== problemId));
        setBookmarkIds((prev) => prev.filter((id) => id !== problemId));
      }
    } catch (e) { console.error(e); }
  };

  if (!user) return (
    <div style={styles.gate}>
      <div style={styles.gateIcon}><Bookmark size={32} color="#3b82f6" /></div>
      <h2 style={styles.gateTitle}>Your Bookmarks</h2>
      <p style={styles.gateSub}>Sign in to save and track your favorite problems.</p>
      <button style={styles.signInBtn} onClick={signInWithGoogle}>
        <LogIn size={15} /> Sign in with Google
      </button>
    </div>
  );

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}><Bookmark size={22} color="#3b82f6" /> Bookmarks</h1>
          <p style={styles.sub}>{bookmarkedProblems.length} saved problem{bookmarkedProblems.length !== 1 ? "s" : ""}</p>
        </div>
      </div>

      {loading ? (
        <div style={styles.grid}>
          {Array(3).fill(0).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 220, borderRadius: 12 }} />
          ))}
        </div>
      ) : bookmarkedProblems.length === 0 ? (
        <div style={styles.empty}>
          <Bookmark size={40} color="#1e2d4a" />
          <p>No bookmarks yet. Start saving problems from the Problems page.</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {bookmarkedProblems.map((p) => (
            <ProblemCard
              key={p.id}
              problem={p}
              onClick={() => onSelectProblem(p.id)}
              isBookmarked={bookmarkIds.includes(p.id)}
              onToggleBookmark={toggleBookmark}
              isSolved={false}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  page: { maxWidth: 1200, margin: "0 auto", padding: "32px 24px 60px" },
  header: { marginBottom: 28 },
  title: {
    display: "flex", alignItems: "center", gap: 10,
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 28, fontWeight: 700, color: "#e2e8f0", marginBottom: 6,
  },
  sub: { fontSize: 14, color: "#64748b" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
    gap: 16,
  },
  empty: {
    display: "flex", flexDirection: "column", alignItems: "center",
    gap: 16, padding: 80, color: "#4a5568",
    textAlign: "center", fontSize: 15,
  },
  gate: {
    display: "flex", flexDirection: "column", alignItems: "center",
    gap: 16, padding: "80px 24px", textAlign: "center", maxWidth: 400, margin: "0 auto",
  },
  gateIcon: {
    width: 64, height: 64,
    background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)",
    borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center",
  },
  gateTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 24, fontWeight: 700, color: "#e2e8f0",
  },
  gateSub: { fontSize: 15, color: "#64748b" },
  signInBtn: {
    display: "flex", alignItems: "center", gap: 6,
    padding: "10px 20px", borderRadius: 10,
    background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.25)",
    color: "#3b82f6", cursor: "pointer", fontSize: 14, fontWeight: 500,
  },
};

export default Bookmarks;
