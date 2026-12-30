# Mastra

Mastra is a Zambia-first tender discovery, preparation and tracking platform for individuals, SMEs and established businesses.

> Development status: the responsive React frontend is a demonstration prototype using clearly labelled sample tender records. A NestJS API foundation has now been added, including MongoDB Atlas connectivity configuration and health checks. Authentication, live tender persistence, publisher verification and submission integrations are not yet implemented.

## Product principles

- Discover opportunities from attributed and verifiable sources.
- Help applicants assess requirements, prepare bids and track their own progress.
- Support external submission (for example, an official procurement portal) and authorised in-platform submission for participating publishers.
- Never represent an applicant-reported status as an official receipt, evaluation result or award.
- Keep company documents private and permission-controlled.

## Repository structure

    mastra/
    ├── frontend/       React + TypeScript + Vite web application
    ├── backend/        NestJS + TypeScript REST API
    └── docs/           Architecture and implementation notes

## Technology

- Frontend: React, TypeScript and Vite.
- Backend: NestJS 12 and TypeScript.
- Database: MongoDB Atlas, accessed through Mongoose.
- API prefix: /api/v1.
- Runtime: Node.js 22.12+; Node.js 24 is used by the backend CI workflow.
- Documents: planned private object storage; uploaded files will not be stored directly in MongoDB.

## Run the frontend

    cd frontend
    npm install
    npm run dev

Open the Vite URL, normally http://localhost:5173.

## Run the backend

Requirements: Node.js 22.12+ and npm 10+.

1. Create a MongoDB Atlas cluster and a database user with access to the Mastra database.
2. Configure the Atlas network access list for the backend host. Avoid opening database access to the entire internet in production.
3. From the repository root, enter the backend directory and install dependencies:

       cd backend
       npm install

4. Copy backend/.env.example to backend/.env.
5. Set MONGODB_URI to the Atlas connection string, set MONGODB_DB_NAME to mastra, and set CORS_ORIGINS to the exact frontend origin(s). URL-encode special characters in the database user's password before placing it in the URI.
6. Start the development server:

       npm run start:dev

The API listens on port 3000 by default. Liveness: http://localhost:3000/api/v1/health. Database readiness: http://localhost:3000/api/v1/health/ready.

The API intentionally refuses to start without a valid MongoDB URI. Keep backend/.env out of version control. Never put the Atlas URI in a Vite variable or share it in chat.

## Deploy the backend

The backend is prepared for Railway deployment. Create an empty project, connect the GitHub repository Mbek1/mastra, set the service Root Directory to /backend, then use:

- Build command: npm install --include=dev --no-audit --no-fund && npm run build
- Start command: npm run start:prod
- Healthcheck path: /api/v1/health/ready

Set MONGODB_URI to the private Atlas URI and CORS_ORIGINS to the exact Netlify site origin in Railway's Variables tab. Railway automatically provides PORT. Full instructions and the required variables are in backend/README.md.

## Frontend API configuration

Copy frontend/.env.example to frontend/.env.local when connecting the web application to the API. The local API base URL is:

    VITE_API_BASE_URL=http://localhost:3000/api/v1

The frontend currently uses the sample dataset in frontend/src/data/tenders.ts. Saved tender IDs are stored in browser local storage for this prototype only; they are not yet persisted to MongoDB.

## Current backend foundation

- NestJS application bootstrap and versioned API prefix.
- Environment configuration validation.
- MongoDB Atlas connection through Mongoose.
- Helmet security headers, CORS allow-list and global request validation.
- Liveness and database-readiness endpoints.
- GitHub Actions build workflow for the backend.

User authentication, organisation membership, tender CRUD, application tracking, notifications, file storage and publisher tools remain future implementation work. See docs/architecture.md for the staged plan.

## Important operational note

Mastra is a discovery and workflow layer, not an assumed replacement for Zambia's official procurement systems. A tender's submission method must be explicit. Government/public tenders should link to their official submission channel unless Mastra has a documented and authorised integration. Only a participating publisher with appropriate authority may enable in-platform bid submission.