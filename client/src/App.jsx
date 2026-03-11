// ─────────────────────────────────────────────────────────────
// App.jsx  –  Root component with React Router
//
// This is the top-level React component.
// It sets up routing and renders the Navbar and pages.
// ─────────────────────────────────────────────────────────────

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Analytics from "./pages/Analytics";
import About from "./pages/About";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        {/* Navigation Bar */}
        <Navbar />

        {/* Page Content */}
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
