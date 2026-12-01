# CrimeGraph AI



CrimeGraph AI is an investigation-support demonstration that turns synthetic, fragmented crime records into a searchable criminal-network graph. It combines a local data pipeline, entity and relationship extraction, graph analytics, explainable investigation leads, evidence tracing, and graph-backed “What-If” scenarios.



> **Responsible use:** This project uses synthetic/demo data. Its outputs are potential leads that require authorized human review; it must not be used to assert guilt or make punitive decisions. Do not upload real personal or investigative records without appropriate security, privacy, and legal review.
> 


**Live demo:** [crime-graph-ai-three.vercel.app](https://crime-graph-ai-three.vercel.app)



## Features



- Bronze → Silver → Gold processing for synthetic crime datasets.
- 
- Entity and relationship extraction for people, phones, vehicles, locations, organizations, accounts, and case IDs.
- 
- Local in-memory NetworkX graph engine with an optional Neo4j adapter.
- 
- Graph metrics such as degree, betweenness centrality, PageRank, and communities.
- 
- Explainable leads with rationale, evidence chains, confidence scores, and recommended actions.
- 
- Evidence provenance and What-If shortest-path or node-removal scenarios.
- 
- FastAPI endpoints for dashboards, cases, networks, leads, patterns, evidence, audit logs, and pipeline status.
- 
- React/TypeScript dashboard with Cytoscape.js visualization and Recharts.
- 


## Technology



- React, TypeScript, Vite, Tailwind CSS, Cytoscape.js, and Recharts.
- 
- Python 3.11+, FastAPI, Pydantic, Uvicorn, NetworkX, Requests, `python-dotenv`, and Pytest.
- 
- Local synthetic data with optional Databricks, Neo4j, and external LLM integrations.
- 


## Local setup



```bash

python -m venv .venv

source .venv/bin/activate

pip install -r requirements.txt

cp .env.example .env

```



Set only the integration variables you intend to use and keep `.env` out of version control. The local fallbacks are intended to work without external services.



Run the backend from the repository root:



```bash

python data/synthetic/generate_synthetic_data.py

python databricks/lakehouse_engine.py

python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload

```



Run the frontend in a second terminal:



```bash

cd frontend

npm install

npm run dev

```



The API is available at `http://127.0.0.1:8000`; the Vite client uses `http://localhost:5173`.



## Tests and build



```bash

python -m pytest tests -v

cd frontend

npm run lint

npm run build

```



The hosted demo and outputs are illustrative. This repository is not production law-enforcement software.



## License



No license is declared in the repository metadata, and no license file is present. All rights remain with the copyright holder unless the owner adds an explicit license.











