# Mastra

Mastra is a Zambia-first tender discovery, preparation and tracking platform for individuals, SMEs and established businesses.

> **Development status:** Milestone 1 — responsive tender-discovery frontend prototype. The current tender records are clearly marked sample data and are not live procurement notices. API persistence, authentication, publisher verification and submission integrations are not yet connected.

## Product principles

- Discover opportunities from attributed and verifiable sources.
- Help applicants assess requirements, prepare bids and track their own progress.
- Support external submission (for example, an official procurement portal) and authorised in-platform submission for participating publishers.
- Never represent an applicant-reported status as an official receipt, evaluation result or award.
- Keep company documents private and permission-controlled.

## Repository structure

```text
mastra/
├── frontend/       # React + TypeScript + Vite web application
├── backend/        # Reserved for Laravel 12 REST API (next milestone)
└── docs/           # Architecture and implementation notes
```

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

## Build and preview

```bash
cd frontend
npm run build
npm run preview
```

## Environment

Copy `frontend/.env.example` to `frontend/.env.local` when an API is available:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

Until the API is connected, the interface uses the sample dataset in `frontend/src/data/tenders.ts`. Saved tender IDs are stored in browser local storage for this prototype only.

## Next milestone

Create the Laravel 12 API, MySQL migrations and authenticated endpoints for users, organisations, tender sources, tenders, saved tenders and applicant-owned application tracking. See [`docs/architecture.md`](docs/architecture.md).

## Important operational note

Mastra is a discovery and workflow layer, not an assumed replacement for Zambia's official procurement systems. A tender's submission method must be explicit. Government/public tenders should link to their official submission channel unless Mastra has a documented and authorised integration. Only a participating publisher with appropriate authority may enable in-platform bid submission.
