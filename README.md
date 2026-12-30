# Aashray Life website

Requires Node.js 18.17+ and internet access (Google Fonts are fetched at build time).

    npm install
    cp .env.example .env.local   # then fill in the values
    npm run dev                  # http://localhost:3000

Type check and production build:

    npx tsc --noEmit
    npm run build
    npm run start

## Before launch
- Set the values in `.env.local` (and in your host). Without a contact email, the form button stays disabled. Rebuild after changes.
- Replace the placeholder artwork in `public/images/` with licensed photography. To use JPGs, update the paths in `components/ui.tsx` and `app/page.tsx` and remove `unoptimized`.
- Confirm service copy (`lib/content.ts`) and add a privacy policy.
- Next.js 14 no longer receives security fixes; plan an upgrade as a separate task.
