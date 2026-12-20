'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * LATEST NEWS tabs nav — client island that makes the three quick tabs
 * fully inert (client decision: "فقط ظاهر مثل اصل — با کلیک هیچ اتفاقی
 * نمی‌افتد"). A plain href="#" anchor would still scroll the page to the
 * top by default, so clicks inside THIS nav container (and only here) are
 * preventDefault-ed.
 *
 * Isolation (brief §7): single delegated listener attached to this nav
 * element only — it never touches the document root, other sections, or
 * any site script; no globals are created (React module scope); the
 * listener is removed on unmount. The rest of the section stays a server
 * component with zero JS.
 */
export function LatestNewsTabs({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.('a');
      if (anchor) e.preventDefault();
    };
    root.addEventListener('click', onClick);
    return () => root.removeEventListener('click', onClick);
  }, []);

  return (
    <nav ref={ref} className="ln-tabs" aria-label="Latest News quick tabs">
      {children}
    </nav>
  );
}
