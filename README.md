# Nexus

Nexus is an extensible AI assistant workspace with a 3D Neon Defender mini-game, AI chat, and a GitHub repository creation panel.

## Features in this starter
- 3D browser game powered by Three.js.
- AI chat through a server-side OpenAI API proxy.
- Create GitHub repositories from the workspace, choosing public or private visibility.
- GitHub and OpenAI secrets stay on the server; never put them in browser code.
- Computer actions require a separate desktop agent, scoped permissions, and confirmation.

## Run locally
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env`.
3. Add `OPENAI_API_KEY`.
4. Create a GitHub token with permission to create repositories and set it as `GITHUB_TOKEN`.
5. Set `NEXUS_ADMIN_TOKEN` to a long, random secret. The repository-creation panel requests it to authorize creation.
6. Run `npm install`.
7. Run `npm start`.
8. Open http://localhost:3000.

Never commit `.env` or expose API keys in browser code. Do not deploy this starter's admin-token flow publicly without proper user authentication, HTTPS, CSRF protections, and rate limiting. Keep the GitHub token on a trusted server and grant only the minimum required permissions.

## Capability roadmap
- Writing/editing/summarizing, coding, research, Q&A, planning: available through AI chat.
- Image/video/audio creation: integrate dedicated generation providers.
- Visual/camera help: explicit user-selected image/video input; camera access must be opt-in.
- Data and file handling: scoped file upload, parsing, preview, and export with user approval.
- Computer automation: separately installed desktop companion with allowlisted actions, visible activity, per-action consent, emergency stop, and audit log. A browser tab alone cannot control the whole computer.
- Security and monitoring: opt-in local health checks and security diagnostics; no covert monitoring.

## Architecture
- `public/`: browser UI and 3D game.
- `server.js`: server-side AI and GitHub API proxy.
- Future `desktop/`: permissioned desktop companion (not implemented yet).

This is a starter foundation, not a claim that every roadmap integration is already implemented.