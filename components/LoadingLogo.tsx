/**
 * Logo shown on the loading screen. A static, background-removed logo (a small
 * copy of /public/images/logo/bg-removed-logo.png) — kept local so the loading
 * screen renders instantly without an extra API round-trip. Every page fetches
 * it ahead of need, so it must stay small and behind everything on the page.
 */
export function LoadingLogo() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/logo/logo-mark-160.webp"
      alt="Green Compass Treks"
      width={80}
      height={80}
      fetchPriority="low"
      className="h-20 w-auto object-contain animate-revolve"
    />
  );
}
