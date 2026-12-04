# Maintaining List Grouper

- Preserve the existing UI, Google sign-in, and editing behavior during backend migration.
- Firebase project: `firebase-mismith`; Auth tenant: `list-grouper-5qyxc`; database root: `/list-grouper/data`.
- Only users authenticated in this tenant may access this app's database namespace. Keep other apps isolated.
- Use Node from `.nvmrc` and Yarn 1.22.22. Install with `npx -y yarn@1.22.22 install --frozen-lockfile --ignore-scripts`.
- Build with `NODE_OPTIONS=--openssl-legacy-provider npm run build`. Webpack 2 needs the legacy OpenSSL provider on current Node versions.
- Deploy this app's Hosting only: `npx -y firebase-tools@latest deploy --project firebase-mismith --config firebase.consolidated.json --only hosting`.
- The original Firebase config is retained for reference. Do not deploy to or delete the source project during preview validation.
- Verify signed-out rendering, Google login, existing data, and a reversible edit before switching the original site.
- Keep user exports, OAuth client secrets, server credentials, and data backups out of Git. Firebase web configuration is public client configuration.
