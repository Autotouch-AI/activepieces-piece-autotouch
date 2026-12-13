# activepieces-piece-autotouch

Community [Activepieces](https://www.activepieces.com/) piece for **[Autotouch](https://www.autotouch.ai/)** — outbound sales workspace for B2B revenue teams.

## Authentication

Generate a scoped Developer API Key in Autotouch (**Settings → Developer API Keys**) with the scopes you need (`leads:read`, `leads:write`, `companies:read`, `companies:write`).

Keys are sent via `Authorization: Bearer <api_key>` and validated against `GET https://app.autotouch.ai/api/auth/check`.

## Included Actions

### Leads
- **Search Leads** (`POST /api/leads/query`) — Search leads by text query with cursor pagination
- **Get Lead** (`GET /api/leads/{lead_id}`) — Fetch a single lead by ID
- **Create Lead** (`POST /api/leads/`) — Create a new lead with contact, company, location, and status fields
- **Update Lead** (`PUT /api/leads/{lead_id}`) — Update an existing lead's details or status
- **Delete Lead** (`POST /api/leads/delete`) — Delete a lead by ID

### Companies
- **Search Companies** (`POST /api/companies/query`) — Search companies by text query and qualification filter with cursor pagination
- **Get Company** (`GET /api/companies/{company_id}`) — Fetch a single company by ID
- **Create Company** (`POST /api/companies/`) — Create a new company with domain, industry, size, and location fields
- **Update Company** (`PATCH /api/companies/{company_id}`) — Update an existing company's attributes
- **Delete Company** (`POST /api/companies/delete`) — Delete a company by ID

### Other
- **Custom API Call** — Make an authenticated request to any Autotouch API endpoint under `https://app.autotouch.ai/api`

## Links

- Autotouch API Documentation: https://www.autotouch.ai/docs/api
- Autotouch Homepage: https://www.autotouch.ai
- Support: nic@autotouch.ai
