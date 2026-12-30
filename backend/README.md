# Mastra API

The backend is a NestJS 12 REST API written in TypeScript. MongoDB Atlas is the primary application database and Mongoose is the integration layer.

## Current implementation

- NestJS application bootstrap with the /api/v1 global prefix.
- Environment validation at startup.
- MongoDB Atlas connection configured through Mongoose.
- Helmet security headers.
- Explicit CORS origin allow-list.
- Global DTO validation defaults: whitelist unknown fields, reject unexpected fields and transform validated input.
- GET /api/v1/health for process liveness.
- GET /api/v1/health/ready for database readiness.
- GitHub Actions workflow that installs dependencies and builds the API.

Authentication, users, organisations, tender records, application tracking, notifications, audit events and document workflows are not implemented yet.

## Requirements

- Node.js 24.24.0 (pinned in .node-version and the deployment Dockerfile).
- npm 10 or later.
- A MongoDB Atlas cluster and database user.

## Local setup

1. Install dependencies:

       cd backend
       npm install

2. Copy .env.example to .env.
3. Set MONGODB_URI to the connection string provided by MongoDB Atlas. Set MONGODB_DB_NAME to mastra.
4. Add the frontend origin(s) to CORS_ORIGINS as a comma-separated list. For local Vite development, use http://localhost:5173.
5. Start the API:

       npm run start:dev

The service listens on 0.0.0.0 and port 3000 by default, which is suitable for local development and container-based hosting.

## Deploy on Railway

Railway can deploy this service directly from the GitHub repository.

1. Open https://railway.com/ and sign in.
2. Create a new project and choose an empty project.
3. Add a service from GitHub and connect Mbek1/mastra.
4. In the service Settings, set the Root Directory to /backend.
5. Set the Build Command to npm install --include=dev --no-audit --no-fund && npm run build.
6. Set the Start Command to npm run start:prod.
7. In Settings → Networking, generate a public domain.
8. In the service Variables tab, set the variables listed below. Railway automatically provides PORT; the NestJS app listens on it.

Use these service variables:

- NODE_ENV=production
- MONGODB_URI=<your private MongoDB Atlas connection string>
- MONGODB_DB_NAME=mastra
- MONGODB_MAX_POOL_SIZE=10
- CORS_ORIGINS=<exact Netlify site origin, such as https://your-site.netlify.app>

Configure the healthcheck path as /api/v1/health/ready. It returns HTTP 503 if MongoDB Atlas is not connected, so create the Atlas database user and allow the backend host's outbound network access before relying on this readiness check.

For this repository's isolated monorepo layout, Railway's documented method is to set the service root directory to /backend. Railway will then build and deploy that directory independently. Keep watch paths scoped to /backend/** if you later configure them.

Do not add railway.toml for a new service: Railway's current documentation says the legacy Config-as-Code method is deprecated for new services. Use the service dashboard settings instead.

Railway's Free plan currently includes $5 of monthly usage credit, but services sleep after around 5–10 minutes without outbound traffic and wake on the next request. The Hobby plan has a $5 monthly minimum and keeps services always on. Review current pricing before choosing a paid plan.

After deployment, copy the Railway public HTTPS URL and set the Netlify environment variable VITE_API_BASE_URL to <railway-api-url>/api/v1, then redeploy the frontend.

## Environment variables

- NODE_ENV: development, test or production.
- PORT: HTTP listening port; defaults to 3000.
- MONGODB_URI: required MongoDB connection URI. Keep it secret.
- MONGODB_DB_NAME: database name; defaults to mastra.
- MONGODB_MAX_POOL_SIZE: maximum connections in the Mongoose pool; defaults to 10.
- CORS_ORIGINS: comma-separated list of exact allowed browser origins.

Do not commit .env, Atlas credentials, private files, backups or production data. Use a secret manager or hosting-provider environment settings in deployed environments. Restrict Atlas Network Access to the backend's egress IP ranges where possible. Do not put the Atlas URI in a frontend VITE_ variable.

## Health endpoints

- GET /api/v1/health is a liveness check and does not expose database details.
- GET /api/v1/health/ready checks whether the API can reach its configured MongoDB connection. It returns HTTP 503 if the database is not connected.

## Build

    npm run build
    npm run typecheck
    npm run start:prod

## Architecture conventions

- Keep controllers focused on HTTP concerns.
- Put application rules in providers/services within feature modules.
- Validate request DTOs at the API boundary.
- Use Mongoose schemas and explicit indexes for persisted collections.
- Apply authentication and resource-level authorization before exposing private or organisation-owned records.
- Keep tender source status, Mastra publication status and applicant-reported application status distinct.
- Store binary files in private object storage, not as MongoDB document payloads.
- Make API instances stateless so they can be horizontally scaled; use managed queues for background tasks when those workflows are introduced.

See ../docs/architecture.md for the system architecture and delivery sequence.