# AI Content Generator

Next.js application for generating content from templates with Google Gemini. Clerk handles sign-in and protects the dashboard.

## Requirements

- Node.js 20.9 or newer
- npm
- A Clerk application and a Google Gemini API key

## Run locally

1. From this directory, install dependencies:

   ```bash
   npm ci
   ```

2. Copy `.env.example` to `.env.local` and add the keys from your Clerk application and Google AI Studio.
3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 to view the dashboard.

In local development (`npm run dev`), `/` and `/dashboard` open directly so you can work on the dashboard without Clerk's hosted sign-in UI. Production deployments still require Clerk authentication.

For a production-like local run, use `npm run build` followed by `npm run start`.

## Environment variables

| Variable | Required | Where to get it |
| --- | --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Yes | Clerk Dashboard → API keys |
| `CLERK_SECRET_KEY` | Yes | Clerk Dashboard → API keys |
| `GEMINI_API_KEY` | Yes | Google AI Studio API key |

Keep secret keys out of source control. `.env.local` is ignored by Git. The Gemini key is used only in the server API route.

## Deploy to Vercel

1. Push this project to a Git repository and import it into Vercel. Set the Vercel **Root Directory** to `ai-content-generator` if the repository also contains its parent folder.
2. Keep the framework preset as **Next.js** and the default build command (`npm run build`).
3. Add all three environment variables above in the Vercel project settings for the environments you will use (Preview and Production).
4. Deploy. For Clerk, add the resulting Vercel domain to the Clerk application's allowed domains/URLs, and configure the Clerk sign-in and sign-up URLs as needed in Clerk Dashboard.

Redeploy after changing environment variables. Vercel uses the standard Next.js build and server runtime; no static export or custom server is needed.

## Dashboard features

- Generation history and writing preferences are saved in the current browser's local storage. History keeps up to 50 generated results and can be cleared from the History page.
- Billing is an informational page only. A payment provider and subscription records have not been connected, so the app does not offer checkout or invoices yet.
