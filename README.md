# Nexus

Nexus is an extensible AI assistant workspace with a 3D Neon Defender mini-game and a secure server-side AI chat foundation.

## Current foundation
- 3D browser game powered by Three.js.
- AI chat endpoint; API key stays on the server.
- Workspace UI for writing, coding, research, planning, and file/data assistance.
- Explicit safety boundary: computer actions require a separate desktop agent, scoped permissions, and confirmation.

## Run locally
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env`.
3. Add your API key to `.env`.
4. Run `npm install`.
5. Run `npm start`.
6. Open http://localhost:3000.

Never commit `.env` or expose API keys in browser code.

## Capability roadmap
- Writing/editing/summarizing, coding, research, Q&A, planning: available through AI chat.
- Image/video/audio creation: integrate dedicated generation providers and display their outputs in the workspace.
- Visual/camera help: add an explicit user-selected image/video input flow; camera access must be opt-in.
- Data and file handling: add scoped file upload, parsing, preview, and export with user approval.
- Computer automation: build a separately installed desktop companion with allowlisted actions, visible activity, per-action consent, emergency stop, and audit log. A browser tab alone cannot control the whole computer.
- Security and monitoring: add opt-in local health checks and security diagnostics; no covert monitoring or credential collection.

## Architecture
- `public/`: browser UI and 3D game.
- `server.js`: server-side AI API proxy.
- Future `desktop/`: permissioned desktop companion (not implemented yet).

This is a starter foundation, not a claim that every roadmap integration is already implemented.
