# Navya Rawal — Portfolio

My portfolio, as a chip. It opens into two layers: projects and experiences.

🔗 **Live:** [navyarawal.com](https://navyarawal.com)

## Changing what it says

Everything is in [`data/chip.ts`](data/chip.ts): projects, jobs, contact details and links. Swap a project by editing its block there.
The résumé is `public/resume/navya-rawal-resume.pdf`; replace the file and keep the name.

## How it's built

- **[Next.js 16](https://nextjs.org)** and **React 19**, deployed on **[Vercel](https://vercel.com)** with Vercel Web Analytics
- `components/chip/Chip.tsx` is the page and the plain-text datasheet
- `components/chip/engine.js` draws the chip (a WebGL shader with SVG on top) and runs its motion

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # lint
```

## Project structure

```
app/         Next.js App Router pages and layouts
components/   Reusable UI components
data/         Project / experience content
lib/          Helpers and utilities
public/       Images, résumé, documents
```
