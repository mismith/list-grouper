# Maintaining List Grouper

- Preserve the existing UI, Google sign-in, and editing behavior during backend migration.
- Firebase project: `firebase-mismith`; Auth tenant: `list-grouper-5qyxc`; database root: `/list-grouper/data`.
- Only users authenticated in this tenant may access this app's database namespace. Keep other apps isolated.
- Use Node from `.nvmrc` and Yarn 1.22.22. Install with `npx -y yarn@1.22.22 install --frozen-lockfile --ignore-scripts`.
- Build with `NODE_OPTIONS=--openssl-legacy-provider npm run build`. Webpack 2 needs the legacy OpenSSL provider on current Node versions.
- Deploy this app's Hosting only: `npx -y firebase-tools@latest deploy --project firebase-mismith --config firebase.consolidated.json --only hosting`.
- The original Firebase config is retained for reference. The original Hosting site now serves the consolidated backend; its old database is frozen against writes. Keep the source project while its original hostname is needed.
- Owner login, existing data, and a reversible edit were verified before cutover. Keep these checks when changing backend wiring.
- Keep user exports, OAuth client secrets, server credentials, and data backups out of Git. Firebase web configuration is public client configuration.
- `firebase.cutover.json` updates only the original compatibility Hosting site; use it with its explicit source project ID, never for backend deployments.
