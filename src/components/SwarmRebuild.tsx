'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { startSwarmRebuild, restartSwarmRebuild, swarmRebuildRunning } from '@/lib/swarm-rebuild';

// The site's custom cursor dots sit at the top-left corner until the first
// mousemove; hide them while the swarm captures so they don't end up in the
// blueprint as stray artifacts.
function hideSiteCursor(hide: boolean) {
  if (typeof document === 'undefined') return;
  const els = document.querySelectorAll<HTMLElement>('#cursor, #cursor-ring');
  for (let i = 0; i < els.length; i++) {
    els[i].style.visibility = hide ? 'hidden' : '';
  }
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export default function SwarmRebuild() {
  const [running, setRunning] = useState(false);
  const pathname = usePathname();
  const launchedFor = useRef<string | null>(null);

  // Track the run so the replay button hides while the swarm is on screen and
  // the cursor is restored when the effect tears itself down.
  useEffect(() => {
    const onStart = () => setRunning(true);
    const onEnd = () => {
      setRunning(false);
      hideSiteCursor(false);
    };
    window.addEventListener('swarm-rebuild:start', onStart);
    window.addEventListener('swarm-rebuild:end', onEnd);
    return () => {
      window.removeEventListener('swarm-rebuild:start', onStart);
      window.removeEventListener('swarm-rebuild:end', onEnd);
    };
  }, []);

  // Autoplay on every page: once when this layout first mounts, and again on
  // each route change. If a run is still on screen when the visitor navigates,
  // it is torn down and a fresh rebuild starts for the new page.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (launchedFor.current === pathname) return;
    launchedFor.current = pathname;

    const timer = setTimeout(() => {
      hideSiteCursor(true);
      if (swarmRebuildRunning()) restartSwarmRebuild();
      else startSwarmRebuild();
    }, 900);

    return () => clearTimeout(timer);
  }, [pathname]);

  const replay = useCallback(() => {
    if (running) return;
    hideSiteCursor(true);
    if (swarmRebuildRunning()) restartSwarmRebuild();
    else startSwarmRebuild();
  }, [running]);

  if (running) return null;

  return (
    <button
      type="button"
      className="swarm-replay"
      onClick={replay}
      title="Rebuild this page with the swarm"
      aria-label="Rebuild this page with the swarm"
    >
      <span className="swarm-replay-icon" aria-hidden="true">⟳</span>
      SWARM REBUILD
    </button>
  );
}