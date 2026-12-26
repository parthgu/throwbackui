# Throwback UI

An open source React component library. Small controls are glossy, large surfaces stay flat, nothing is see-through, and one glossy blue marks the main action. Read [docs/PRD.md](docs/PRD.md) before changing behavior, design or scope.

- `.local/` holds private notes and reference material. It is ignored by git. Never commit, quote or link its contents.
- Nothing from another company's site or operating system goes into this repo: no code, images, icons, fonts, copy or brand names. The credit in the README is the only exception.
- Colors, corners, shadows and materials come from the tokens. No hard-coded colors inside a component.
- Each component is written once and has to work from both installs, npm and shadcn.
- Where shadcn/ui has the same component, match its name, parts and props. Keep its MIT notice for any source adapted from it.
- Text needs a contrast of 4.5:1. Edges of inputs, checkboxes and switches need 3:1.
- Judge visual changes by looking at screenshots at phone and desktop width, not by reading CSS.
- Follow [docs/adding-a-component.md](docs/adding-a-component.md) when you add or change a component.
- Add a changeset (`pnpm changeset`) when you change the package. [docs/releasing.md](docs/releasing.md) explains releases.
- Check the current docs for Base UI, React DayPicker, shadcn, Tailwind CSS and Next.js before using their APIs.
- Work on a branch and open a pull request. Do not merge, publish to npm or deploy without the owner's approval.
