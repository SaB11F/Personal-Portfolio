# Rene Kolednik Portfolio

One-page portfolio focused on the pieces that matter for interviews: an Expo + React Native Web frontend and a lean Express/Mongo contact API.

## Structure

- `frontend/` - Expo app for web, built with React Native Web (static export)
- `backend/` - Express API with the contact route
- `e2e/` - Playwright smoke tests (run against the Metro dev server)

## Run locally

1. Install dependencies in `frontend/` and `backend/`
2. Copy `backend/.env.example` to `backend/.env` and fill in the values
3. Start the API with `npm run dev:backend`
4. Start the frontend with `npm run dev:frontend`

Local dev needs no `EXPO_PUBLIC_API_URL`: `frontend/lib/api.js` falls back to
`http://localhost:5000/api` on localhost. The production API URL is committed
in `frontend/.env.production`, which `expo export` (the production build)
loads automatically. Do not put the production URL in `frontend/.env` — that
would make local dev and e2e tests hit the live API.

## Contact flow

`POST /api/contact` validates input (types, email format, length limits
mirroring the Mongoose schema), rate-limits to 5 requests per 15 minutes, and:

- saves messages to MongoDB when `MONGO_URI` is configured
- sends an email notification through Resend

If neither storage nor delivery succeeds, the endpoint returns 503 instead of
pretending the message was delivered.

## Deploy Backend To Render

The repo includes [render.yaml](render.yaml) for the backend service.

For the first deployment:

1. Push the repo to GitHub.
2. In Render, create a new Blueprint or Web Service from the repo.
3. Deploy the `backend/` service and fill in the env vars the blueprint
   prompts for. `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are **required** —
   the API exits at startup without them. `https://kolednik.com` is
   always allowed by CORS; set `CLIENT_URL` only for additional origins. `MONGO_URI` is optional (email-only mode without it).
4. After Render gives you the backend URL, make sure it matches
   `EXPO_PUBLIC_API_URL` in `frontend/.env.production`.

## Deploy Frontend To Render

The frontend deploys as a Render Static Site:

- Build command: `npm ci --prefix frontend && npm --prefix frontend run export:web`
- Publish directory: `frontend/dist`

`EXPO_PUBLIC_API_URL` is baked in at build time from
`frontend/.env.production` (a Render env var with the same name also works
and takes precedence). The export script copies `+not-found.html` to
`404.html` so Render serves the branded 404 page.

## Lab page and LinkedIn

`/blog` (the Lab page) shows three kinds of post in one list, newest first:

- **Hand-picked LinkedIn posts** in `frontend/data/blogContent.js`. They open on LinkedIn.
- **Synced LinkedIn posts** in `frontend/data/linkedinSynced.json`, written by
  `.github/workflows/linkedin-sync.yml` once a day. They open on LinkedIn.
- **Site posts**: Markdown files in `frontend/content/posts/YYYY-MM-DD-slug.md`
  (see `_TEMPLATE.md`), with their own page at `/blog/<slug>`. `npm run posts`
  builds them into `frontend/data/posts.generated.json`; it runs automatically
  before `dev`, `web`, `start` and `export:web`. Posts with `draft: true` are skipped.

### LinkedIn sync setup (one time)

The sync reads your own posts through LinkedIn's Member Data Portability API,
which is self-serve for members in the EU/EEA and Switzerland.

1. At https://www.linkedin.com/developers/apps create an app. For the company
   page, pick LinkedIn's "Member Data Portability (Member) Default Company";
   do not create your own page.
2. On the app's **Products** tab, request **Member Data Portability API (Member)**.
3. In the developer portal's OAuth token generator, pick the app and the scope
   `r_dma_portability_self_serve`, then allow access.
4. Add the token as the repository secret `LINKEDIN_DMA_TOKEN`.
5. Run the workflow once from the Actions tab. LinkedIn can take a day or two
   to prepare the first snapshot; until then the run finds no posts.

Only posts LinkedIn marks as public are synced, and only posts newer than the
newest hand-picked entry. The token has no refresh: when it expires the run
fails with a message saying so, and you repeat step 3 and update the secret.
