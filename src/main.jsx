import React from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { Analytics } from "@vercel/analytics/react";
import "@fontsource/jetbrains-mono/latin-400.css";
import "./index.css";
import App from "./App";
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
    <Analytics />
  </React.StrictMode>,
);
