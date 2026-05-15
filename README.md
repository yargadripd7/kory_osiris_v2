# Kory Osiris v2 — Developer Scaffold (VS Code)

## Overview
Kory Osiris v2 is a two-surface platform:
- Public: Mythos edition — web chat + 3D rocker avatar (public autonomous surface).
- Private: G.I.L. Guard — admin console, governance, sandboxed execution, global threat interface.

This repo is a developer scaffold for local development and testing. It is **not** production hardened.

## Prerequisites
- Docker Desktop (with WSL2 on Windows)
- Node 18+
- Python 3.10+ (for TorchAdapter stubs)
- VS Code + recommended extensions

## Setup (local dev)
1. Clone:
```bash
git clone <repo> Kory_Osiris_v2
cd Kory_Osiris_v2
KORY_ADMIN_PASSWORD=your_admin_password
KORY_JWT_SECRET=replace_with_strong_secret
KORY_DATABASE_URL=postgresql://postgres:postgres@localhost:5432/kory
KORY_REDIS_URL=redis://localhost:6379
KORY_TORCH_MODEL_PATH=/models/glm-5.1
PORT=4000
cd infra
docker compose up -d
psql $KORY_DATABASE_URL -f migrations/0001_init_audit.sql
cd kory-backend
npm ci
npm start
cd kory-frontend
npm ci
npm run dev
Open UI:

Frontend: http://localhost:5173

Backend health: http://localhost:4000/api/health

Admin login (Michael)
In Admin panel, enter the KORY_ADMIN_PASSWORD value to receive a JWT.

Michael is seeded as immutable admin and cannot be removed by API.

Acceptance checklist
GET /api/health returns 200.

POST /api/admin/login with admin password returns JWT.

Admin WebSocket receives audit:initial.

Public chat roundtrip via Socket.IO.

Avatar loads public/models/kory_rocker.glb and responds to viseme events (if provided).

Sandbox runner executes a safe job and logs audit events.

Security & Governance (before production)
Move env vars to a secret manager.

Replace Docker sandbox with microVMs (Firecracker) for untrusted code.

Define G.I.L. policies and denylist.

Pen test and third-party security review.

Backup and DR plan for audit store.

Operator handbook (Michael)
Autonomy modes: supervised | semi_autonomous | autonomous. Use AdminPanel to toggle.

Approvals: high-risk sandbox jobs appear in pending approvals; approve via AdminPanel.

Threat interface: watch the global threat score; if > threshold, set supervised mode.

Persona tuning: persona genome editor in AdminPanel adjusts tone and expressiveness.

Deploying new model: upload model to KORY_TORCH_MODEL_PATH, update deployment image, and roll out via CI with canary.

Notes
This scaffold intentionally uses stubs for model inference and sandboxing. Replace stubs with production-grade components (GPU-backed model serving, microVM sandboxing, hardened G.I.L.) before public exposure.

Code

---

## Final notes and next steps

- This bundle is a **developer scaffold**. It provides a working local prototype for the public and private surfaces, admin immutability, G.I.L. prechecks, avatar hooks, and orchestration stubs.
- **Do not** expose this to the public internet without hardening: secrets in secret manager, sandbox microVMs, egress allowlists, pen test, and monitoring.
- If you want, I can now:
  - **A.** Paste every file content again in a single message in exact order for copy/paste (I already provided the core files above).
  - **B.** Produce additional files (unit tests, Prometheus `/metrics` stub, Datadog dashboard JSON, Grafana templates).
  - **C.** Walk through running the system step‑by‑step in your environment (local or GCP/GKE) and produce the exact commands for each step.

Tell me which of A, B, or C you want next and I’ll proce