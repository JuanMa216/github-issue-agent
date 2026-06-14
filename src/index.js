import { runPipeline } from "./orchestrator.js";


const OWNER = "facebook";
const REPO = "react";

runPipeline(OWNER, REPO).catch((error) => {
  console.error("Error en el pipeline:", error.message);
  process.exit(1);
});