// Orchestrator: coordinates the fetch, classify, and respond agents
// orchestrator.js - Coordina el pipeline de agentes

import { fetchIssues } from "./agents/fetchAgent.js";
import { classifyIssues } from "./agents/classifierAgent.js";
import { generateResponses } from "./agents/responseAgent.js";

export async function runPipeline(owner, repo) {
  console.log(`\nIniciando pipeline para ${owner}/${repo}`);
  console.log("=".repeat(50));

  // Paso 1: Obtener issues
  const issues = await fetchIssues(owner, repo);

  if (issues.length === 0) {
    console.log("No se encontraron issues abiertos.");
    return;
  }

  // Paso 2: Clasificar issues
  const classified = await classifyIssues(issues);

  // Paso 3: Generar respuestas
  const results = await generateResponses(classified);

  // Paso 4: Mostrar resultados
  console.log("\nRESULTADOS FINALES");
  console.log("=".repeat(50));

  results.forEach((issue) => {
    console.log(`\n🔹 Issue #${issue.id}: ${issue.title}`);
    console.log(`   URL: ${issue.url}`);
    console.log(`   Tipo: ${issue.classification.type}`);
    console.log(`   Prioridad: ${issue.classification.priority}`);
    console.log(`   Razón: ${issue.classification.reason}`);
    console.log(`   Acción sugerida: ${issue.generated.suggestedAction}`);
    console.log(`   Respuesta sugerida:\n   "${issue.generated.suggestedResponse}"`);
  });

  console.log("\n" + "=".repeat(50));
  console.log("Pipeline completado.");

  return results;
}