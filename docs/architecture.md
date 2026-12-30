# Mastra — Architecture and implementation plan

## Technology architecture

- Web client: React + TypeScript + Vite. Responsive layout with a PWA-ready foundation.
- API: NestJS 12 REST API, written in TypeScript.
- Database: MongoDB Atlas, accessed through Mongoose and the NestJS Mongoose integration.
- API prefix: /api/v1.
- Documents: private S3-compatible object storage with short-lived signed download URLs. Binary files will not be stored directly in MongoDB.
- Mobile: React Native client planned to consume the same versioned API.

The NestJS service is organised by business capability. Controllers handle HTTP, providers/services handle business rules, schemas describe persisted documents, and guards/policies enforce access. Keep the API stateless so additional instances can be deployed behind a load balancer.

## Implemented backend foundation

The backend currently contains:

- NestJS bootstrap, global /api/v1 prefix and graceful shutdown hooks.
- Runtime environment validation.
- MongoDB Atlas connection configuration using Mongoose.
- Helmet security headers and explicit CORS origin configuration.
- Global ValidationPipe defaults that whitelist accepted DTO properties and reject unexpected fields.
- Liveness endpoint at GET /api/v1/health.
- Database readiness endpoint at GET /api/v1/health/ready.
- GitHub Actions workflow to install and build the backend.

This foundation does not yet provide authentication, user accounts, tender CRUD, application persistence, publisher tools or file uploads. The frontend continues to use clearly labelled demonstration data.

## Environment and database

Required runtime configuration is documented in backend/.env.example. The Atlas URI must be configured in the backend's environment and must never be exposed through frontend variables or committed to Git.

Use a dedicated database user with the minimum permissions needed by the service. Restrict Atlas Network Access to the backend host's outbound IP addresses or private networking configuration. Production credentials belong in the deployment platform's secret manager.

Mongoose connection pooling is configured per API instance. Tune the maximum pool size against the expected number of API instances and the Atlas cluster tier; do not increase it blindly. Automatic index creation is disabled in production. Production indexes should be reviewed and provisioned deliberately as part of deployment.

## Frontend prototype boundaries

The current frontend demonstrates dashboard metrics, tender search/filtering, tender details, saved tenders and application-tracking empty states. It does not claim to publish live tenders or submit bids. Demo records are labelled as sample data and saved tender IDs are currently kept in browser local storage.

## API contract

Base path: /api/v1.

| Method | Endpoint | Access | Status | Purpose |
|---|---|---|---|---|
| GET | /health | Public | Implemented | Process liveness |
| GET | /health/ready | Public | Implemented | Database readiness |
| GET | /tenders | Public | Planned | Published tender discovery; filters and pagination |
| GET | /tenders/{id} | Public | Planned | Published tender details and source attribution |
| GET | /me | Authenticated | Planned | Current user profile |
| GET/POST/DELETE | /me/saved-tenders | Authenticated | Planned | Save and unsave tenders |
| GET/POST | /me/applications | Authenticated | Planned | Applicant-owned tracking records |
| PATCH | /me/applications/{id} | Authenticated | Planned | Update applicant-reported progress |

Suggested tender filters: q, sector, category, province, submission_method, closing_from, closing_to, page and per_page. Use bounded pagination and indexed filter fields.

## Initial MongoDB collections

Use separate collections for records with independent lifecycles and access controls. References should use MongoDB ObjectIds; embed only small, bounded values that are normally read and updated with their parent document.

- users: identity, verified contact details, password hash or external identity reference, account status and timestamps.
- organisations: registered business or institution profile and verification state.
- organisation_members: user-to-organisation membership, role and membership status.
- tender_sources: publisher/source identity, source type, source URL, verification state and collection method.
- tenders: tender identity, title, organisation, category, province, dates, source reference, source provenance, submission instructions and publication state.
- tender_documents: tender document metadata and private object-storage key.
- saved_tenders: user and tender reference, saved timestamp and optional folder/label.
- applications: organisation/user owner, tender reference, applicant workflow state, internal notes and submission claims.
- application_documents: application reference, private object-storage key, version metadata and access controls.
- audit_logs: actor, action, resource, timestamp, request correlation ID and carefully minimised metadata.

Keep uploaded file bytes in private object storage. MongoDB stores metadata, ownership and object references, not file contents.

## Indexing and data access

The initial index review should include:

- Unique, normalised email for users.
- Unique organisation registration identifier where verified and legally appropriate.
- Tender source reference scoped to its source.
- Compound indexes for published tender discovery filters, including publication status, closing date, province and sector.
- Unique user/tender pair for saved tenders.
- Application indexes by owner/organisation, tender and updated time.
- TTL indexes only for records whose retention policy explicitly permits automatic expiry.

Use text or Atlas Search indexes for tender discovery only after search behaviour and language requirements have been tested. Avoid unbounded array growth and large embedded histories. Add pagination to all collection endpoints.

## Submission model

Use explicit values such as external_portal, email, physical and mastra_authorised. mastra_authorised must not be selectable by default: require publisher verification, evidence of authority, an approved workflow and appropriate security review. Store external destination URLs and submission instructions with each tender.

For public/government tenders, direct applicants to the official submission channel unless Mastra has a documented and authorised integration.

## Data trust and status rules

- source_status: status stated by the source, where available.
- publication_status: Mastra moderation state such as draft, pending_review, published, rejected or archived.
- application_status: applicant's own workflow state.
- official_outcome: publisher/system-confirmed result only, with provenance and confirmation timestamp.

Do not infer official receipt, evaluation or award from an applicant's own status update. Retain source name, source URL, source reference, first-seen time and last-verified time.

## Security requirements

- Hash passwords using a modern password-hashing algorithm; never store plaintext passwords.
- Use short-lived access tokens and a deliberate refresh-token/session revocation design when authentication is implemented.
- Enforce organisation membership and role-based access on every private resource.
- Validate and rate-limit authentication, tender submissions and uploads.
- Use private object storage and short-lived signed URLs; never expose raw storage paths.
- Audit security-sensitive events and organisation membership changes.
- Redact credentials, tokens and sensitive document content from logs.
- Apply least-privilege Atlas database users and private network access where available.
- Do not store secrets in the repository; configure them per environment.

## Scaling approach

- Keep API instances stateless and horizontally scalable.
- Use Atlas connection pooling and monitor pool saturation, query latency and database utilisation.
- Add indexes based on measured query patterns and explain plans.
- Move scraping/ingestion, notifications, document processing and scheduled reminders to background queues as those capabilities are introduced.
- Make ingestion and notification jobs idempotent and retain source provenance.
- Store large files in object storage and serve them through authorised signed URLs.
- Add caching only for suitable public read paths, with clear invalidation rules.
- Add structured logs, metrics, traces and alerting before production traffic grows.

## Delivery order

1. Establish the NestJS and MongoDB Atlas backend foundation. (Started.)
2. Add automated tests and a CI build gate.
3. Implement authentication, user profiles and session management.
4. Implement organisations, memberships and role-based authorization.
5. Implement tender-source registry, moderation and tender publishing.
6. Connect frontend tender discovery to the API.
7. Implement saved tenders, applicant tracking and deadline notifications.
8. Add private document storage and access audit.
9. Add publisher portal and authorised in-platform submissions only after workflow and legal validation.
10. Add background ingestion, search improvements, analytics and mobile support.