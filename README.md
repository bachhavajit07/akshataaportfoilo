# AKSHATAWORKS.com

Personal portfolio of Akshata — design strategist working across research, design systems and applied AI.

Built as a single-page application with a sticky sidebar, per-project passcode gating, and a no-code admin dashboard for managing content.

**Live:** [akshataworks.com](https://akshataworks.com)

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + scoped CSS variables |
| Motion | Framer Motion |
| Icons | lucide-react |
| Database | Supabase (Postgres) |
| Storage | Supabase Storage |
| Auth | Supabase Auth — email/password, TOTP 2FA |
| Hosting | Vercel |

---

## Design

| Token | Value |
|---|---|
| Background | `#FFF6D5` |
| Text | `#102542` |
| Accent | `#EFBF04` |
| Cards | `#FFFFFF` |

Headings are set in **Playfair Display**, body copy in **Poppins**, and interface elements in **Inter**. Dark mode inverts the palette to a deep navy ground while keeping the golden accent.

---

## Sections

**Public** — About, Statement of Purpose, Letter of Recommendation (LOR), Certificates, Certifications, Resume, Contact.

**Gated** — Projects. Each project carries an optional numeric passcode. Visitors enter it on a keypad; the admin bypasses it entirely.

---

## Running it locally

You'll need Node 18.18 or newer.

```bash
git clone https://github.com/<your-username>/akshataworks.git
cd akshataworks
npm install
cp .env.example .env.local     # then fill in your Supabase keys
npm run dev
```

Open `http://localhost:3000`.

### Environment variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

The first two are safe in the browser. The third is not — it bypasses every row-level security policy, so it stays server-side and never enters a commit.

---

## How project privacy works

Passcodes never reach the browser. The `projects` table has no public read policy at all. Instead, two Postgres functions do the work:

- `public_projects()` returns metadata plus a `locked` boolean — no passcode, no case-study body.
- `unlock_project(slug, code)` returns the full row only when the code matches, and an empty set otherwise.

A wrong passcode is indistinguishable from a project that doesn't exist. Attachments live in a private storage bucket and are served through signed URLs that expire after ten minutes, issued only once a passcode has cleared.

Four-digit codes are guessable by a script. Anything genuinely confidential shouldn't be published; anything merely private should use six digits and rate-limited unlock attempts.

---

## Admin dashboard

Sign in at `/admin`. From there you can add, edit, reorder, archive and delete projects; replace uploaded files; and manage the SOP, LOR, resume, certificates and certifications. No code required.

Public sign-ups are disabled in Supabase, so exactly one account exists and no other can be created.

---

## Deploying

Push to `main`. Vercel builds and deploys automatically. Set the three environment variables in the Vercel project settings before the first deploy, or the build will fail at the Supabase client.

---

## Accessibility

Keyboard navigable throughout, with visible focus rings. `prefers-reduced-motion` disables every transition and animation. Colour contrast meets WCAG AA against both the warm and dark grounds. A print stylesheet strips the navigation so the SOP and resume print cleanly.

---

## Structure

```
src/
├── app/
│   ├── layout.tsx           # fonts, metadata
│   ├── page.tsx             # renders the portfolio
│   └── admin/               # dashboard, protected by middleware
├── components/
│   └── Portfolio.jsx        # the whole front end
├── lib/
│   └── supabase/            # browser + server clients
└── middleware.ts            # gates /admin
```

---

© Akshata. Code is open; writing, photography and case-study content are not.

