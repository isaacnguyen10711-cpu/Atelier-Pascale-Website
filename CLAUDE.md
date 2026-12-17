# Git workflow

Make changes locally only. Don't commit or push; Isaac reviews and commits changes himself. Work on `master`, and don't create feature branches or pull requests unless asked.

# Code style

Write simple, easy to understand code that a student can read and explain in an interview. Avoid clever tricks, heavy TypeScript casts and one-liners that hide what's happening.

# Responsive sizing

Design every page for 3 screen sizes only: default (mobile), `md:` and `xl:`. Don't use `sm:`, `lg:` or `2xl:` in Tailwind classes.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
