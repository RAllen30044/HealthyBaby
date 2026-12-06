import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { Toaster } from "react-hot-toast";


if (!sessionStorage.getItem("visitStarted")) {
  localStorage.clear();
  sessionStorage.setItem("visitStarted", "true");
}
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Toaster />
    <App />
  </React.StrictMode>,
);
