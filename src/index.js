// Entry point: initializes the orchestrator and starts the agent pipeline
// index.js - Entry point: inicializa el orchestrator y corre el pipeline

import { runPipeline } from "./orchestrator.js";

// Cambia estos valores por cualquier repositorio público de GitHub
const OWNER = "facebook";
const REPO = "react";

runPipeline(OWNER, REPO).catch((error) => {
  console.error("Error en el pipeline:", error.message);
  process.exit(1);
});