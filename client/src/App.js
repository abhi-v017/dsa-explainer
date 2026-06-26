import React, { useState } from "react";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProblemDetail from "./pages/ProblemDetail";
import Bookmarks from "./pages/Bookmarks";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProblemId, setSelectedProblemId] = useState(null);

  const handleSelectProblem = (id) => {
    setSelectedProblemId(id);
    setCurrentPage("detail");
  };

  const handleBack = () => {
    setSelectedProblemId(null);
    setCurrentPage("home");
  };

  const renderPage = () => {
    if (currentPage === "detail" && selectedProblemId) {
      return <ProblemDetail problemId={selectedProblemId} onBack={handleBack} />;
    }
    if (currentPage === "bookmarks") {
      return <Bookmarks onSelectProblem={handleSelectProblem} />;
    }
    return <Home onSelectProblem={handleSelectProblem} />;
  };

  return (
    <AuthProvider>
      <div style={{ minHeight: "100vh", background: "#0a0e1a" }}>
        <Navbar currentPage={currentPage} setCurrentPage={(p) => { setCurrentPage(p); setSelectedProblemId(null); }} />
        <main>{renderPage()}</main>
      </div>
    </AuthProvider>
  );
}

export default App;
