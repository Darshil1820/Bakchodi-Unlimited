# Project notes

- This is a React + TypeScript frontend built with Vite.
- Keep registered nicknames and identity-to-profile mapping in `src/data/users.ts`.
- Keep each person's visual identity in `src/data/experience.ts`; do not add social profile links or infer personal attributes.
- Keep Page 2 museum copy and image paths in `src/data/museum.ts`, and Page 3 content in `src/data/surprises.ts`.
- Do not add names, content, or identity to URL parameters. The current access check is client-side only; do not describe it as secure authentication.
- Keep the entry view free of the registered-name list and personalized content.
- Preserve responsive layouts, keyboard accessibility, and reduced-motion support.
