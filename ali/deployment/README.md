# Ali's deployment bonus

Ali coordinates deployment for the integrated project after the three feature apps are ready.

- Frontend: `ali/frontend/`; local port 5174.
- API: `ali/backend/`; local port 5001.
- Build Docker images from the project root with the Dockerfiles in this directory.
- Set `VITE_API_URL` to the API URL, and set `CLIENT_URL` on the API.
- Keep AI credentials in the API host's secret settings, never frontend variables.
- Coordinate MongoDB and shared auth settings with Omar.

The current API and frontend handlers are scaffolds; deployment is a later step after implementation and integration.
