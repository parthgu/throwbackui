# Releasing

Nothing reaches npm without the owner's approval. A release always lands in npm's staging area first, and only an owner of the `@throwbackui` organization can approve it, with two-factor authentication.

## Every change

A pull request that changes the package adds a changeset, which says what changed in words for the people who use it:

```bash
pnpm changeset
```

While the version is below 1.0, a `minor` can break things and a `patch` can't. From 1.0, only a `major` can.

A change breaks things when it removes, renames or changes the meaning of something people can rely on. The [Releases page](https://throwbackui.com/docs/releases) lists what that is, and it is the only definition:

- **Covered:** import paths and registry items, exported names and types, props with their values and defaults, `data-slot` names, the data attributes and CSS variables that a docs page mentions, `--tb-*` tokens, and the `tb-*` classes on the Materials page.
- **Not covered:** the elements inside a component and their classes, the look and the values of the tokens, the English texts, `internal`, and anything no docs page mentions.

Something new is a `minor`, and so is a visible change of the look. A fix is a `patch`, also when a wrong behavior was in the way of someone's code. A changeset for a breaking change says how to update.

## A release

Before you start, run the [agent evals](../evals/README.md) with `pnpm build && pnpm evals`, and fix the skill or the docs where agents go wrong. If a component on the home page looks different now, run `pnpm build && pnpm readme:images` to update the pictures in the READMEs.

1. Run `pnpm changeset version` on a branch. It sets the new version, writes `packages/react/CHANGELOG.md` and deletes the used changesets. Open a pull request with that and merge it.
2. Tag the merged commit and push the tag:

   ```bash
   git tag v0.2.0 && git push origin v0.2.0
   ```

3. The Release workflow runs every check, sends the package to npm's staging area, writes a draft release on GitHub and moves the `production` branch, which puts the docs online.
4. Approve the version under **Staged Packages** on npmjs.com, then publish the draft release on GitHub.

## How it is set up

- **npm:** `@throwbackui/react` has a trusted publisher: GitHub Actions, `parthgu/throwbackui`, workflow `release.yml`. Leave direct publishing off, so the workflow can only stage a version.
- **Vercel:** the production branch of the `throwbackui` project is `production`, so the docs always describe a released version. Merging to `main` doesn't change the site. Pull requests and `main` get previews.
- **shadcn:** the registry is [submitted](https://ui.shadcn.com/docs/registry/registry-index) to the shadcn directory.
