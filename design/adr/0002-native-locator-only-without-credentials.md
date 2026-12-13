# 0002: Native Locator Only Without Credentials

- **Status:** Accepted
- **Date:** 2026-12-13

## Context

`IOProvider.getNativeLocator` hands a native tool a locator it opens itself. For HTTP the locator is the entry's URL. A location can also carry a bearer token, basic auth or extra headers, which the provider sends with every request. A bare URL doesn't carry them, and putting them into the URL (userinfo) would expose a password in the child's argv. HTTP has no provider root either: every key is a full URL, so "a path escaping the root" has no direct meaning.

## Decision

- `getNativeLocator` returns the URL when the config has no `bearerToken`, `username`, `password` or `headers` (an empty `headers` array counts as none), for reads and writes alike. Otherwise it returns `undefined`, so callers serve the entry through `io-gateway-http`, which sends them.
- A key that isn't an absolute `http:` or `https:` URL is rejected with `PermanentIOError`, so the provider never hands a tool a `file:` URL, a relative path or an option-like string.
- `expiresInSec` is ignored, and the location's write `method` isn't part of the locator: the tool writes with its own method.

## Consequences

- Authenticated HTTP locations always go through the gateway, even when the tool could send a header itself (for example ffmpeg's `-headers`).
- Unauthenticated locations skip the gateway entirely.
- A server that accepts only `POST` writes needs the tool runner to pick the matching method, or the gateway.
