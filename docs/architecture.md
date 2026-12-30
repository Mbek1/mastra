# Mastra — Architecture and next implementation steps

## Initial architecture

- **Web client:** React + TypeScript + Vite. Responsive layout; PWA-ready foundation.
- **API (next milestone):** Laravel 12 REST API.
- **Database (next milestone):** MySQL 8.
- **Documents (later milestone):** private object storage with short-lived signed download URLs.
- **Mobile (later milestone):** React Native client consuming the same API.

## Frontend prototype boundaries

The current frontend is a navigation and tender-discovery prototype. It demonstrates dashboard metrics, tender search/filtering, tender details, saved tenders and empty-state application tracking. It does not claim to publish live tenders or submit bids. Demo records are labelled as sample data.

## API contract proposed for Milestone 2

Base path: `/api/v1`

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | Service health |
| GET | `/tenders` | Public | Published tender discovery; filters and pagination |
| GET | `/tenders/{id}` | Public | Published tender details and source attribution |
| GET | `/me` | Authenticated | Current user profile |
| GET/POST/DELETE | `/me/saved-tenders` | Authenticated | Save and unsave tenders |
| GET/POST | `/me/applications` | Authenticated | Applicant-owned tracking records |
| PATCH | `/me/applications/{id}` | Authenticated | Update applicant-reported progress |

Suggested tender filters: `q`, `sector`, `category`, `province`, `submission_method`, `closing_from`, `closing_to`, `page`, `per_page`.

## Core data model (initial)

- `users`
- `organisations`
- `organisation_members`
- `tender_sources`
- `tenders`
- `tender_documents`
- `saved_tenders`
- `applications`
- `application_documents`
- `audit_logs`

Tender records must retain source name, source URL, source reference, first-seen time and last-verified time. Keep source status separate from Mastra moderation status and applicant tracking status.

## Submission model

Use explicit values such as `external_portal`, `email`, `physical`, and `mastra_authorised`. `mastra_authorised` must not be selectable by default: require publisher verification, evidence of authority, an approved workflow and appropriate security review. Store external destination URLs and submission instructions with each tender.

## Data trust and status rules

- `source_status`: status stated by the source (where available).
- `publication_status`: Mastra moderation state (`draft`, `pending_review`, `published`, `rejected`, `archived`).
- `application_status`: applicant's own workflow state.
- `official_outcome`: publisher/system-confirmed result only; include provenance and confirmation timestamp.

Do not infer official receipt, evaluation or award from an applicant's own status update.

## Security requirements for the API milestone

- Laravel Sanctum for authenticated API access.
- Policies for organisation membership and role-based access.
- Validate and rate-limit authentication, tender submissions and uploads.
- Private file storage; never expose raw storage paths.
- Audit security-sensitive events and organisation membership changes.
- Use signed URLs for authorised document retrieval.
- Do not store secrets in the repository; configure `.env` per environment.

## Delivery order

1. Finish the responsive discovery frontend and UX review.
2. Bootstrap Laravel 12 API and MySQL migrations.
3. Add authentication, user profiles and organisation membership.
4. Add tender-source registry, moderation and tender publishing.
5. Connect frontend discovery to the API.
6. Add saved tenders, applicant tracking and deadline notifications.
7. Add publisher portal and authorised in-platform submissions only after workflow and legal validation.
