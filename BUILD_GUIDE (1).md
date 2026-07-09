# AKSHATAWORKS.com — Build & Ship Guide

Work through these in order. Each step ends with something you can see working before moving on.

---

## Step 0 — Accounts (15 min)

Create free accounts on **GitHub**, **Supabase**, and **Vercel**. Buy `akshataworks.com` (Namecheap / GoDaddy / Cloudflare). Don't point the domain anywhere yet.

---

## Step 1 — Create the project locally

```bash
npx create-next-app@latest akshataworks
# TypeScript: Yes · Tailwind: Yes · App Router: Yes · src/ dir: Yes · Turbopack: Yes
cd akshataworks
npm install @supabase/supabase-js @supabase/ssr framer-motion lucide-react
npm run dev
```

Open `http://localhost:3000`. You should see the Next.js starter.

Push it to GitHub now — every later step becomes a commit:

```bash
git add . && git commit -m "init" && git remote add origin <your-repo-url> && git push -u origin main
```

---

## Step 2 — Drop in the design

1. Copy `AkshataWorks.jsx` into `src/components/Portfolio.tsx`.
2. Replace `src/app/page.tsx` with:

```tsx
import Portfolio from "@/components/Portfolio";
export default function Home() { return <Portfolio />; }
```

3. Move the fonts to `src/app/layout.tsx` (faster than `@import`):

```tsx
import { Playfair_Display, Poppins, Inter } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });
const poppins  = Poppins({ subsets: ["latin"], weight: ["300","400","500","600"], variable: "--font-body" });
const inter    = Inter({ subsets: ["latin"], variable: "--font-ui" });

export const metadata = {
  title: "Akshata — Design strategist",
  description: "Portfolio of Akshata: design systems, research, applied AI.",
  openGraph: { images: ["/og.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

Then in the CSS, swap `'Playfair Display'` → `var(--font-display)`, `'Poppins'` → `var(--font-body)`, `'Inter'` → `var(--font-ui)`, and delete the `@import` line.

**Checkpoint:** the site looks identical, but fonts load instantly.

---

## Step 3 — Supabase project + database

In Supabase, create a project (region: Mumbai / Singapore). Copy the URL and anon key into `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...      # server only — never expose
```

Add `.env.local` to `.gitignore` (Next.js already does).

Open the SQL editor and run:

```sql
create table projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  short text,
  body text,
  cover_url text,
  category text,
  year int,
  stack text[] default '{}',
  tags text[] default '{}',
  featured boolean default false,
  archived boolean default false,
  sort_order int default 0,
  passcode text,                       -- numeric string; null = public
  created_at timestamptz default now()
);

create table project_files (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  name text not null,
  path text not null,                  -- storage path
  ext text not null,
  sort_order int default 0
);

create table certificates (
  id uuid primary key default gen_random_uuid(),
  title text, issuer text, year int, image_url text, sort_order int default 0
);

create table certifications (
  id uuid primary key default gen_random_uuid(),
  title text, org text, issue_date date, credential_id text, verify_url text
);

create table documents (                -- SOP, resume, LORs
  id uuid primary key default gen_random_uuid(),
  kind text check (kind in ('sop','resume','lor')),
  title text, subtitle text, body text, file_path text, sort_order int default 0
);
```

---

## Step 4 — Row Level Security (this is the important one)

Without RLS, anyone with your anon key reads every passcode. Turn it on:

```sql
alter table projects        enable row level security;
alter table project_files   enable row level security;
alter table certificates    enable row level security;
alter table certifications  enable row level security;
alter table documents       enable row level security;

-- Public read for the open sections
create policy "public read certs"        on certificates    for select using (true);
create policy "public read certifications" on certifications for select using (true);
create policy "public read documents"    on documents       for select using (true);

-- Anyone signed in (i.e. you) can do everything
create policy "admin all projects" on projects       for all using (auth.role() = 'authenticated');
create policy "admin all files"    on project_files  for all using (auth.role() = 'authenticated');
create policy "admin all certs"    on certificates   for all using (auth.role() = 'authenticated');
create policy "admin all certifs"  on certifications for all using (auth.role() = 'authenticated');
create policy "admin all docs"     on documents      for all using (auth.role() = 'authenticated');
```

Notice there is **no public select policy on `projects`**. Visitors never query that table directly. Instead:

```sql
-- Safe listing: metadata only, no passcode, no body
create or replace function public_projects()
returns table (id uuid, title text, slug text, short text, cover_url text,
               category text, year int, tags text[], featured boolean, locked boolean)
language sql security definer set search_path = public as $$
  select id, title, slug, short, cover_url, category, year, tags, featured,
         (passcode is not null) as locked
  from projects where archived = false order by sort_order, year desc;
$$;

-- Unlock: returns the full project only if the passcode matches
create or replace function unlock_project(p_slug text, p_code text)
returns setof projects
language sql security definer set search_path = public as $$
  select * from projects
  where slug = p_slug and (passcode is null or passcode = p_code);
$$;

grant execute on function public_projects, unlock_project to anon, authenticated;
```

Now a wrong passcode returns zero rows and the correct one is never sent to the browser.

**Checkpoint:** in the SQL editor, `select * from public_projects();` returns rows with `locked`, and no passcode column exists in the output.

---

## Step 5 — Storage buckets

Storage → New bucket:

| Bucket | Public? | Holds |
|---|---|---|
| `public-assets` | Public | cover images, certificate scans, resume PDF |
| `private-files` | Private | project attachments behind a passcode |

For `private-files`, generate short-lived links on the server:

```ts
const { data } = await supabase.storage
  .from("private-files")
  .createSignedUrl(file.path, 60 * 10); // 10 minutes
```

Only issue the signed URL **after** `unlock_project` returned a row.

---

## Step 6 — Wire the client

`src/lib/supabase/client.ts`:

```ts
import { createBrowserClient } from "@supabase/ssr";
export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

Replace the hardcoded `PROJECTS` array:

```tsx
const [projects, setProjects] = useState([]);
useEffect(() => {
  supabase.rpc("public_projects").then(({ data }) => setProjects(data ?? []));
}, []);
```

And the keypad's submit handler:

```tsx
const tryUnlock = async (slug: string, code: string) => {
  const { data } = await supabase.rpc("unlock_project", { p_slug: slug, p_code: code });
  if (data?.length) setOpenProject(data[0]);   // full body + files
  else setError(true);
};
```

**Checkpoint:** add one project row by hand in the Supabase table editor. It appears on the site. Set a passcode; the lock icon appears and only the right digits open it.

---

## Step 7 — Admin login

Supabase → Authentication → Users → **Add user** (your email + password). Then disable public sign-ups: Authentication → Providers → Email → turn off "Enable sign ups". You are now the only account that can ever exist.

`src/app/admin/login/page.tsx` calls `supabase.auth.signInWithPassword({ email, password })`.

Protect `/admin` with `src/middleware.ts`:

```ts
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: {
        getAll: () => req.cookies.getAll(),
        setAll: (c) => c.forEach(({ name, value, options }) => res.cookies.set(name, value, options)),
    }}
  );
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.redirect(new URL("/admin/login", req.url));
  return res;
}

export const config = { matcher: ["/admin/:path*"] };
```

Turn on 2FA later: Authentication → MFA → enable TOTP.

---

## Step 8 — Admin dashboard

Build `/admin` as a table of projects with: **Add**, **Edit**, **Delete**, **Archive**, **Reorder** (drag → write `sort_order`), and an upload box.

Upload pattern:

```ts
const path = `${projectId}/${crypto.randomUUID()}-${file.name}`;
await supabase.storage.from("private-files").upload(path, file);
await supabase.from("project_files").insert({
  project_id: projectId, name: file.name.replace(/\.[^.]+$/, ""),
  path, ext: file.name.split(".").pop()!.toLowerCase(),
});
```

The front end already picks the icon from `ext` — no labels needed.

Same dashboard handles SOP / resume / LOR rows in `documents`, plus certificates and certifications.

**Checkpoint:** you can add a project, upload a PDF and an MP4, reorder, and delete — never touching code again.

---

## Step 9 — Deploy

```bash
git push
```

Vercel → Import Git Repository → add the three env vars → Deploy. Then Vercel → Domains → add `akshataworks.com` and follow the DNS records. HTTPS is automatic.

---

## Step 10 — Polish, in order of payoff

1. **SEO** — `sitemap.ts`, `robots.ts`, per-project `generateMetadata()`, an `/og.png`.
2. **Images** — swap `<img>` for `next/image` on covers and certificates.
3. **Lighthouse** — run it in Chrome DevTools. Aim ≥ 95 on all four bars. Fix whatever it names.
4. **PWA** — add `next-pwa`, a `manifest.json`, and icons.
5. **Analytics** — Vercel Analytics, one line.
6. **Chatbot** — an `/api/chat` route that sends your SOP + project bodies as context to a model. Do this last; it's the easiest thing to get wrong and the least likely to win you a reader.

---

## A note on the passcodes

Numbers-only passcodes are guessable — a 4-digit code has 10,000 combinations, which a script tries in seconds. If a project is under NDA, the honest answer is not to publish it. If it's merely private, add rate limiting on `unlock_project` (Supabase Edge Function + a `attempts` table keyed by IP), or use 6 digits.

---

## Realistic schedule

| Days | Work |
|---|---|
| 1 | Steps 0–2 — site running locally, design in place |
| 2–3 | Steps 3–6 — database, RLS, real project data |
| 4–5 | Steps 7–8 — admin login and dashboard |
| 6 | Step 9 — live on your domain |
| 7+ | Step 10 — polish, one item at a time |

Do them in this order. The temptation is to build the chatbot on day one; resist it.
