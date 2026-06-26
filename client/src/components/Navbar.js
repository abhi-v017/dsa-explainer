import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Code2, BookOpen, LogOut, LogIn, Menu, X, Bookmark, LayoutDashboard } from "lucide-react";

const Navbar = ({ currentPage, setCurrentPage }) => {
  const { user, signInWithGoogle, logOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Problems", icon: <LayoutDashboard size={15} /> },
    { id: "bookmarks", label: "Bookmarks", icon: <Bookmark size={15} /> },
  ];

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        {/* Logo */}
        <button style={styles.logo} onClick={() => setCurrentPage("home")}>
          <div style={styles.logoIcon}>
            <Code2 size={18} color="#3b82f6" />
          </div>
          <span style={styles.logoText}>DSA<span style={{ color: "#3b82f6" }}>Explain</span></span>
        </button>

        {/* Desktop Nav */}
        <div style={styles.navLinks}>
          {navItems.map((item) => (
            <button
              key={item.id}
              style={{ ...styles.navLink, ...(currentPage === item.id ? styles.navLinkActive : {}) }}
              onClick={() => setCurrentPage(item.id)}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </div>

        {/* Auth */}
        <div style={styles.authArea}>
          {user ? (
            <div style={styles.userArea}>
              <img src={user.photoURL} alt={user.displayName} style={styles.avatar} />
              <span style={styles.userName}>{user.displayName?.split(" ")[0]}</span>
              <button style={styles.logoutBtn} onClick={logOut} title="Sign Out">
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <button style={styles.signInBtn} onClick={signInWithGoogle}>
              <LogIn size={15} /> Sign in with Google
            </button>
          )}
          <button style={styles.mobileToggle} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={styles.mobileMenu}>
          {navItems.map((item) => (
            <button
              key={item.id}
              style={{ ...styles.mobileNavLink, ...(currentPage === item.id ? styles.navLinkActive : {}) }}
              onClick={() => { setCurrentPage(item.id); setMobileOpen(false); }}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

const styles = {
  nav: {
    position: "sticky", top: 0, zIndex: 100,
    background: "rgba(10,14,26,0.9)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid #1e2d4a",
  },
  inner: {
    maxWidth: 1200, margin: "0 auto",
    padding: "0 24px", height: 60,
    display: "flex", alignItems: "center", gap: 24,
  },
  logo: {
    display: "flex", alignItems: "center", gap: 10,
    background: "none", border: "none", cursor: "pointer",
    textDecoration: "none",
  },
  logoIcon: {
    width: 34, height: 34,
    background: "rgba(59,130,246,0.1)",
    border: "1px solid rgba(59,130,246,0.2)",
    borderRadius: 8,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  logoText: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 18, fontWeight: 700, color: "#e2e8f0",
  },
  navLinks: { display: "flex", gap: 4, flex: 1 },
  navLink: {
    display: "flex", alignItems: "center", gap: 6,
    padding: "6px 12px", borderRadius: 8,
    background: "none", border: "none", cursor: "pointer",
    color: "#94a3b8", fontSize: 14, fontWeight: 500,
    transition: "all 0.2s",
  },
  navLinkActive: { background: "rgba(59,130,246,0.12)", color: "#3b82f6" },
  authArea: { display: "flex", alignItems: "center", gap: 12, marginLeft: "auto" },
  userArea: { display: "flex", alignItems: "center", gap: 8 },
  avatar: { width: 28, height: 28, borderRadius: "50%", border: "2px solid #1e2d4a" },
  userName: { fontSize: 14, color: "#94a3b8", fontWeight: 500 },
  logoutBtn: {
    display: "flex", alignItems: "center", padding: 6,
    background: "none", border: "1px solid #1e2d4a",
    borderRadius: 8, cursor: "pointer", color: "#94a3b8",
    transition: "all 0.2s",
  },
  signInBtn: {
    display: "flex", alignItems: "center", gap: 6,
    padding: "7px 14px", borderRadius: 8,
    background: "rgba(59,130,246,0.1)",
    border: "1px solid rgba(59,130,246,0.25)",
    color: "#3b82f6", cursor: "pointer", fontSize: 13, fontWeight: 500,
  },
  mobileToggle: {
    display: "none", background: "none", border: "none",
    cursor: "pointer", color: "#94a3b8",
    "@media (max-width: 640px)": { display: "flex" },
  },
  mobileMenu: {
    display: "flex", flexDirection: "column",
    padding: "8px 16px 16px",
    borderTop: "1px solid #1e2d4a",
  },
  mobileNavLink: {
    display: "flex", alignItems: "center", gap: 8,
    padding: "10px 12px", borderRadius: 8,
    background: "none", border: "none", cursor: "pointer",
    color: "#94a3b8", fontSize: 14, textAlign: "left",
  },
};

export default Navbar;
