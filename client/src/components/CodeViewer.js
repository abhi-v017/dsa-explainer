import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

const LANGS = ["javascript", "python", "cpp"];
const LANG_LABELS = { javascript: "JavaScript", python: "Python", cpp: "C++" };

// Simple syntax highlight (no external dep required)
const tokenize = (code, lang) => {
  const keywords = {
    javascript: ["function", "return", "const", "let", "var", "if", "else", "for", "while", "new", "class", "of", "in"],
    python: ["def", "return", "if", "else", "elif", "for", "while", "in", "not", "and", "or", "class", "import", "from", "self"],
    cpp: ["int", "return", "if", "else", "for", "while", "void", "class", "public", "private", "vector", "unordered_map", "stack", "list", "bool", "size"],
  };
  const kws = keywords[lang] || [];
  const lines = code.split("\n");

  return lines.map((line, li) => {
    const tokens = [];
    let i = 0;
    while (i < line.length) {
      // Comment
      if (line[i] === "/" && line[i + 1] === "/") {
        tokens.push(<span key={i} style={{ color: "#4a5568" }}>{line.slice(i)}</span>);
        break;
      }
      // String
      if (line[i] === '"' || line[i] === "'") {
        const q = line[i];
        let j = i + 1;
        while (j < line.length && line[j] !== q) j++;
        tokens.push(<span key={i} style={{ color: "#10b981" }}>{line.slice(i, j + 1)}</span>);
        i = j + 1;
        continue;
      }
      // Number
      if (/\d/.test(line[i])) {
        let j = i;
        while (j < line.length && /[\d.]/.test(line[j])) j++;
        tokens.push(<span key={i} style={{ color: "#f59e0b" }}>{line.slice(i, j)}</span>);
        i = j;
        continue;
      }
      // Word
      if (/[a-zA-Z_]/.test(line[i])) {
        let j = i;
        while (j < line.length && /[a-zA-Z0-9_]/.test(line[j])) j++;
        const word = line.slice(i, j);
        const color = kws.includes(word) ? "#8b5cf6" : /^[A-Z]/.test(word) ? "#06b6d4" : "#e2e8f0";
        tokens.push(<span key={i} style={{ color }}>{word}</span>);
        i = j;
        continue;
      }
      // Operator-ish
      if ("(){}[].,;:=<>!+-*/%&|^~".includes(line[i])) {
        tokens.push(<span key={i} style={{ color: "#3b82f6" }}>{line[i]}</span>);
        i++;
        continue;
      }
      tokens.push(<span key={i}>{line[i]}</span>);
      i++;
    }
    return (
      <div key={li} style={{ display: "flex", minHeight: "1.5em" }}>
        <span style={numStyle}>{li + 1}</span>
        <span style={{ flex: 1 }}>{tokens}</span>
      </div>
    );
  });
};

const numStyle = {
  minWidth: 36, paddingRight: 12, color: "#2d3a50",
  userSelect: "none", textAlign: "right", fontSize: 12,
  fontFamily: "'JetBrains Mono', monospace",
};

const CodeViewer = ({ solutions }) => {
  const [lang, setLang] = useState("javascript");
  const [copied, setCopied] = useState(false);

  const code = solutions?.[lang] || "// No solution for this language yet";

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={styles.wrapper}>
      {/* Tabs */}
      <div style={styles.tabs}>
        {LANGS.map((l) => (
          <button
            key={l}
            style={{ ...styles.tab, ...(lang === l ? styles.tabActive : {}) }}
            onClick={() => setLang(l)}
          >
            {LANG_LABELS[l]}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <button style={styles.copyBtn} onClick={copy}>
          {copied ? <><Check size={13} color="#10b981" /> Copied</> : <><Copy size={13} /> Copy</>}
        </button>
      </div>

      {/* Code */}
      <div style={styles.codeArea}>
        <code style={styles.code}>{tokenize(code, lang)}</code>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    background: "#0a0e1a",
    border: "1px solid #1e2d4a",
    borderRadius: 12, overflow: "hidden",
  },
  tabs: {
    display: "flex", alignItems: "center",
    padding: "0 12px",
    background: "#0f1629",
    borderBottom: "1px solid #1e2d4a",
  },
  tab: {
    padding: "10px 14px",
    background: "none", border: "none", cursor: "pointer",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12, color: "#4a5568", fontWeight: 500,
    borderBottom: "2px solid transparent",
    transition: "all 0.2s",
  },
  tabActive: { color: "#3b82f6", borderBottomColor: "#3b82f6" },
  copyBtn: {
    display: "flex", alignItems: "center", gap: 5,
    padding: "5px 10px", borderRadius: 6,
    background: "rgba(59,130,246,0.08)",
    border: "1px solid rgba(59,130,246,0.15)",
    color: "#64748b", cursor: "pointer", fontSize: 12,
    fontFamily: "'JetBrains Mono', monospace",
  },
  codeArea: { padding: "16px 0", overflowX: "auto", maxHeight: 420, overflowY: "auto" },
  code: {
    display: "block",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 13, lineHeight: "1.7",
    whiteSpace: "pre",
  },
};

export default CodeViewer;
