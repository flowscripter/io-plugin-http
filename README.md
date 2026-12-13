# io-plugin-http

[![version](https://raw.githubusercontent.com/flowscripter/io-plugin-http/badges/version.svg)](https://github.com/flowscripter/io-plugin-http/releases)
[![build](https://github.com/flowscripter/io-plugin-http/actions/workflows/release-bun-library.yml/badge.svg?branch=main)](https://github.com/flowscripter/io-plugin-http/actions/workflows/release-bun-library.yml?query=branch%3Amain+is%3Asuccess)
[![coverage](https://raw.githubusercontent.com/flowscripter/io-plugin-http/badges/coverage.svg)](https://github.com/flowscripter/io-plugin-http/blob/badges/coverage.md)
[![docs](https://raw.githubusercontent.com/flowscripter/io-plugin-http/badges/docs.svg)](https://flowscripter.github.io/io-plugin-http/index.html)
[![license](https://raw.githubusercontent.com/flowscripter/io-plugin-http/badges/license.svg)](https://github.com/flowscripter/io-plugin-http/blob/main/LICENSE)

> HTTP and HTTPS source/sink plugin for [pluggable-io-framework](https://github.com/flowscripter/pluggable-io-framework)

## Key Features

- One plugin registering two provider factories, for the `http` and
  `https` protocols, sharing one `fetch`-based implementation with the `js`
  payload kind.
- A location is a full URL plus optional request options: `method` for
  writes (`PUT` by default, or `POST`), basic auth (`username`/`password`),
  a `bearerToken`, and extra `headers`. Credentials are marked secret in the
  location schema.
- Every location is a single entry; HTTP has no containers or patterns.
- Reads are `GET` requests. Readable handles are [`RangeReadable`](https://flowscripter.github.io/pluggable-io-framework-api/interfaces/RangeReadable.html), using a
  `Range` header on a fresh request, so the framework can read in parts and
  `seekable` works.
- Writes stream the request body of one `PUT` or `POST`.
- `getProperties` uses `HEAD` (size, last modified, content type, etag) and
  `delete` uses `DELETE`.
- `getNativeLocator` returns the entry's URL, for reads and writes, so a
  native tool such as ffprobe can open it itself. It returns `undefined`
  when the location has credentials or extra headers, and rejects keys that
  aren't `http:` or `https:` URLs (see
  [Native Locators](./README/configuration.md#native-locators)).
- Failures are classified for the framework's retries: network errors,
  timeouts, throttling and server errors are transient; other client
  errors are permanent.

## Usage

Install the plugin where a
[pluggable-io-framework](https://github.com/flowscripter/pluggable-io-framework)
host discovers plugins, then address entries by URL (`registry` is a
discovered `ProviderRegistry`):

```typescript
const { source, dest, options } = await registry.createProvidersForTransfer(
  "https://example.com/data/report.csv",
  "file:///tmp/report.csv",
);
await copy(source.provider, source.target, dest.provider, dest.target, options);
```

## Packaging

The package ships `tsc` output (`dist/index.js` and `.d.ts` files), and Bun
loads `index.ts` through the `bun` export condition. There is no single-file
bundle. `@flowscripter/pluggable-io-framework-api` is a `peerDependency`, and the
plugin declares it in `sharedModules` with the same range (read at build time
from `package.json`), so the host must
supply it with [`registerSharedModules`](https://flowscripter.github.io/dynamic-plugin-framework/functions/registerSharedModules.html) (see dynamic-plugin-framework's
[Shared Modules](https://github.com/flowscripter/dynamic-plugin-framework/blob/main/README/implementation-details.md#shared-modules)).
Errors thrown by the plugin are then instances of the host's error classes.

## Further Details

- [Configuration](./README/configuration.md)
- [Development](./README/development.md)
- [API Documentation](https://flowscripter.github.io/io-plugin-http/index.html)

## Design Records

- [Architecture decision records](design/adr/) for decisions specific to this repo
- [Change specs and plans](design/changes/) from the agentic development workflow

## License

MIT © Flowscripter
