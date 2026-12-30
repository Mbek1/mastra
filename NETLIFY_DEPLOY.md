# Deploy Mastra to Netlify (no local development required)

This repository is prepared for Netlify. The React + Vite app is in `frontend/`.

## Option A — Deploy the source archive with Netlify Drop

1. Sign in to Netlify in your browser: https://app.netlify.com/drop
2. Extract `Mastra_Netlify_Deploy.zip` on your computer. Do not open or run a terminal.
3. Drag the extracted `mastra-build` folder into the Netlify Drop area (or drag the ZIP if the Drop interface accepts ZIP uploads).
4. Keep the browser open while Netlify detects the Vite app, installs dependencies and builds it.
5. When the deploy finishes, open the generated `*.netlify.app` URL.

The root `netlify.toml` configures the frontend base directory, build command, publish directory and React Router fallback. Use a logged-in Netlify session so Netlify can run the build from source.

## Option B — GitHub-connected deployment (recommended for ongoing development)

The GitHub repository is currently empty, so the source must be added before Netlify can import it. You can do this entirely in your browser, without running the project locally:

1. Extract this ZIP file.
2. Open `https://github.com/Mbek1/mastra`.
3. Select **Add file → Upload files**.
4. Drag the contents of the extracted `mastra-build` folder (including `frontend/`, `backend/`, `docs/`, `README.md`, `.gitignore` and `netlify.toml`) into the upload area. Do not upload only the ZIP file.
5. Commit the upload to `main` with a message such as `chore: add Mastra starter application`.

Then open Netlify:

1. Select **Add new project → Import an existing project**.
2. Choose **GitHub** and authorise Netlify to access `Mbek1/mastra`.
3. Select the `main` branch.
4. Confirm the settings detected from `netlify.toml`:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Select **Deploy**.

New commits pushed to the production branch will trigger new deployments. Pull requests and other branches can be used for preview deploys.

## Notes

- The current app uses demonstration tender records. It is not connected to live ZPPA, parastatal or private-sector feeds.
- The current application saves shortlisted tender IDs in the user's browser only. Authentication, a shared database, backend API and real bid-submission integrations are not included yet.
- Government tender submission should continue through the official channel unless an authorised integration is implemented.
- Do not add API keys, passwords or private credentials to frontend environment variables. Anything prefixed with `VITE_` is exposed to the browser.
