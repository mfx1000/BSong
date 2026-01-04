**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Create a `.env` or `.env.local` and set required environment variables (see `.env.example`). Keep **server-only** secrets private (do NOT prefix them with `NEXT_PUBLIC_`).
3. Run the app locally (Next.js):
   `npm run dev`

Deployment tip: Vercel is a good choice for Next.js apps — set the required environment variables in the Vercel dashboard under Project Settings -> Environment Variables.
