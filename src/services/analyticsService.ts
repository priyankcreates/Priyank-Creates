import { supabase } from '../lib/supabase';

export interface LiveVisitorState {
  totalLive: number;
  byPath: Array<{ path: string; count: number }>;
}

export interface AnalyticsSummary {
  totalViews: number;
  uniqueVisitors: number;
  todayViews: number;
  todayUnique: number;
  topPages: Array<{ path: string; views: number; visitors: number }>;
}

const VISITOR_STORAGE_KEY = 'pc_visitor_id';
const PRESENCE_CHANNEL = 'site-presence';

let fallbackVisitorId: string | null = null;

export function getOrCreateVisitorId(): string {
  try {
    const existing = window.localStorage.getItem(VISITOR_STORAGE_KEY);
    if (existing) return existing;
    const created =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(VISITOR_STORAGE_KEY, created);
    return created;
  } catch {
    if (!fallbackVisitorId) {
      fallbackVisitorId = `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    }
    return fallbackVisitorId;
  }
}

export async function recordPageView(path: string): Promise<void> {
  if (!supabase) return;
  try {
    const visitorId = getOrCreateVisitorId();
    const referrer =
      typeof document !== 'undefined' && document.referrer
        ? document.referrer.slice(0, 200)
        : null;

    await supabase.from('page_views').insert({
      visitor_id: visitorId,
      path: path.slice(0, 200),
      referrer,
    });
  } catch {
    // Analytics must never interrupt user browsing
  }
}

export function createPublicPresenceTracker() {
  if (!supabase) {
    return {
      trackPath: (_path: string) => {},
      cleanup: () => {},
    };
  }

  const client = supabase;
  const visitorId = getOrCreateVisitorId();
  const tabKey = `${visitorId}-${Math.random().toString(36).slice(2, 8)}`;
  const channel = client.channel(PRESENCE_CHANNEL, {
    config: { presence: { key: tabKey } },
  });

  let subscribed = false;
  let pendingPath: string | null = null;

  channel.subscribe((status) => {
    if (status === 'SUBSCRIBED') {
      subscribed = true;
      if (pendingPath) {
        void channel.track({
          path: pendingPath,
          online_at: new Date().toISOString(),
        });
      }
    }
  });

  return {
    trackPath: (path: string) => {
      pendingPath = path;
      if (subscribed) {
        void channel.track({
          path,
          online_at: new Date().toISOString(),
        });
      }
    },
    cleanup: () => {
      void client.removeChannel(channel);
    },
  };
}

export function subscribeAdminLiveVisitors(
  onUpdate: (state: LiveVisitorState) => void
): () => void {
  if (!supabase) {
    onUpdate({ totalLive: 0, byPath: [] });
    return () => {};
  }

  const client = supabase;
  const channel = client.channel(PRESENCE_CHANNEL);

  const emit = () => {
    const state = channel.presenceState<{ path?: string }>();
    const entries = Object.values(state).flat();
    const counts = new Map<string, number>();

    for (const item of entries) {
      const p = item.path || '/';
      counts.set(p, (counts.get(p) ?? 0) + 1);
    }

    const byPath = Array.from(counts.entries())
      .map(([path, count]) => ({ path, count }))
      .sort((a, b) => b.count - a.count);

    onUpdate({
      totalLive: Object.keys(state).length,
      byPath,
    });
  };

  channel
    .on('presence', { event: 'sync' }, emit)
    .on('presence', { event: 'join' }, emit)
    .on('presence', { event: 'leave' }, emit)
    .subscribe();

  return () => {
    void client.removeChannel(channel);
  };
}

export async function fetchAnalyticsSummary(): Promise<AnalyticsSummary> {
  if (!supabase) {
    return {
      totalViews: 0,
      uniqueVisitors: 0,
      todayViews: 0,
      todayUnique: 0,
      topPages: [],
    };
  }

  const { data, error } = await supabase.rpc('get_analytics_summary');
  if (error || !data) {
    throw new Error(error?.message || 'Failed to load analytics');
  }

  const raw = data as {
    total_views?: number;
    unique_visitors?: number;
    today_views?: number;
    today_unique?: number;
    top_pages?: Array<{ path: string; views: number; visitors: number }>;
  };

  return {
    totalViews: Number(raw.total_views ?? 0),
    uniqueVisitors: Number(raw.unique_visitors ?? 0),
    todayViews: Number(raw.today_views ?? 0),
    todayUnique: Number(raw.today_unique ?? 0),
    topPages: Array.isArray(raw.top_pages) ? raw.top_pages : [],
  };
}
