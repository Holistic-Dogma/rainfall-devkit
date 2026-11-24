/**
 * Package version — the single advertised version for the SDK.
 *
 * __RAINFALL_SDK_VERSION__ is not a hand-typed semver. tsup.config.ts reads
 * package.json at build time and passes the version to esbuild `define`,
 * which replaces this free identifier with a quoted string literal before
 * the bundle is emitted. Call sites use the identifier directly: tsup's CJS
 * shim wraps an imported const in a lazy binding, and a lazy binding does
 * not survive into the quoted literal the wire format requires. One define,
 * every surface.
 *
 * The global declare exists so `tsc --noEmit` type-checks an unbundled
 * import. A production build that forgets the define fails closed: the
 * identifier is not declared in the emitted JS, so the bundle throws on
 * load rather than advertising a stale version.
 */
declare global {
  const __RAINFALL_SDK_VERSION__: string;
}

export const SDK_VERSION: string = __RAINFALL_SDK_VERSION__;

/**
 * User-Agent sent by the daemon when it calls an upstream LLM.
 * Concatenation, not a template: esbuild's define replaces the identifier
 * and the two string literals fold into one quoted value
 * (`"Rainfall-DevKit/0.2.22"`). A template literal keeps the ${} wrapper.
 */
export const SDK_USER_AGENT = "Rainfall-DevKit/" + __RAINFALL_SDK_VERSION__;
