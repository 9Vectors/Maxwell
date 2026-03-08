# Maxwell.ai

AI-powered leadership intelligence platform built on three integrated frameworks: John Maxwell's 21 Irrefutable Laws of Leadership, the Measurement13 (M13) framework, and the TheGreyMatter.ai 9Vectors Ontology (9 vectors • 37 sub-vectors • 571 themes). Part of the TheGreyMatter.ai ecosystem.

## Overview

Maxwell.ai helps leaders assess, develop, and track leadership growth through:
- **21 Laws Browser** — all 21 laws displayed with definitions, organized by category (Foundation, Growth, Impact)
- **Assessment** — 21-question self-rating form (one per law), Claude-scored across Foundation/Growth/Impact with strengths, opportunities, and ranked recommendations
- **AI Insights** — Claude-powered, personalized coaching tied to specific laws and M13 attributes; regeneratable on demand
- **AI Chat** — conversational leadership coach available on demand (API ready)
- **Growth Tracker** — track score progression over time (planned)
- **Team Analysis** — analyze collective leadership patterns across teams (planned)

## Tech Stack

| Layer | Technology |
|---|---|
| Client | React 18, Vite, Tailwind CSS, Zustand, React Router |
| Server | Node.js, Express |
| AI | Anthropic Claude (`claude-sonnet-4-6`) via `@anthropic-ai/sdk` |
| Auth | Federated via thegreymatter.ai (JWT) |
| Infra | Azure App Service, Application Insights, Log Analytics |
| CI/CD | Azure DevOps Pipelines |
| Containers | Docker, nginx |

## Project Structure

```
Maxwell/
├── client/                  # React frontend (Vite)
│   └── src/
│       ├── components/
│       │   ├── Header.jsx           # Top navigation bar
│       │   ├── Sidebar.jsx          # Left nav (section switching)
│       │   ├── LandingPage.jsx      # Main shell — dashboard, laws, section routing
│       │   ├── AssessmentSection.jsx # 21-question form + Claude scoring + results
│       │   └── InsightsSection.jsx  # Claude-powered insights with regenerate
│       └── services/
│           ├── api.js               # API client (fetch wrapper)
│           └── store.js             # Zustand global state
├── server/                  # Express API
│   └── src/
│       ├── routes/
│       │   ├── api.js       # Laws, assessment, insights, chat endpoints
│       │   ├── auth.js      # Federation token validation
│       │   └── health.js    # Azure health/readiness/liveness probes
│       └── services/
│           └── claudeService.js  # Anthropic SDK — insights, assessment, chat
├── infra/
│   └── main.bicep           # Azure infrastructure as code
├── Dockerfile.client        # Multi-stage React build → nginx
├── Dockerfile.server        # Node.js production image
├── docker-compose.yml       # Local Docker environment
├── nginx.conf               # SPA routing + compression + security headers
└── azure-pipelines.yml      # CI/CD pipeline (build → dev → prod)
```

## Getting Started

### Prerequisites
- Node.js 20+
- An Anthropic API key
- (Optional) Docker

### Local Development

**1. Install dependencies**
```bash
npm run install:all
```

**2. Configure environment**
```bash
cp server/.env.example server/.env
# Edit server/.env and set ANTHROPIC_API_KEY
```

**3. Start dev servers**
```bash
npm run dev
```

| Service | URL |
|---|---|
| Client (React/Vite) | http://localhost:3000 |
| Server (Express API) | http://localhost:4000 |

### Docker (local)

```bash
docker-compose up --build
```

## Environment Variables

All server config lives in `server/.env` (gitignored). See `server/.env.example` for the full list.

| Variable | Required | Description |
|---|---|---|
| `ANTHROPIC_API_KEY` | Yes | Claude API key |
| `PORT` | No | Server port (default: 4000) |
| `NODE_ENV` | No | `development` or `production` |
| `CLIENT_URL` | No | CORS origin (default: http://localhost:3000) |
| `FEDERATION_URL` | Yes (prod) | TheGreyMatter.ai SSO endpoint |
| `APPLICATIONINSIGHTS_CONNECTION_STRING` | Yes (prod) | Azure monitoring |

## API Endpoints

### Laws
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/laws` | All 21 Laws |
| GET | `/api/laws/:id` | Single law by ID |
| GET | `/api/laws/category/:category` | Laws by category (Foundation/Growth/Impact) |

### Assessment
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/assessment/submit` | Submit answers, receive AI-scored results |

### AI (Claude-powered)
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/insights/generate` | Generate 3 personalized leadership insights |
| POST | `/api/chat` | Conversational leadership coaching |

### Health
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Basic health check (used by Azure) |
| GET | `/api/health/detailed` | Memory, uptime, dependency status |
| GET | `/api/health/ready` | Readiness probe |
| GET | `/api/health/live` | Liveness probe |

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/validate-token` | Validate federation token |
| POST | `/api/auth/refresh` | Refresh access token |
| GET | `/api/auth/session` | Get current session info |
| POST | `/api/auth/logout` | Invalidate session |

## AI Framework

The Claude integration in `server/src/services/claudeService.js` is grounded in three integrated frameworks injected into every system prompt:

### 1. Maxwell's 21 Laws of Leadership
Foundation (1-7), Growth (8-14), Impact (15-21)

### 2. Measurement13 (M13)
13 attributes across Competence, Character, and Chemistry domains

### 3. TheGreyMatter.ai 9Vectors Ontology
Sourced from `Full_Theme_Map_v4_Observability.json` v4.0 and compiled into `server/src/data/nineVectors.js`.

| Domain | Vectors | Sub-Vectors | Themes |
|---|---|---|---|
| Assets (What You Have) | Market, People, Finance | 14 | 196 |
| Processes (How You Operate) | Strategy, Operations, Execution | 11 | 157 |
| Structures (How You Are Organized) | Expectations, Governance, Entity | 12 | 218 |
| **Total** | **9** | **37** | **571** |

Claude cross-references all three frameworks in every response — citing the exact Maxwell Law, M13 attribute, vector, sub-vector, and theme relevant to each leadership situation. The ontology data file must not be hand-edited; regenerate from the source JSON if the schema changes.

## Azure Deployment

Infrastructure is defined in `infra/main.bicep` and deploys:
- App Service Plan (Linux, configurable SKU)
- Client Web App (static React build served via nginx)
- Server Web App (Node.js Express API)
- Application Insights + Log Analytics Workspace

The CI/CD pipeline in `azure-pipelines.yml` triggers on:
- `develop` branch → deploys to development environment
- `main` branch → deploys to production environment

**Before deploying**, update `azure-pipelines.yml`:
```yaml
azureSubscription: 'your-azure-subscription'  # Replace with your service connection name
```

And set `ANTHROPIC_API_KEY` as an application setting in the Azure portal (or via Bicep parameter) for the server Web App.

## Feature Status

| Feature | UI | API | Notes |
|---|---|---|---|
| 21 Laws Browser | Done | Done | All 21 laws with definitions, organized by category |
| Assessment | Done | Done | 21 questions → Claude scores Foundation/Growth/Impact |
| AI Insights | Done | Done | Claude-generated, regeneratable, priority-ranked |
| AI Chat | — | Done | `POST /api/chat` ready; UI not yet built |
| Dashboard Metrics | Placeholder | Done | Static values; not yet pulling from real data |
| Growth Tracker | — | — | Planned |
| Team Analysis | — | — | Planned |
| Auth (Federation) | — | Mocked | Needs real JWT validation against thegreymatter.ai |

## TheGreyMatter.ai Ecosystem

Maxwell.ai is one application in the TGM ecosystem. Authentication is federated — users log in via thegreymatter.ai and receive a JWT that is validated by this server against the federation endpoint.
