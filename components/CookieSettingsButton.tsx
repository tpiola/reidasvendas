'use client';

/**
 * Tiny island: only reopens the consent banner. Kept separate from
 * lib/consent so the server-rendered footer does not pull the banner
 * and tracking code into the initial bundle of every page.
 */
export default function CookieSettingsButton({
  className,
}: {
  className?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event('rdv:open-consent'))}
    >
      Preferências de cookies
    </button>
  );
}
