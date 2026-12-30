# Mastra API — planned Laravel service

The Laravel 12 API is the next implementation milestone. The frontend currently runs in demonstration mode and does not call a backend.

## Planned service responsibilities

- Account authentication and user profiles.
- Organisation registration, memberships and roles.
- Tender source registry, source attribution and moderation.
- Public tender discovery and detail endpoints.
- Saved opportunities and applicant-owned application tracking.
- Private document metadata and signed document access.
- Audit events and deadline notifications.

## Local bootstrap (when starting the API milestone)

From the repository root, create a Laravel 12 project in this directory using the official Laravel installer or Composer, then add the API routes, models, migrations, policies and tests described in [`../docs/architecture.md`](../docs/architecture.md). Do not commit `.env`, API keys, database passwords, uploaded documents or production data.

Recommended baseline:

- PHP 8.2+
- Laravel 12
- MySQL 8
- Laravel Sanctum
- Private S3-compatible object storage for tender and application documents

The API must return only published tender records to public discovery endpoints. Applicant applications and organisation documents must be protected by authentication and policy checks.
