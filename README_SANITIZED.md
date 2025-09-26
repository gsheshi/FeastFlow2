FeastFlow - Sanitized copy
-------------------------

What I changed in this copy to remove hosting footprints and prepare for:
  - Frontend: Vercel
  - Backend: Render

Removed:
  - .git/ (repository metadata)
  - .replit
  - .local
  - attached_assets/

Added:
  - vercel.json  -> instructs Vercel to build root package.json and serve client/dist
  - render.yaml  -> placeholder manifest for Render web service (edit repo/branch/region as needed)
  - README_SANITIZED.md (this file)

Notes & next steps:
  1. Vercel
     - In the Vercel project settings, set Root Directory to the repo root (this file).
     - Vercel will run: npm run build (uses root package.json) and expects the static output at client/dist.
     - If you prefer, move client to its own package.json and set the build accordingly.

  2. Render
     - Create a new Web Service on Render, connect your repo (or upload), and use:
         Build Command: npm ci && npm run build
         Start Command: npm start
     - Ensure environment variables (DB, API keys) are set in Render's dashboard.

  3. Sanitization
     - This sanitized copy removed runtime/host-specific metadata. If there are other files you want removed, tell me which patterns.

If you want, I can also:
  - Split client into its own package.json and add a simple client/package.json
  - Create a Dockerfile for the backend
  - Create a GitHub Actions workflow for CI/CD to Render/Vercel

