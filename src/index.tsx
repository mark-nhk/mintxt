import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import AppProvider from "./context";
import React from "react";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <React.StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </React.StrictMode>
);
