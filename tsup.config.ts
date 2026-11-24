import { readFileSync } from 'node:fs';
import { defineConfig } from 'tsup';

/**
 * Build config for @rainfall-devkit/sdk.
 *
 * Entries, formats, dts and shims match the previous CLI-arg build in
 * package.json ("tsup src/index.ts src/mcp.ts src/cli/index.ts
 * src/daemon/index.ts --format cjs,esm --dts --shims"). `define` injects
 * the package.json version at build time. Hand-typed version literals
 * are not accepted.
 *
 * `external` and `splitting` live here, not on the CLI line. tsup
 * externalizes dependencies and peerDependencies only, so the optional
 * native module termichart would otherwise be copied into dist as whatever
 * Mach-O the publisher happened to have installed. splitting must stay
 * false so that runtime require stays in dist/index.mjs instead of a
 * hashed chunk. One place owns each flag, so a later landing of the plain
 * "tsup" script cannot drop them.
 *
 * Call sites name the define identifier directly. tsup's CJS shim wraps an
 * imported const in a lazy binding, and a lazy binding does not survive as
 * the quoted literal the wire format requires. The dts banner carries the
 * same package.json version, because tsc does not see esbuild's define and
 * would otherwise emit a version-less declaration. Entries, format, dts and
 * shims match the previous CLI-arg build.
 */
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as {
  version: string;
};

if (typeof pkg.version !== 'string' || pkg.version.length === 0) {
  throw new Error('tsup.config.ts: package.json version is missing — refusing to build a version-less SDK');
}

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/mcp.ts',
    'src/cli/index.ts',
    'src/daemon/index.ts',
  ],
  format: ['cjs', 'esm'],
  dts: {
    banner: `/** @rainfall-devkit/sdk version ${pkg.version} — injected from package.json at build time. */`,
  },
  shims: true,
  external: ['termichart'],
  splitting: false,
  define: {
    __RAINFALL_SDK_VERSION__: JSON.stringify(pkg.version),
  },
});
