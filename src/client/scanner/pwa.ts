import { useEffect, useState } from 'react';

/**
 * Installs the scanner's service worker (public/sw.js, scope /scan) in
 * production builds. It caches the static app shell only; /api/* and /p/*
 * always go to the network, so no verdict can ever come from a cache.
 * The worker precaches the scanner's chunks, its fonts and the QR decoder
 * itself (the build writes the list into it).
 */
export function registerScannerWorker(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  navigator.serviceWorker
    .register('/sw.js', { scope: '/scan' })
    .catch(() => undefined); // Without the worker the scanner still works online; it just cannot start offline.
}

/** True once a service worker controls this page: the scanner app itself opens without a connection. */
export function useOfflineShell(): boolean {
  const [ready, setReady] = useState(() => Boolean(navigator.serviceWorker?.controller));
  useEffect(() => {
    const container = navigator.serviceWorker;
    if (!container) return;
    const update = () => setReady(Boolean(container.controller));
    container.addEventListener('controllerchange', update);
    return () => container.removeEventListener('controllerchange', update);
  }, []);
  return ready;
}
