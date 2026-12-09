# clubs-website-nitm-fe

Frontend for the NITM clubs website, built with Next.js, React, TypeScript, and Tailwind CSS.

## Getting started

**Prerequisites:** Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The development server reloads when application files change.

To create and run a production build:

```bash
npm run build
npm run start
```

## npm scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the Next.js development server. |
| `npm run build` | Creates an optimized production build. |
| `npm run start` | Serves the production build; run `npm run build` first. |
| `npm run lint` | Runs ESLint. |

## Project structure

```text
app/
├── page.tsx       # Home page
├── layout.tsx     # Root layout, fonts, and page metadata
└── globals.css    # Global styles and Tailwind CSS setup
public/            # Static assets served from the site root
```

The project uses the Next.js App Router. Add routes as folders and `page.tsx` files under `app/`; shared UI can be organized into components as the application grows. Use the `@/*` TypeScript alias for imports from the project root.

Global styles and the Tailwind CSS import live in `app/globals.css`. Keep page-specific presentation in Tailwind utility classes or add reusable styles there when appropriate.

## Environment and integrations

The frontend does not currently require environment variables or configure an API connection. If adding either, document the required variables here, keep secrets out of source control, and provide safe placeholders in an example environment file.

## Before committing

See [BEFORE_COMMIT.md](./BEFORE_COMMIT.md) for the frontend lint, build, and review checklist. Follow [COMMIT_CONVENTION.md](./COMMIT_CONVENTION.md) for commit messages.

## Resources

- [Next.js documentation](https://nextjs.org/docs)
- [React documentation](https://react.dev/learn)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
