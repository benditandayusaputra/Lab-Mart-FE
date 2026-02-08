import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { initGA } from "./utils/analytics";

// Initialize Google Analytics jika VITE_GA_MEASUREMENT_ID ada
if (import.meta.env.VITE_GA_MEASUREMENT_ID) {
  initGA();
  console.log("Google Analytics Initialized");
} else {
  console.warn("Google Analytics ID not found. Tracking disabled.");
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
