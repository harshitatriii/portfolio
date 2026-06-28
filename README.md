# Harshit Atri — Portfolio

A fast, single-page developer portfolio with an interactive terminal hero.
Built with **React + Vite + TypeScript**, **Tailwind CSS**, and **Framer Motion**.
Deploys free to Vercel as a static site — no backend required.

```
harshit@portfolio:~$ npm install
harshit@portfolio:~$ npm run dev
```

---

## ✏️ Editing your content

**Everything about you lives in one file:** [`src/data/content.ts`](src/data/content.ts).
Name, role, links, jobs, projects, skills, education, achievements — change it there
and the whole site updates. You shouldn't need to touch the components for normal edits.

### Common changes

| Want to change…            | Edit…                                            |
| -------------------------- | ------------------------------------------------ |
| Name, title, tagline, bio  | `profile` in `content.ts`                        |
| Email, phone, GitHub, etc. | `contact` in `content.ts`                        |
| Jobs / experience          | `experience` array in `content.ts`               |
| Projects                   | `projects` array in `content.ts`                 |
| Skills                     | `skills` array in `content.ts`                   |
| The headline numbers       | `stats` array in `content.ts`                    |
| Your photo                 | replace `public/harshit-headshot.jpg`            |
| Your résumé                | replace `public/Harshit_Atri_Resume.pdf`         |

### Make the contact form actually send email

1. Create a free form at **[formspree.io](https://formspree.io)**.
2. Copy your form id (looks like `xmyzabcd`).
3. Paste it into `contact.formspreeId` in `content.ts`.

Until you do that, the form falls back to opening the visitor's email app — it still works.

---

## 🚀 Deploying to Vercel (free)

1. Push this folder to a GitHub repo.
2. Go to **[vercel.com](https://vercel.com)** → **Add New → Project** → import the repo.
3. Vercel auto-detects Vite. Defaults are correct:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. You'll get a live URL in ~30 seconds.

To use a custom domain (e.g. `harshitatri.dev`), add it under the project's **Domains** tab.

### Alternative: Netlify
Drag-and-drop the `dist/` folder (after `npm run build`) onto
[app.netlify.com/drop](https://app.netlify.com/drop), or connect the repo.

---

## 📜 Scripts

| Command           | Does                                  |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start the local dev server            |
| `npm run build`   | Type-check and build to `dist/`       |
| `npm run preview` | Preview the production build locally  |
| `npm run lint`    | Type-check only                       |

---

## 🗂 Structure

```
src/
├─ data/content.ts        ← all your info (edit this)
├─ App.tsx                ← page layout / section order
├─ components/
│  ├─ Navbar.tsx  Footer.tsx
│  ├─ terminal/           ← interactive terminal + commands
│  ├─ sections/           ← Hero, About, Experience, Projects, Skills, Contact
│  └─ ui/                 ← small reusable pieces
└─ hooks/                 ← typewriter, scroll-spy
```

Built with care. No template, no copy-paste.
