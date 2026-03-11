// ─────────────────────────────────────────────────────────────
// main.jsx  –  React entry point
//
// This is the very first JavaScript file that runs.
// It finds the <div id="root"> in index.html and mounts
// the React app tree inside it.
// ─────────────────────────────────────────────────────────────

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // Global base styles
import App from "./App.jsx";

// Mount the App component into the #root div in index.html
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
