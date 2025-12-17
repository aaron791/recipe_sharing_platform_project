# Recipe Sharing Platform

Recipe Sharing Platform is a Next.js application for publishing and maintaining cooking recipes. Authenticated users manage personal recipes, upload images through Supabase Storage, and calculate calorie and macronutrient values for ingredient lists using the Edamam Nutrition Analysis API. Supabase provides authentication, the Postgres database, and object storage.

## Overview

- User authentication with Supabase Auth (email/password and social providers).
- Recipe create/read/update/delete workflows persisted in Supabase Postgres (`rezepte` table).
- Image upload, storage, and removal via Supabase Storage.
- Automatic nutrition analysis (calories, protein, fat, carbohydrates) per recipe using Edamam.
- Responsive interface styled with Tailwind CSS and DaisyUI.

## Tech Stack

| Layer            | Technology                                                |
| ---------------- | --------------------------------------------------------- |
| Framework        | Next.js 14 App Router (React 18 + TypeScript)             |
| Backend services | Supabase (Auth, Postgres, Storage, supabase-ssr)          |
| Nutrition API    | Edamam Nutrition Analysis API                             |
| Styling          | Tailwind CSS 3, DaisyUI, Tailwind Typography              |
| Tooling          | TypeScript, npm scripts (`dev`, `build`, `start`) |

## Architecture

- **Supabase clients**

  - `utils/supabase/server.ts`: server-side `createClient` for Server Components, server actions, and SSR access to cookie-based sessions.
  - `utils/supabase/client.ts`: browser `createClient` for client interactions such as image uploads.

- **Session refresh**

  - `middleware.ts` calls `updateSession` from `utils/supabase/middleware.ts` to refresh Supabase sessions on protected routes.

- **Nutrition workflow**

  - `utils/edamam/edamam.ts` formats ingredient strings, submits them to Edamam, and returns normalized nutrition data consumed by `app/rezept/new/RezeptCreation.tsx` and `app/rezept/edit/[rezeptId]/RezeptEdit.tsx`.

- **Image handling**

  - `components/ImageUpload.tsx` uploads images to a Supabase Storage bucket (e.g. `rezeptImg`) using the browser client; `next.config.js` defines `remotePatterns` for Supabase image domains.

- **UI composition**
  - `app/layout.tsx` delivers global layout, metadata, navbar, and footer.
  - `app/page.tsx`, `app/dashboard/page.tsx`, and `app/rezept/[rezeptId]/page.tsx` render recipe feeds, dashboards, and details via server components.

## Environment Variables

Create `.env.local` with:

```
NEXT_PUBLIC_SUPABASE_URL=<your_supabase_project_url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your_supabase_anon_key>
NEXT_PUBLIC_EDAMAM_APP_ID=<your_edamam_app_id>
NEXT_PUBLIC_EDAMAM_APP_KEY=<your_edamam_app_key>
VERCEL_URL=<optional_deployment_hostname>
```

`NEXT_PUBLIC_*` variables are exposed to the browser; keep non-public keys on the server or in deployment secrets.

## Getting Started

```bash
git clone https://github.com/henry104605/rezept-forum-nextjs
cd rezept-forum-nextjs
npm install
npm run dev
# open http://localhost:3000
```

## Deployment

- Suitable for Vercel or any Node-compatible hosting platform.
- Configure the same environment variables in the deployment provider.
- Ensure the Supabase Storage bucket referenced in `ImageUpload.tsx` exists.
- Build with `npm run build`; production start uses `npm run start`.

## Key Files

- `app/layout.tsx` – root layout and metadata
- `app/page.tsx` – public recipe listing
- `app/dashboard/page.tsx` – authenticated dashboard
- `app/rezept/[rezeptId]/page.tsx` – recipe detail view with nutrition
- `app/rezept/new/RezeptCreation.tsx` – recipe creation workflow
- `components/ImageUpload.tsx` – Supabase Storage uploads
- `components/MacronutrientsDisplay.tsx` – nutrition summary rendering
- `utils/edamam/edamam.ts` – Edamam integration
- `utils/supabase/server.ts` / `client.ts` / `middleware.ts` – Supabase helpers
- `middleware.ts` – session refresh middleware

## Data Model (Supabase Postgres)

`rezepte` table (example columns):

| Column       | Type        | Description                       |
| ------------ | ----------- | --------------------------------- |
| id           | uuid        | Primary key                       |
| titel        | text        | Recipe title                      |
| beschreibung | text        | Short description                 |
| zutaten      | text[]      | Ingredient list                   |
| anleitung    | text        | Preparation steps                 |
| dauer        | numeric     | Preparation time in minutes       |
| kalorien     | numeric     | Total calories                    |
| carbs        | numeric     | Carbohydrate calories             |
| fats         | numeric     | Fat calories                      |
| proteins     | numeric     | Protein calories                  |
| image_url    | text        | Supabase Storage URL              |
| public       | boolean     | Visibility flag                   |
| user_id      | uuid        | Foreign key to Supabase Auth user |
| created_at   | timestamptz | Creation timestamp                |
| updated_at   | timestamptz | Update timestamp                  |

Enable Supabase Row-Level Security so only the owning user can update or delete their recipes.

## Security and Operational Notes

- Validate ingredient input before invoking Edamam to avoid parsing failures; handle null responses returned by `fetchNutritionAnalysis`.
- Rotate Supabase and Edamam keys periodically; do not expose server-only credentials in client bundles.
- Audit Supabase Storage buckets and Postgres policies for least-privilege access.

## Contributors

Attapon · Tarek · Aaron · Liam · Henry