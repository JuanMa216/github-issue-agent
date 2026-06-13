// Classifier agent: categorizes issues using an LLM via OpenRouter
// classifierAgent.js - Clasifica y prioriza issues usando IA

import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function classifyIssues(issues) {
  console.log("\n[classifierAgent] Clasificando issues...");

  const classified = [];
  for (const issue of issues) {
    const response = await client.chat.completions.create({
      model: "google/gemma-4-31b-it:free",
      messages: [
        {
          role: "system",
          content: `Eres un agente experto en análisis de issues de GitHub.
Debes clasificar el issue recibido y responder SOLO con un JSON válido con esta estructura:
{
  "type": "bug" | "feature" | "question" | "documentation" | "other",
  "priority": "high" | "medium" | "low",
  "reason": "explicación breve de la clasificación"
}
No agregues texto adicional, solo el JSON.`,
        },
        {
          role: "user",
          content: `Título: ${issue.title}\nDescripción: ${issue.body}\nLabels: ${issue.labels.join(", ") || "ninguna"}`,
        },
      ],
    });

    const raw = response.choices[0].message.content
      .trim()
      .replace(/^```json\n?/, "")
      .replace(/^```\n?/, "")
      .replace(/```$/, "")
      .trim();
    const classification = JSON.parse(raw);

    classified.push({ ...issue, classification });

    await new Promise((res) => setTimeout(res, 10000));
  }

  console.log("[classifierAgent] Clasificación completada.");
  return classified;
}