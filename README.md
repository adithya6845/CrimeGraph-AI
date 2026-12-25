# CrimeGraph AI

CrimeGraph AI is a synthetic-data investigation-support prototype. It loads CSV records from `data/synthetic/`, processes them through an in-process Bronze/Silver/Gold-style pipeline, builds a NetworkX graph, and exposes investigative data through a FastAPI API and React dashboard. The records and findings are synthetic and intended for human review only; they are not proof of guilt and must not be used for punitive decisions.

## Verified features

- Local CSV ingestion and normalization through `databricks/lakehouse_engine.py`.
- In-memory NetworkX graph construction with degree and betweenness metrics, greedy-modularity communities, bridge-node detection, case/entity subgraphs, shortest paths, and node-removal simulation.
- Deterministic rule/regex narrative entity and relationship extraction, suspicious-pattern detection, investigation-lead generation, evidence lookup, audit entries, and What-If responses.
- FastAPI endpoints for the dashboard, cases, network exploration, entity details, leads, patterns, evidence, investigation, and What-If analysis.
- React/TypeScript/Vite dashboard pages for dashboard, cases, network, leads, patterns, evidence, What-If scenarios, lakehouse status, and audit logs.
- Frontend mock-data fallbacks when the API is unavailable.
- Optional `CrimeGraphAI/import_graph.py` importer for reading `workspace.default.criminal_network_gold` from Databricks SQL and writing relationships to Neo4j. This importer is separate from the local backend graph path.

The local backend does not require a Databricks workspace or Neo4j server. It uses the checked-in synthetic CSVs and NetworkX. The optional LLM path uses the NVIDIA NIM-compatible OpenAI API only when `NVIDIA_API_KEY` is configured; deterministic fallbacks remain available without it.

## Tech stack

- **Backend:** Python 3.11+, FastAPI, Pydantic, Uvicorn, NetworkX, pytest
- **Frontend:** React 19, TypeScript, Vite, Cytoscape, Tailwind CSS, Recharts, Lucide React
- **Optional integrations:** OpenAI-compatible NVIDIA NIM API, Databricks SQL Connector, Neo4j
- **Data:** checked-in synthetic CSV files under `data/synthetic/`

## Repository structure

```text
.
├── api/                 # Serverless FastAPI entry point
├── backend/app/         # API, graph, analytics, services, schemas, and AI/NLP code
├── CrimeGraphAI/        # Optional Databricks-to-Neo4j importer
├── data/synthetic/      # Synthetic CSV inputs and generator
├── databricks/          # Local lakehouse-style pipeline
├── frontend/            # React/Vite dashboard
├── tests/               # Backend test suite
├── requirements.txt     # Root backend/test dependencies
├── docker-compose.yml   # Unverified deployment configuration
└── vercel.json          # Vercel build and serverless routing configuration
```

`frontend/screenshot.png` is a checked-in dashboard screenshot.

## Local setup and run

From the repository root:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload
```

In a second terminal:

```bash
cd frontend
npm ci
npm run dev
```

Open <http://localhost:5173>. The API is at <http://127.0.0.1:8000>; interactive API documentation is at <http://127.0.0.1:8000/docs>. Vite proxies `/api` requests to the backend.

To run the backend tests from the repository root:

```bash
python -m pytest tests -v
```

To run frontend checks from `frontend/`:

```bash
npm run lint
npm run build
```

The checked-in CSVs are ready to use. To regenerate them (overwriting the sample data), run:

```bash
python data/synthetic/generate_synthetic_data.py
```

## Optional integrations

For the Databricks-to-Neo4j importer only, copy `.env.example` to `.env`, fill in authorized test-environment credentials, install `CrimeGraphAI/requirements.txt`, and run the importer from the repository root. Never commit `.env` or real credentials. For the optional backend LLM path, export `NVIDIA_API_KEY` before starting the server; without it, deterministic responses are used.

## Status and limitations

This is a prototype/demo backed by synthetic data, not a production investigative system. Authentication, authorization, production data governance, privacy controls, and operational security are not implemented. The local backend uses NetworkX rather than a live Neo4j adapter. The repository's `docker-compose.yml` references Dockerfiles that are not present and contains deployment settings that have not been validated, so the documented local Python/Node workflow is the supported run path. Review all generated leads and relationships with qualified humans.
