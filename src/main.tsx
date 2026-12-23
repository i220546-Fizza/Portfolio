import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/instrument-sans";
import "./styles/index.css";
import { App } from "./App";

const Router = import.meta.env.MODE === "single" ? HashRouter : BrowserRouter;

createRoot(document.getElementById("root")!).render(
  <StrictMode><Router><App /></Router></StrictMode>,
);
