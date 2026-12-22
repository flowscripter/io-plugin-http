# Development

Install dependencies:

`bun install`

Test:

`bun test`

Build the npm package (`tsc -p tsconfig.build.json`, which writes the JS and
`.d.ts` files to `dist/`):

`bun run build`

Format:

`bun fmt`

Format check:

`bun fmt --check`

Lint (warnings fail the check):

`bun lint --max-warnings=0 index.ts src/ tests/`

Formatting and linting use Bun's built-in `bun fmt` and `bun lint` with their default style and rules. Lint warnings fail the check, as they do in CI.

Generate HTML API documentation:

`bunx typedoc index.ts`

The tests run against a local `Bun.serve` server, so they make no external
network calls. The plugin loading tests build `dist/` first and register the
API package with [`registerSharedModules`](https://flowscripter.github.io/dynamic-plugin-framework/functions/registerSharedModules.html), as a host does.
