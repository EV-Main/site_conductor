const DEFAULT_LOCALE_PREFIX = "/en";

/**
 * The path a reader sees. An unprefixed English URL is rewritten onto `/en/…`,
 * and usePathname can report the rewritten path.
 */
export function publicPath(path: string): string {
  if (path === DEFAULT_LOCALE_PREFIX) return "/";
  return path.startsWith(`${DEFAULT_LOCALE_PREFIX}/`)
    ? path.slice(DEFAULT_LOCALE_PREFIX.length)
    : path;
}
