@AGENTS.md

## Deployment rule: every change goes live

The live site is deployed by Vercel (project `surfnyogacanggu`) from the GitHub `main` branch
(`origin` = github.com/ajaymuthupandy/surfnyogacanggu). Pushing to `main` triggers a production deploy.

After completing any change to the site, without asking first:

1. Run `npm run lint`, `npm run typecheck` and `npm run build`; fix failures before shipping.
2. Commit the change on the current working branch.
3. Merge it into `main` (fast-forward when possible) and `git push origin main` (also push the working branch).
4. Confirm the Vercel production deployment succeeds and report the live result.

Never push a change that fails the build. If a deploy fails, report the error and fix it rather than leaving the site broken.
