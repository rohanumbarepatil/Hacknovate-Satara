# Citizen Safety & Emergency Response - Pre-Hackathon Starter

Production-grade reusable blueprint for 30-hour hackathon execution with fully separated frontend and backend.

## Structure

```text
root/
├── frontend/  # React + TypeScript + Tailwind + Router + reusable UI
└── backend/   # Express + MongoDB + JWT + modular APIs
```

## Frontend Highlights

- Reusable UI system (`components/ui`)
- Common modules: Navbar, Alert Popup, Stat Cards
- Reusable pages:
  - Login
  - Dashboard
  - SOS
  - Maps
  - Emergency Contacts
  - Incident Report
  - Chatbot UI (embedded in dashboard)
- Auth context + protected routing
- Service layer for API integration
- Theme-ready premium matte/charcoal design tokens

## Backend Highlights

- JWT auth and role-aware middleware
- Modular controllers/routes/services
- Reusable APIs:
  - `/api/auth`
  - `/api/users`
  - `/api/incidents`
  - `/api/sos`
  - `/api/alerts`
  - `/api/notifications`
  - `/api/chatbot`
  - `/api/contacts`
  - `/api/maps`
- Reusable Mongo schemas:
  - User
  - EmergencyContact
  - Incident
  - Alert
  - Notification
  - ChatConversation
  - SosLog

## Quick Start

1. **Frontend**
   - Copy `frontend/.env.example` to `.env`
   - `cd frontend && npm install && npm run dev`
2. **Backend**
   - Copy `backend/.env.example` to `.env`
   - `cd backend && npm install && npm run dev`

## Hackathon Workflow

Before reveal:
- Keep architecture and UI generic
- Keep APIs modular and entity-driven

After reveal:
- Modify domain labels and business workflows only
- Reuse all components/routes/services with minimal changes
