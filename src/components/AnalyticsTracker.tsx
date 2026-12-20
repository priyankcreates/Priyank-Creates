import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { isSupabaseConfigured } from '../lib/supabase';
import { createPublicPresenceTracker, recordPageView } from '../services/analyticsService';

export function AnalyticsTracker() {
  const location = useLocation();
  const trackerRef = useRef<ReturnType<typeof createPublicPresenceTracker> | null>(null);
  const lastTrackedRef = useRef<{ path: string; time: number } | null>(null);

  const isAdminRoute = location.pathname.startsWith('/admin');

  useEffect(() => {
    if (!isSupabaseConfigured || isAdminRoute) {
      trackerRef.current?.cleanup();
      trackerRef.current = null;
      return;
    }

    if (!trackerRef.current) {
      trackerRef.current = createPublicPresenceTracker();
    }

    trackerRef.current.trackPath(location.pathname);

    const now = Date.now();
    const last = lastTrackedRef.current;
    // Avoid duplicate insert from React StrictMode double-mount on same path
    if (!last || last.path !== location.pathname || now - last.time > 2500) {
      lastTrackedRef.current = { path: location.pathname, time: now };
      void recordPageView(location.pathname);
    }
  }, [location.pathname, isAdminRoute]);

  useEffect(() => {
    return () => {
      trackerRef.current?.cleanup();
      trackerRef.current = null;
    };
  }, []);

  return null;
}
