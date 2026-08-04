# CIS6005 Computational Intelligence Project Template

## Module
CIS6005 Computational Intelligence

## Project Status
Phase 02 environment setup completed on July 25, 2026. Dataset selection, experiments, competition-specific results, and full application features are still pending.

## Phase 02 Environment Setup
- Windows environment validated on July 25, 2026
- Node.js `v24.18.0`
- npm `12.0.1`
- Python `3.11.9`
- pip `26.1.2` from the project virtual environment
- Frontend stack: Next.js `16.2.11`, React `19.2.8`, React DOM `19.2.8`, TypeScript, Tailwind CSS 4, ESLint
- Backend stack: FastAPI starter application with a `/health` endpoint
- Verification report: `evidence/phase-02/phase-02-setup-verification.md`

## Competition Name
TODO: Add the selected Kaggle competition name.

## Problem Statement
TODO: Describe the prediction or classification problem based on the chosen competition.

## Proposed Solution
TODO: Summarize the intended machine-learning approach after the dataset and evaluation plan are confirmed.

## Technology Stack
- Python for data processing, modelling, and API development
- Jupyter notebooks for exploratory analysis and experimentation
- FastAPI for backend inference services
- Next.js 16 App Router for the frontend application
- React 19 and TypeScript for the user interface
- Tailwind CSS 4 for frontend styling
- YAML and environment files for configuration

## Folder Overview
- `backend/`: FastAPI starter backend and backend-specific requirements
- `frontend/`: validated Next.js 16 App Router frontend setup
- `data/`: raw, interim, processed, external, and sample datasets
- `notebooks/`: staged notebooks for EDA and model development
- `src/`: reusable project modules for data, features, models, and utilities
- `models/`: saved model artifacts and metadata
- `submissions/`: Kaggle submission files and submission evidence notes
- `experiments/`: configs, logs, and recorded experiment outputs
- `docs/`: architecture material, report assets, and references
- `evidence/`: screenshots and assignment evidence collected from actual work

## Local Setup
Activate the Python virtual environment in PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Run the frontend from the project root:

```powershell
Set-Location frontend
npm run dev
```

Run the backend from the project root:

```powershell
.\.venv\Scripts\python.exe -m uvicorn backend.app.main:app --reload
```

Run tests from the project root:

```powershell
.\.venv\Scripts\python.exe -m pytest
```

## Kaggle Submission Evidence
TODO: Store actual submission CSV files, screenshots, and leaderboard records in `submissions/` and `evidence/kaggle/`.

## Academic Integrity
All results, references, screenshots, leaderboard evidence, and report content must come from actual completed work. Do not invent dataset details, metrics, conclusions, citations, or competition outcomes.
