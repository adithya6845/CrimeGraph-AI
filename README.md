# CrimeGraph AI

CrimeGraph AI is a synthetic-data investigation-support demo. It loads the CSV files in `data/synthetic/`, transforms them through a local Bronze/Silver/Gold-style pipeline, and builds an in-memory NetworkX graph used by a FastAPI service and a React dashboard.

> **Responsible use:** The bundled records and investigative findings are synthetic. Extraction and graph-analysis results are leads for human review, not proof of guilt. Do not use this demo to make punitive decisions or load real personal or investigative records without appropriate security, privacy, and legal review.

## What is implemented

- A local pipeline in `databricks/lakehouse_engine.py` that reads the synthetic CSVs, normalizes selected tables, and builds a combined relationship table. Despite the module name, the normal backend path is an in-process simulation and does not require a Databricks workspace.
- A FastAPI backend (`backend/app/main.py`) that bootstraps the pipeline and graph at startup. The graph implementation is `LocalNetworkXAdapter`; it provides degree and betweenness metrics, greedy-modularity communities, bridge flags, case/entity subgraphs, shortest paths, and node-removal simulation.
- Deterministic rule- and regex-based narrative entity/relationship extraction, pattern and investigation-lead generation, evidence lookups, audit entries, and What-If responses.
- A React, TypeScript, and Vite dashboard with pages for the dashboard, cases, network, leads, patterns, evidence, What-If scenarios, lakehouse status, and audit logs. Vite proxies `/api` requests to the local backend. The frontend also contains mock-data fallbacks when API requests fail.
- A separate `CrimeGraphAI/import_graph.py` script for importing a Databricks SQL table into Neo4j. This is not the graph adapter used by the local FastAPI backend.

This repository does **not** implement a Neo4j backend adapter or PageRank calculation. The separate importer requires Databricks and Neo4j services and expects the table `workspace.default.criminal_network_gold`.

## Requirements

- Python 3.11 or newer
- Node.js `^20.19.0` or `>=22.12.0`, plus npm

The local backend and frontend do not require Databricks, Neo4j, or API credentials.

## Local development

From the repository root, create and activate a Python virtual environment, then install the root requirements:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

Start the backend from the repository root:

```bash
python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload
```

The backend bootstraps its local pipeline and graph at startup. In another terminal, install the locked frontend dependencies and start Vite:

```bash
cd frontend
npm ci
npm run dev
```

Open <http://localhost:5173>. The API is at <http://127.0.0.1:8000>, and its interactive OpenAPI page is <http://127.0.0.1:8000/docs>.

The bundled CSVs are already present. If you intentionally need to regenerate them, run `python data/synthetic/generate_synthetic_data.py` from the repository root. **This command overwrites the CSV files in `data/synthetic/`; do not run it if you need to preserve the checked-in sample data.**

## API examples

Useful routes include:

- `GET /api/dashboard` and `GET /api/cases`
- `GET /api/network` and `GET /api/network/path?source_id=P001&target_id=P023`
- `GET /api/investigation-leads`, `GET /api/patterns`, and `GET /api/evidence/{evidence_id}`
- `POST /api/what-if` with a JSON body such as `{"query":"What happens if P017 is removed from the network?"}`

See `/docs` for the complete route and schema listing.

## Tests and frontend checks

With the Python environment active, run the backend tests from the repository root:

```bash
python -m pytest tests -v
```

Run the frontend checks from `frontend/`:

```bash
npm run lint
npm run build
```

The Oxlint command may report warnings; the build runs TypeScript project checks and a Vite production build.

## Optional Databricks-to-Neo4j import

The separate `CrimeGraphAI/import_graph.py` script uses the packages in `CrimeGraphAI/requirements.txt` and reads a `.env` file from the current working directory. Configure the variables shown in `.env.example` only if you intend to run this external import; the local FastAPI backend does not read that file. Never commit real tokens or passwords. The importer connects to external services and writes relationships into Neo4j, so use it only with an appropriately configured test or authorized environment.

No license file or declared license is included in this repository.
