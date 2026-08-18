# FormWise — Secure AI-Powered Document & Eligibility Assistant (hello)

Frontend MVP for an AI-powered document analyzer that takes a user through
authentication → service selection → document upload → OCR → validation →
eligibility analysis → AI/RAG assistant → secure document management.

## Stack
Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Framer Motion · lucide-react

## Getting started
```bash
npm install
npm run dev
```
Visit http://localhost:3000

## Project structure
- `app/` — routes (landing, auth, dashboard/*, admin/*)
- `components/ui` — Button, Card, Badge, Progress, Input
- `components/layout` — Sidebar, Header, DashboardLayout, AdminGuard
- `components/documents` — uploader, document card, status badge, extraction results
- `components/eligibility` — result hero, criteria list, application progress stepper
- `components/ai` — chat window, message bubble, suggested questions, source cards
- `components/security` — retention/deletion UI
- `lib/api/` — API abstraction layer (currently mocked, see below)
- `lib/types/` — shared TypeScript types

## Connecting to a real backend
Every function in `lib/api/*.ts` has a `// TODO: replace with ...` comment
marking the real FastAPI endpoint it should call. Because all UI components
call these functions (never mock data directly), swapping the mock
implementations for real `fetch()` calls against your backend should not
require UI changes.

Suggested env var for the base URL once a backend exists:
```
NEXT_PUBLIC_API_BASE_URL=https://your-api.example.com
```

## Demo mode
- The Login screen has a "Continue as demo user" button for quick access.
- Settings → Demo mode lets you switch between a USER and ADMIN role to
  preview the RBAC-restricted `/admin` console without a real auth backend.

## Notes
- No secrets, API keys, or credentials are stored in this frontend.
- OCR/eligibility/AI data shown throughout the app is clearly mock/demo data.
- Document retention/deletion UI is simulated on the frontend only.
