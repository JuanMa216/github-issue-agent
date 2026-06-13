// Response agent: generates and posts AI-driven replies to issues
// responseAgent.js - Redacta una respuesta o acción sugerida para cada issue

import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function generateResponses(classifiedIssues) {
  console.log("\n[responseAgent] Generando respuestas sugeridas...");

  const withResponses = [];
  for (const issue of classifiedIssues) {
    const { type, priority } = issue.classification;

    const response = await client.chat.completions.create({
      model: "google/gemma-4-31b-it:free",
      messages: [
        {
          role: "system",
          content: `Eres un maintainer experto de proyectos open source en GitHub.
Tu tarea es redactar una respuesta profesional y útil para un issue.
Responde SOLO con un JSON válido con esta estructura:
{
  "suggestedResponse": "texto de la respuesta al issue",
  "suggestedAction": "CLOSE" | "ASSIGN" | "LABEL" | "INVESTIGATE"
}
No agregues texto adicional, solo el JSON.`,
        },
        {
          role: "user",
          content: `Título: ${issue.title}
Descripción: ${issue.body}
Tipo: ${type}
Prioridad: ${priority}`,
        },
      ],
    });

    const raw = response.choices[0].message.content
      .trim()
      .replace(/^```json\n?/, "")
      .replace(/^```\n?/, "")
      .replace(/```$/, "")
      .trim();
    const generated = JSON.parse(raw);

    withResponses.push({ ...issue, generated });

    await new Promise((res) => setTimeout(res, 10000));
  }

  console.log("[responseAgent] Respuestas generadas.");
  return withResponses;
}