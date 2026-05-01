# HANDZA — On-Demand Labor Marketplace

Built with **Next.js 14 + Supabase** — 100% free to host and run.

---

## 🚀 FULL SETUP GUIDE (3 Steps)

---

### STEP 1 — Set Up Supabase (Free Database)

1. Go to **https://supabase.com** → click **Start for Free**
2. Sign up and create a new project (choose any region, remember your password)
3. Wait ~2 minutes for the project to spin up
4. In your Supabase dashboard, click **SQL Editor** in the left sidebar
5. Click **New query**
6. Open the file `supabase-schema.sql` from this project
7. Copy all the SQL and paste it into the editor → click **Run**
8. You should see "Success" — your database is ready!
9. Go to **Settings → API** in Supabase
10. Copy your:
    - **Project URL** (looks like `https://xxxx.supabase.co`)
    - **anon public** key (long string starting with `eyJ...`)

---

### STEP 2 — Configure Your Project

1. In this project folder, copy `.env.local.example` to `.env.local`:
   ```
   cp .env.local.example .env.local
   ```
2. Open `.env.local` and replace the placeholders:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJyour-anon-key-here
   ```
3. Save the file.

---

### STEP 3 — Deploy to Vercel (Free Hosting)

1. Push this project to **GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial HANDZA launch"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/handza.git
   git push -u origin main
   ```

2. Go to **https://vercel.com** → Sign up with GitHub

3. Click **Add New Project** → Import your `handza` GitHub repo

4. In the **Environment Variables** section, add:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key

5. Click **Deploy** — done! ✅

Your site will be live at `https://handza.vercel.app` (or your custom domain)

---

## 🛠 Run Locally

```bash
npm install
cp .env.local.example .env.local
# Fill in .env.local with your Supabase credentials
npm run dev
```

Open **http://localhost:3000**

---

## 📁 Project Structure

```
handza/
├── app/
│   ├── page.tsx              ← Homepage
│   ├── dashboard/page.tsx    ← User dashboard
│   ├── jobs/
│   │   ├── page.tsx          ← Browse jobs
│   │   ├── new/page.tsx      ← Post a job (employers)
│   │   └── [id]/page.tsx     ← Job detail + apply
│   ├── workers/page.tsx      ← Browse workers
│   └── auth/
│       ├── login/page.tsx    ← Sign in
│       ├── signup/page.tsx   ← Register (worker or employer)
│       └── callback/route.ts ← Auth callback
├── components/
│   └── Navbar.tsx            ← Navigation bar
├── lib/
│   ├── supabase.ts           ← Supabase browser client
│   ├── supabase-server.ts    ← Supabase server client
│   └── types.ts              ← TypeScript types
└── supabase-schema.sql       ← Run this in Supabase SQL Editor
```

---

## ✅ Features Included

- **Worker signup** — register, set skills, hourly rate, toggle availability
- **Employer signup** — register, post jobs with category/location/pay
- **Job board** — browse, filter by category, search
- **Job detail** — apply with message
- **Worker directory** — browse by skill, filter available-only
- **Dashboard** — role-aware (workers see jobs, employers see postings)
- **Auth** — email/password via Supabase Auth
- **Database** — PostgreSQL with RLS (Row Level Security)
- **Auto-profile creation** — trigger creates profile on signup
- **Rating system** — auto-updated on new reviews

---

## 🆓 Free Tier Limits

| Service | Free Limit |
|---------|-----------|
| Supabase DB | 500 MB |
| Supabase Auth | 50,000 users/month |
| Supabase Storage | 1 GB |
| Vercel Hosting | Unlimited deployments |
| Vercel Bandwidth | 100 GB/month |

This is more than enough to launch and grow to thousands of users!

---

Built for HANDZA — *Connecting the right hands to the right work.* 🤝
