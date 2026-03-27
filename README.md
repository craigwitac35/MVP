# Recovery App

A calm, supportive, privacy-conscious recovery web app that helps users track sobriety streaks, log daily mood and cravings, journal reflections, access coping tools, and reach support contacts quickly.

## What it is

A recovery support web app for tracking daily progress, journaling, coping tools, and support contacts. Built with a privacy-first approach — your data stays yours.

## Stack

- [Next.js 15](https://nextjs.org/) — App Router, React Server Components
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) — accessible component primitives
- [Supabase](https://supabase.com/) — auth, Postgres, row-level security
- [Zod](https://zod.dev/) — schema validation
- [React Hook Form](https://react-hook-form.com/)
- [TanStack Query](https://tanstack.com/query)
- [Framer Motion](https://www.framer.com/motion/)
- [lucide-react](https://lucide.dev/)

## Getting started

1. Clone the repo

   ```bash
   git clone https://github.com/craigwitac35/MVP.git
   cd MVP
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Copy the example env file and add your Supabase keys

   ```bash
   cp .env.example .env.local
   ```

4. Open `.env.local` and fill in your Supabase project credentials:

   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

5. Apply database migrations

   ```bash
   npx supabase db push
   ```

6. Run the dev server

   ```bash
   npm run dev
   ```

## Environment variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service role key (server-side only) |

## Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
npm run test      # Run tests
```

## Deployment

This app is designed to deploy to [Vercel](https://vercel.com/). Connect your GitHub repository to a Vercel project, then add the environment variables in the Vercel dashboard.

For database hosting, create a [Supabase](https://supabase.com/) project and run migrations from the `supabase/migrations/` directory.

## Safety note

This product supports wellness and habit tracking. **It is not a substitute for emergency or clinical care.** If you or someone you know is in crisis, please contact a qualified mental health professional or call emergency services.

- **Crisis Text Line**: Text HOME to 741741
- **SAMHSA Helpline**: 1-800-662-4357
- **National Suicide Prevention Lifeline**: 988

## Privacy

User data is stored in a Supabase Postgres database protected by row-level security policies. No user data is sold or shared with third parties.

## License

[MIT](./LICENSE)

