# Development

Install dependencies:

`bun install`

Test:

`bun test`

Build the npm package (`tsc -p tsconfig.build.json`, which writes the JS and
`.d.ts` files to `dist/`):

`bun run build`

Format:

`bunx oxfmt`

Lint:

`bunx oxlint index.ts src/ tests/`

Generate HTML API documentation:

`bunx typedoc index.ts`

The tests run against a local `Bun.serve` server, so they make no external
network calls. The plugin loading tests build `dist/` first and register the
API package with [`registerSharedModules`](https://flowscripter.github.io/dynamic-plugin-framework/functions/registerSharedModules.html), as a host does.
