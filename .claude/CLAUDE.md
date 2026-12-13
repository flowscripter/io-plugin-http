# io-plugin-http notes

- npm build (#29, part of pluggable-io-framework#20): `bun run build` runs `tsc -p tsconfig.build.json` into `dist/` (JS, `.d.ts`, maps). No `dist/bundle.js`. `exports` has `bun` -> `./index.ts`, `types`, `default` -> `./dist/index.js`; `files` ships `dist`, `src`, `index.ts`.
- `@flowscripter/pluggable-io-framework-api` is a `peerDependency` (also in `devDependencies`), and `src/HttpPlugin.ts` sets `sharedModules` from that peer range by importing `../package.json` (`resolveJsonModule`; `tsc` copies it to `dist/package.json`, which ships), see ADR 0001. Bump the range only in `peerDependencies`.
- A host must call `registerSharedModules` for the API package before loading the plugin, otherwise `loadPlugin` rejects it. The plugin tests do this at module level, then load `dist/index.js` through `LocalFolderPluginRepository` and the package through `NpmPluginRepository`.
- `tests/package.test.ts` builds and runs `bun pm pack --dry-run` to check the packed file list and that the API stays a bare import.
- `getNativeLocator` (#30, part of pluggable-io-framework#20, needs API >= 3.2.0 in devDependencies for the type; the peer range stays 3.1.x since the method is optional): returns the URL for reads and writes, `undefined` when the config has any credential or header (ADR 0002), `PermanentIOError` for a non-`http:`/`https:` key. No request is made.
