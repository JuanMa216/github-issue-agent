// fetchAgent.js - Obtiene issues abiertos de un repositorio de GitHub
import { Octokit } from "@octokit/rest";
import dotenv from "dotenv";

dotenv.config();

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

export async function fetchIssues(owner, repo) {
  console.log(`\n[fetchAgent] Obteniendo issues de ${owner}/${repo}...`);

  const { data } = await octokit.issues.listForRepo({
    owner,
    repo,
    state: "open",
    per_page: 3,
  });

  const issues = data.map((issue) => ({
    id: issue.number,
    title: issue.title,
    body: issue.body || "Sin descripción",
    labels: issue.labels.map((l) => l.name),
    createdAt: issue.created_at,
    url: issue.html_url,
  }));

  console.log(`[fetchAgent] ${issues.length} issues encontrados.`);
  return issues;
}