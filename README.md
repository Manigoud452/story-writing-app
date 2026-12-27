# Story Writing App

A React and Vite story-writing application using Supabase.

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file from the safe template:

   ```bash
   copy .env.example .env
   ```

3. Replace the placeholder values in `.env` with your Supabase project URL and
   publishable/anon key.

4. Start the app:

   ```bash
   npm run dev
   ```

The `.env` file is ignored by Git. Never add a Supabase `service_role` key,
database password, or other server secret to a `VITE_` variable.

## GitHub upload

1. Initialize Git in the project folder:

   ```bash
   git init
   ```

2. Add and commit the safe project files:

   ```bash
   git add .
   git commit -m "Initial commit"
   ```

3. Create a new empty repository on GitHub. Do not initialize it with a README,
   license, or `.gitignore`.

4. Connect the local repository and push:

   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   git push -u origin main
   ```

5. In your hosting provider, add the two environment variables from `.env`
   (`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`). Do not upload `.env`.

## Security notes

- The Supabase publishable/anon key is designed for browser applications.
  It is visible in the built JavaScript and is not a server secret.
- Protect database tables with Supabase Row Level Security (RLS) policies.
- Never place a `service_role` key or database password in this frontend.
