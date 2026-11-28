import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);

// Explanation:
// - StrictMode helps identify potential problems in development.
// - createRoot starts the React application.
// - BrowserRouter enables page navigation using URLs.
// - index.css connects your global CSS.
// - App connects your main application.
// - <App /> displays your application.
