# Before You Commit

Run the checks available in this frontend project before pushing a pull request:

```bash
npm run lint
npm run build
```

The project does not currently define a test or format script. If you add one, document it in `package.json` and update this checklist.

## Smoke test

When a change affects the rendered application, start the development server and check the affected page in a browser:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and verify the page and relevant interactions at the expected screen sizes. For production-related changes, verify the production build with `npm run build` and `npm run start`.

## Code review and hygiene

- Review `git diff` and ensure only intended files are changed.
- Keep secrets and local environment files out of source control. Add a placeholder environment example and document new frontend configuration when introducing environment variables.
- The project uses the Next.js App Router under `app/`, strict TypeScript, and the `@/*` import alias. Preserve existing framework and TypeScript conventions.
- Keep page metadata in the root layout (`app/layout.tsx`); global styles and the Tailwind CSS import are in `app/globals.css`.

## Commit message

- Follow [COMMIT_CONVENTION.md](./COMMIT_CONVENTION.md) (Conventional Commits style).
- Use `<type>[scope]: description` in the imperative mood, lowercase, without a trailing period; keep the first line at or under 72 characters.
- Keep each commit focused on one logical change and reference related issues in the footer when appropriate (for example, `Closes #12`).

## References

- [README.md](./README.md) — setup, scripts, and frontend structure.
- [COMMIT_CONVENTION.md](./COMMIT_CONVENTION.md) — commit message format and examples.
