# Dasara Developers

Next.js marketing site for Dasara Developers, with **Dasara Utsav** as the flagship 4BHK villa community in Chikkatirupathi.

## Local

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Owner access

Set `OWNER_PASSWORD` to a random secret with at least 32 characters in the local environment and in each Vercel environment that needs owner access. For example, generate one with `openssl rand -hex 32`. Owner sign-in and lead APIs remain unavailable when the variable is missing or too short.

## Deploy

Vercel project root is this folder (`dasara-web`).
