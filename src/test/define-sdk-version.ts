/**
 * Test-only stand-in for the esbuild define in tsup.config.ts.
 *
 * src/version.ts names __RAINFALL_SDK_VERSION__ as a free identifier.
 * tsup replaces it at build time. bun test loads the TypeScript source,
 * where that identifier is not defined, so every test that imports the
 * SDK throws before an assertion runs. This preload assigns the same
 * package.json version the build would have injected. It is not a
 * fallback in the bundle: a production build that drops the define
 * still fails closed.
 */
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8')) as {
  version: string;
};

if (typeof pkg.version !== 'string' || pkg.version.length === 0) {
  throw new Error('define-sdk-version: package.json version is missing');
}

(globalThis as { __RAINFALL_SDK_VERSION__?: string }).__RAINFALL_SDK_VERSION__ = pkg.version;
