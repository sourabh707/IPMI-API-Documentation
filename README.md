# Mediassist IPMI API Portal

A Stripe-style partner-facing API documentation portal for Mediassist's IPMI Enrollment APIs. Built for insurance integration partners to explore, test, and integrate with the IPMI system.

---

## Overview

The portal provides a self-serve developer experience covering all 9 IPMI Enrollment API endpoints across 5 resource groups. It follows a split-screen layout — documentation on the left, live code examples and an API playground on the right — modelled after Stripe Docs and the Razorpay Developer Portal.

**Reference portal:** https://id-api-docs.healthmetrics.com/

---

## Features

### Navigation & Layout
- **Fixed sidebar** with collapsible API groups, active-page highlighting, and a Sandbox / Production environment toggle
- **Split-screen API pages** — left panel scrolls through documentation; right panel is sticky with code examples and the playground
- **7 top-level pages:** Overview, Getting Started, Authentication, API reference pages, Error Codes, Downloads

### API Documentation (9 endpoints)
Each endpoint page includes:
- Method badge + path + title + description
- **Request body field table** — field name, type badge, required/optional indicator, description, example value, and inline validation rules
- **Path parameters table** (Master Data endpoint)
- **Supported types grid** (Master Data endpoint — lists all 5 lookup types)
- **Validation rules list** — all business rules for the endpoint
- **Response examples** — 200 OK and 4xx error shapes with syntax-highlighted JSON

| Group | Endpoints |
|---|---|
| Corporate APIs | POST /corporate/create · PUT /corporate/update |
| Policy APIs | POST /policy/create · PUT /policy/update |
| Plan APIs | POST /plan/create · PUT /plan/update |
| Member APIs | POST /member/create · PUT /member/update |
| Master Data | GET /master-data/{type} |

### Code Examples
- **Language switcher:** cURL · JavaScript · Python
- Generated snippets update automatically when credentials are configured
- Copy-to-clipboard button on every snippet
- Example payload and example response shown beneath the snippet

### API Playground (Try It)
- Editable JSON request body pre-filled with example data
- **Path parameter selector** on the Master Data endpoint — choose from `insuranceCompany`, `currency`, `relation`, `claimType`, `policyCategory`
- Live fetch against the configured environment; falls back to a simulated response on CORS/network errors
- Response panel shows HTTP status, OK/Error badge, and syntax-highlighted JSON
- Amber warning shown when credentials are not configured

### Credentials Management
- **Configure** button in the right panel of every API page opens inline inputs for Bearer Token and API Key
- Credentials are stored in `localStorage` and persist across page refreshes and navigation
- When set, they are substituted into all generated code snippets and used in playground requests
- **Clear Credentials** button removes stored values
- Status indicator (green dot = configured, amber dot = missing) always visible

### Environment Toggle
- Sidebar footer toggles between **Sandbox** and **Production**
- Selected environment is persisted in `localStorage`
- Base URL updates across all code snippets and playground requests

### Static Pages

**Overview**
- Enrollment flow diagram (Corporate → Policy → Plan → Member)
- API group cards with clickable endpoint links
- Base URL reference for both environments
- Master Data callout with cross-links

**Getting Started**
- Step-by-step first-call guide (credentials → environment → headers → master data → create corporate)
- Inline cURL examples for each step

**Authentication**
- Bearer Token and API Key explained
- Required headers reference table
- Full example request with all headers
- Security best practices (server-side storage, token rotation, HTTPS-only, sandbox-first)

**Error Codes**
- Standard error response shape with field descriptions
- Table of all 13 error codes with HTTP status badges, error type tags, and descriptions
- Error handling tips (check isSuccess, branch on errorCode, retry 5xx, client-side pre-validation)

**Downloads**
- **Postman Collection (v2.1.0)** — all 9 endpoints in 5 folders, pre-filled payloads, collection variables for `base_url`, `bearer_token`, `api_key`
- **OpenAPI Specification (3.0.3)** — full paths, request body schemas, security schemes (Bearer + API Key), sandbox and production servers
- Both files are generated at download time from the live API definitions
- Usage instructions for Postman, Swagger UI, and Insomnia

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS 3 |
| State | React `useState` + `localStorage` via custom hook |
| Build | Vite (ESM, tree-shaken) |
| No external UI libs | All components hand-built |

---

## Project Structure

```
src/
├── App.jsx                        # Portal shell — sidebar + page routing + auth state
├── data/
│   └── apis.js                    # All API definitions, field schemas, examples, nav items
├── components/
│   ├── Sidebar.jsx                # Left nav with collapsible groups + env toggle
│   ├── ApiDoc.jsx                 # Split-screen API page (docs left, code/playground right)
│   ├── Playground.jsx             # Try It panel — live fetch with auth + path params
│   ├── CodeSnippet.jsx            # cURL / JS / Python code generator with copy button
│   ├── FieldsTable.jsx            # Request/path parameter table with type + validation
│   └── MethodBadge.jsx            # GET / POST / PUT method pill badges
├── pages/
│   ├── OverviewPage.jsx           # Homepage — flow diagram + API group cards
│   ├── GettingStartedPage.jsx     # Step-by-step first-call guide
│   ├── AuthenticationPage.jsx     # Auth headers reference + security best practices
│   ├── ErrorCodesPage.jsx         # Full error code reference table + handling tips
│   └── DownloadsPage.jsx          # Postman + OpenAPI download generators
└── hooks/
    └── useLocalStorage.js         # useState wrapper with localStorage persistence
```

---

## Getting Started (Development)

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:5173

# Production build
npm run build

# Preview production build
npm run preview
```

---

## API Data Source

All API definitions live in `src/data/apis.js` as the single source of truth. Each entry in `API_DEFINITIONS` drives:
- The documentation page (field tables, validation rules, response examples)
- Code snippet generation (cURL, JavaScript, Python)
- The playground (pre-filled request body, URL construction)
- The Postman collection download
- The OpenAPI spec download

To add or update an API, edit only `apis.js` — all pages and downloads update automatically.

### Adding a new endpoint

```js
// src/data/apis.js
'my-new-endpoint': {
  id: 'my-new-endpoint',
  method: 'POST',
  path: '/resource/create',
  title: 'Create Resource',
  description: 'What this endpoint does.',
  category: 'my-group',           // matches a group key in NAV_ITEMS
  requestFields: [
    { field: 'name', type: 'string', required: true, description: '...', example: 'Acme' },
  ],
  exampleRequest:  { name: 'Acme' },
  exampleResponse: { isSuccess: true, errorType: 'None', id: 123 },
  validationRules: ['name is required'],
},
```

Then add it to `NAV_ITEMS` in the same file to make it appear in the sidebar.

---

## Authentication

All API calls require two headers:

| Header | Value | Notes |
|---|---|---|
| `Authorization` | `Bearer <token>` | Short-lived JWT. Rotate regularly. |
| `x-api-key` | `<api-key>` | Static key tied to your partner account. |
| `Content-Type` | `application/json` | Required for POST and PUT requests. |
| `x-request-id` | `<uuid>` | Optional. For request tracing. |

Credentials are never sent to any server by this portal. They are stored only in the browser's `localStorage` and used directly in client-side fetch calls.

---

## Environments

| Environment | Base URL |
|---|---|
| Sandbox | `https://sandbox.mediassist.in/api/v1` |
| Production | `https://api.mediassist.in/api/v1` |

Always develop and test against Sandbox before switching to Production credentials.
