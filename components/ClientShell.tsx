'use client';

import { useEffect, useState, type ComponentType } from 'react';

/**
 * Defers every non-critical client island out of the initial bundle.
 *
 * - Consent banner: code-split, mounted immediately after hydration
 *   (default-denied until the visitor chooses; nothing optional loads
 *   before that choice, exactly as before).
 * - Experience / TrackingNavigation / Observability: code-split and
 *   mounted on idle (or first interaction, whichever comes first).
 *   Server-rendered content, links and WhatsApp origin work without
 *   them; they only add motion, delegated event tracking and optional
 *   telemetry. A CTA clicked before idle still navigates with its
 *   `src` origin — only the optional analytics event is skipped, and
 *   pre-consent events are dropped by design anyway.
 */
type Islands = {
  ConsentBanner: ComponentType;
  Experience?: ComponentType;
  TrackingNavigation?: ComponentType;
  Observability?: ComponentType;
};

export default function ClientShell() {
  const [islands, setIslands] = useState<Islands | null>(null);

  useEffect(() => {
    let mounted = true;
    void import('@/lib/consent').then((mod) => {
      if (mounted)
        setIslands((prev) => ({ ...prev, ConsentBanner: mod.default }));
    });

    let deferredStarted = false;
    const loadDeferred = () => {
      if (deferredStarted) return;
      deferredStarted = true;
      cleanup();
      void Promise.all([
        import('@/components/Experience'),
        import('@/components/TrackingNavigation'),
        import('@/components/Observability'),
      ]).then(([experience, tracking, observability]) => {
        if (mounted)
          setIslands((prev) =>
            prev
              ? {
                  ...prev,
                  Experience: experience.default,
                  TrackingNavigation: tracking.default,
                  Observability: observability.default,
                }
              : prev,
          );
      });
    };
    const idle: ReturnType<typeof setTimeout> | number =
      'requestIdleCallback' in window
        ? window.requestIdleCallback(loadDeferred, { timeout: 2000 })
        : globalThis.setTimeout(loadDeferred, 900);
    const events = ['pointerdown', 'keydown', 'scroll'] as const;
    events.forEach((name) =>
      window.addEventListener(name, loadDeferred, {
        once: true,
        passive: true,
      }),
    );
    function cleanup() {
      if ('cancelIdleCallback' in window) window.cancelIdleCallback(idle as number);
      else globalThis.clearTimeout(idle);
      events.forEach((name) =>
        window.removeEventListener(name, loadDeferred),
      );
    }
    return () => {
      mounted = false;
      cleanup();
    };
  }, []);

  if (!islands) return null;
  const { ConsentBanner, Experience, TrackingNavigation, Observability } =
    islands;
  return (
    <>
      <ConsentBanner />
      {Experience ? <Experience /> : null}
      {TrackingNavigation ? <TrackingNavigation /> : null}
      {Observability ? <Observability /> : null}
    </>
  );
}
