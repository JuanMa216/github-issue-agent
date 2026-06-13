# github-issue-agent

Sistema multi-agente en Node.js que obtiene issues abiertos de un repositorio de GitHub, los clasifica por tipo y prioridad usando IA, y genera respuestas sugeridas automáticamente.

## Pipeline

```
┌─────────────────────────────────────────────────────────────┐
│                      GitHub API                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                   fetchAgent.js                      │   │
│  │  Obtiene issues abiertos del repositorio             │   │
│  └────────────┬─────────────────────────────────────────┘   │
│               │ issues[]                                    │
│               ▼                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                classifierAgent.js                    │   │
│  │  Por cada issue (secuencial, con rate limiting):     │   │
│  │   - LLM: clasifica tipo (bug/feature/question/...)  │   │
│  │   - LLM: asigna prioridad (high/medium/low)          │   │
│  └────────────┬─────────────────────────────────────────┘   │
│               │ issues[].classification                     │
│               ▼                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                responseAgent.js                      │   │
│  │  Por cada issue (secuencial, con rate limiting):     │   │
│  │   - LLM: genera respuesta sugerida                   │   │
│  │   - LLM: recomienda acción (CLOSE/ASSIGN/LABEL/...)  │   │
│  └────────────┬─────────────────────────────────────────┘   │
│               │ issues[].classification + .generated        │
│               ▼                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                  orchestrator.js                     │   │
│  │  Coordina el pipeline completo y muestra resultados  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Requisitos previos

- Node.js 18+
- Una API key de [OpenRouter](https://openrouter.ai/)
- Un token de acceso personal de [GitHub](https://github.com/settings/tokens) con permisos `repo` o `public_repo`

## Instalación

```bash
git clone <repo-url>
cd github-issue-agent
npm install
```

## Configuración

Copia el archivo de ejemplo y completa tus credenciales:

```bash
cp .env.example .env
```

Edita `.env` con tus claves:

```
OPENROUTER_API_KEY=sk-or-v1-tu-api-key-aqui
GITHUB_TOKEN=github_pat_tu-token-aqui
```

## Uso

```bash
npm start
```

El proyecto está configurado para consultar issues de un repositorio específico. Puedes configurar el repositorio editando `orchestrator.js` (variables `owner` y `repo`).

## Ejemplo de output esperado

```
[fetchAgent] Obteniendo issues de octocat/Hello-World...
[fetchAgent] 3 issues encontrados.

[classifierAgent] Clasificando issues...
[classifierAgent] Clasificación completada.

[responseAgent] Generando respuestas sugeridas...
[responseAgent] Respuestas generadas.

=== RESULTADOS ===

Issue #1: "Error al iniciar sesión"
  Tipo: bug
  Prioridad: high
  Respuesta sugerida: "Gracias por reportar este error. Vamos a revisarlo."
  Acción: INVESTIGATE

Issue #2: "¿Cómo contribuyo al proyecto?"
  Tipo: question
  Prioridad: low
  Respuesta sugerida: "Revisa nuestra guía de contribución en CONTRIBUTING.md"
  Acción: CLOSE

Issue #3: "Mejorar la documentación de API"
  Tipo: documentation
  Prioridad: medium
  Respuesta sugerida: "Buena sugerencia, agregaremos más ejemplos."
  Acción: LABEL
```

## Stack

- **Node.js** con ES Modules (`"type": "module"`)
- **@octokit/rest** — cliente oficial de la GitHub API
- **openai** SDK — conectado a **OpenRouter** como proveedor de IA
- **Modelo**: `google/gemma-4-31b-it:free`
- **dotenv** — manejo de variables de entorno

## Agentes

| Agente | Archivo | Función |
|--------|---------|---------|
| Fetch | `src/agents/fetchAgent.js` | Obtiene issues abiertos vía GitHub API |
| Classifier | `src/agents/classifierAgent.js` | Clasifica tipo y prioridad con IA |
| Response | `src/agents/responseAgent.js` | Genera respuesta y acción sugerida con IA |
| Orchestrator | `src/orchestrator.js` | Coordina el pipeline completo |
