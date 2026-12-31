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

## Blog and LinkedIn

Posts are Markdown files in `frontend/content/posts/`, named `YYYY-MM-DD-slug.md`
(see `_TEMPLATE.md`). `npm run posts` (run automatically before `dev`, `web`,
`start` and `export:web`) turns them into `frontend/data/posts.generated.json`,
which feeds `/blog` and `/blog/<slug>`. Posts with `draft: true` are skipped.

When a new post is merged to `main`, `.github/workflows/linkedin-publish.yml`
waits until `https://kolednik.com/blog/<slug>` is live, then shares the post's
`linkedin:` text with a link to the page.

One-time setup:

1. Create an app at https://www.linkedin.com/developers/apps and add the
   products **Share on LinkedIn** and **Sign In with LinkedIn using OpenID Connect**.
2. Generate a token with scopes `openid profile w_member_social` in the
   developer portal's OAuth token generator.
3. Run `LINKEDIN_ACCESS_TOKEN=<token> node frontend/scripts/linkedin-publish.mjs --whoami`
   to get your person URN.
4. Add repository secrets `LINKEDIN_ACCESS_TOKEN` and `LINKEDIN_PERSON_URN`.

The token expires after 60 days. When it does, the workflow fails with a 401
message; generate a new token and update the secret.
