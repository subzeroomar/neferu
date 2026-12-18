# Neferu

The project is split into three independent member workspaces. Install dependencies separately in the frontend and backend folder you work in.

- `omar/frontend/` and `omar/backend/`: accounts, profiles, communities, search, email 2FA. Omar owns MongoDB.
- `ali/frontend/` and `ali/backend/`: posts, feeds, votes, AI summaries, and deployment lead.
- `hagar/frontend/` and `hagar/backend/`: comments, nested replies, moderation, and private/group chat.

Ali and Hagar's feature handlers are TODO scaffolds so they can implement their slices. Their APIs have local health endpoints; they do not yet persist feature data. Coordinate any schema changes with Omar.

Local ports: Omar frontend/API `5173`/`5000`; Ali `5174`/`5001`; Hagar `5175`/`5002`.
