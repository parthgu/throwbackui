# Releasing

Nothing reaches npm without the owner's approval. A release always lands in npm's staging area first, and only an owner of the `@throwbackui` organization can approve it, with two-factor authentication.

## Every change

A pull request that changes the package adds a changeset, which says what changed in words for the people who use it:

```bash
pnpm changeset
```

While the version is below 1.0, a `minor` can break things and a `patch` can't.

## A release

Before you start, run the [agent evals](../evals/README.md) with `pnpm build && pnpm evals`, and fix the skill or the docs where agents go wrong.

1. Run `pnpm changeset version` on a branch. It sets the new version, writes `packages/react/CHANGELOG.md` and deletes the used changesets. Open a pull request with that and merge it.
2. Tag the merged commit and push the tag:

   ```bash
   git tag v0.2.0 && git push origin v0.2.0
   ```

3. The Release workflow runs every check, sends the package to npm's staging area, writes a draft release on GitHub and moves the `production` branch, which puts the docs online.
4. Approve the version under **Staged Packages** on npmjs.com, then publish the draft release on GitHub.

## The first release

npm only accepts packages from a workflow once the package has a trusted publisher, and that setting is on the package's own page. So version 0.1.0 is published from a computer, by the owner. First set the version with step 1 above, because until then it is 0.0.0. Then:

```bash
npm login
git checkout main && git pull
pnpm install && pnpm build
pnpm --filter @throwbackui/react pack --out /tmp/throwbackui.tgz
npm publish /tmp/throwbackui.tgz --access public
```

Then tag it as in step 2 above. The workflow sees that this version is on npm already and does the rest.

After that, once:

1. On npmjs.com, open the settings of `@throwbackui/react` and add a trusted publisher: GitHub Actions, `parthgu/throwbackui`, workflow `release.yml`. Leave direct publishing off, so the workflow can only stage. The setting expires if nothing is published with it in two days, so add it on the day of the second release.
2. On Vercel, change the production branch of the `throwbackui` project from `main` to `production`, so the docs always describe the version on npm.
3. [Submit the registry](https://ui.shadcn.com/docs/registry/registry-index) to the shadcn directory.
