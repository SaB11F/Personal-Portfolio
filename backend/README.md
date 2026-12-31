# Portfolio API

Express API for the portfolio frontend.

## Routes

- `GET /api/health` - health check
- `POST /api/contact` - stores and/or forwards contact messages

## Environment

Create `backend/.env` and configure:

- Optional: `CLIENT_URL` with extra allowed origins (`https://kolednik.com` is always allowed)
- `MONGO_URI` if you want to store messages in MongoDB
- `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (required, the server exits without them)
- Optional: `CONTACT_FROM_EMAIL` to control the sender identity instead of the default Resend onboarding sender, which only delivers to the Resend account's own email

## Render Deployment

This repo includes a root [render.yaml](/c:/App 5 Personal Portfolio/render.yaml) that deploys the backend as a Node web service.

In Render:

1. Create a new Blueprint instance from the repo, or create a Web Service manually.
2. If you create it manually, use:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Health Check Path: `/api/health`
3. Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL`. Add `MONGO_URI` if you also want messages stored.
