# NetGuru — Backend API

Production-ready, modular REST API backend for **NetGuru Digital Service Centre**, built with FastAPI and Pydantic v2.

## Project Overview

NetGuru provides MP Online services, government recruitment form assistance, entrance examination registrations, college admissions, scholarship applications, university registrations, and essential digital services.

In **Phase 1**, this backend serves:
- Health monitoring (`/api/v1/health`) tailored for Render health checks
- Categorized NetGuru digital services (`/api/v1/services`)
- Verified official government & university portal directory (`/api/v1/portals`)
- Verified static examination information (`/api/v1/exams`) without fabricated dates or notifications
- Strict contact enquiry validation (`/api/v1/contact`) ready for future Phase 2/3 Supabase PostgreSQL & notification provider integration

## Technology Stack

- **Python**: 3.12+
- **Web Framework**: FastAPI
- **Validation & Settings**: Pydantic v2 + `pydantic-settings` + `python-dotenv`
- **ASGI Server**: Uvicorn
- **Testing**: Pytest + HTTPX
- **Deployment Target**: Render (Free Web Service) paired with a Vercel React frontend

## Folder Structure

```text
backend/
├── app/
│   ├── main.py                  # FastAPI app factory, CORS, security headers, root route
│   ├── core/
│   │   ├── config.py            # Environment-driven Settings with strict production CORS checks
│   │   └── exceptions.py        # Custom exceptions & centralized JSON error handlers
│   ├── api/
│   │   └── v1/
│   │       ├── router.py        # Aggregates v1 endpoints
│   │       └── endpoints/
│   │           ├── health.py    # GET /api/v1/health
│   │           ├── services.py  # GET /api/v1/services, /categories, /{service_id}
│   │           ├── portals.py   # GET /api/v1/portals, /categories
│   │           ├── exams.py     # GET /api/v1/exams, /categories
│   │           └── contact.py   # POST /api/v1/contact
│   ├── schemas/                 # Pydantic v2 request/response envelopes and models
│   ├── services/                # Business logic separated from routes (ready for Supabase swap)
│   ├── data/
│   │   ├── services.json        # Structured service categories & items
│   │   ├── portals.json         # Verified official portal links
│   │   └── exams.json           # Verified examination metadata
│   └── utils/
│       ├── data_loader.py       # Cached JSON loader with safe error handling
│       └── pagination.py        # Shared pagination and filtering helpers
├── tests/                       # Automated Pytest + HTTPX test suite
├── .env.example                 # Environment variable template
├── .gitignore
├── requirements.txt
├── render.yaml                  # Render Free Web Service deployment blueprint
├── main.py                      # Root ASGI shim (`uvicorn main:app` compatibility)
└── README.md
```

## Installation Instructions

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   # Windows (PowerShell)
   python -m venv .venv
   .venv\Scripts\Activate.ps1

   # Linux / macOS
   python3 -m venv .venv
   source .venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install --upgrade pip
   pip install -r requirements.txt
   ```

4. Configure local environment variables:
   ```bash
   cp .env.example .env
   ```

## Local Development

Start the Uvicorn development server with auto-reload:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- API Root: `http://localhost:8000/`
- Health Check: `http://localhost:8000/api/v1/health`
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoint Documentation

All responses use a consistent JSON envelope (`success`, `message`, `data`, plus `meta` for paginated responses, or `success: false` + `error` for errors).

### 1. Health Check
- **`GET /api/v1/health`**
  - Returns service status (`"healthy"`), `app_name`, `version`, `environment`, and UTC `timestamp`.

### 2. Services
- **`GET /api/v1/services`**
  - Query parameters: `category` (name or slug), `search`, `active_only` (default `true`), `page` (default `1`), `page_size` (default `20`, max `100`).
- **`GET /api/v1/services/categories`**
  - Returns all 7 NetGuru service categories with descriptions and active service counts.
- **`GET /api/v1/services/{service_id}`**
  - Returns details for a specific service ID, or `404 NOT_FOUND`.

### 3. Government Portals
- **`GET /api/v1/portals`**
  - Query parameters: `category` (name or slug), `search`, `page`, `page_size`.
  - Contains verified official URLs for MP Online, MPESB, MPPSC, SSC, UPSC, NTA, JEE Main, NEET UG, CUET, RRB, IBPS, SBI, MP e-Pravesh, Samarth eGov, RGPV, Barkatullah University, NSP, and MP MPTAAS Scholarship Portal.
- **`GET /api/v1/portals/categories`**
  - Returns portal categories and counts.

### 4. Examinations
- **`GET /api/v1/exams`**
  - Query parameters: `category` (name or slug), `conducting_body`, `search`, `page`, `page_size`.
  - Supports `Engineering Entrance`, `Medical Entrance`, `Government Recruitment`, `Banking`, and `University Entrance`.
  - Returns verified static metadata and `official_portal_url` only (no fabricated deadlines or dates).
- **`GET /api/v1/exams/categories`**
  - Returns examination categories and counts.

### 5. Contact
- **`POST /api/v1/contact`**
  - Request body:
    ```json
    {
      "name": "Aarav Sharma",
      "mobile_number": "9876543210",
      "service_enquiry": "MP Online Services",
      "message": "Need help checking required documents for domicile certificate."
    }
    ```
  - Validates `name`, 10-digit Indian `mobile_number` (accepts optional `+91`/`0` prefix), `service_enquiry`, and `message`.
  - Returns `422` on invalid input.
  - In Phase 1 (when `CONTACT_PERSISTENCE_ENABLED=false`), valid payloads return `503 Service Unavailable` with `CONTACT_DELIVERY_NOT_CONFIGURED` instead of pretending the message was saved or delivered.

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `APP_NAME` | `NetGuru API` | Public application title |
| `APP_VERSION` | `1.0.0` | Semantic API version |
| `API_V1_PREFIX` | `/api/v1` | Base path for v1 routes |
| `ENVIRONMENT` | `development` | `development`, `staging`, or `production` |
| `DEBUG` | `false` | Debug flag |
| `ENABLE_DOCS` | `true` | Toggle `/docs`, `/redoc`, `/openapi.json` |
| `FRONTEND_ORIGIN` | `http://localhost:5173` | Primary Vercel origin (required in production) |
| `CORS_ORIGINS` | local dev URLs | Comma-separated or JSON list of allowed origins (`*` forbidden in production) |
| `DEFAULT_PAGE_SIZE` | `20` | Default items per page |
| `MAX_PAGE_SIZE` | `100` | Maximum allowed `page_size` |
| `CONTACT_PERSISTENCE_ENABLED` | `false` | Must remain `false` until Phase 2/3 provider integration |

## Testing Commands

Run the full Pytest suite from `backend/`:

```bash
pytest -v
```

## Render Deployment Instructions

1. Push the repository to GitHub.
2. In Render Dashboard, choose **New + -> Web Service** (or **Blueprint** using `backend/render.yaml`).
3. Configure the service settings if setting up manually:
   - **Root Directory**: `backend`
   - **Runtime**: `Python 3`
   - **Build Command**: `pip install --upgrade pip && pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000} --proxy-headers`
   - **Health Check Path**: `/api/v1/health`
4. Set required production environment variables in Render:
   - `PYTHON_VERSION`: `3.12.8`
   - `ENVIRONMENT`: `production`
   - `FRONTEND_ORIGIN`: `https://your-vercel-app.vercel.app`
   - `CORS_ORIGINS`: `https://your-vercel-app.vercel.app`
   - `CONTACT_PERSISTENCE_ENABLED`: `false`
5. Deploy and verify `https://<your-render-service>.onrender.com/api/v1/health`.

## Future Supabase Integration Readiness

Business logic is isolated inside `app/services/` (`ServicesCatalog`, `PortalsCatalog`, `ExamsCatalog`, and `ContactService` with the `ContactDeliveryProvider` protocol). In Phase 2/3, JSON loaders and the contact delivery stub can be replaced by Supabase PostgreSQL repositories without changing route signatures or frontend response schemas.
