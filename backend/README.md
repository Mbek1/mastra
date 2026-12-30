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

- Node.js 22.12 or later.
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