import { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  BarChart3,
  Eye,
  Loader2,
  RefreshCw,
  Users,
} from 'lucide-react';
import {
  fetchAnalyticsSummary,
  subscribeAdminLiveVisitors,
  type AnalyticsSummary,
  type LiveVisitorState,
} from '../../services/analyticsService';

const PAGE_LABELS: Record<string, string> = {
  '/': 'Home Page',
  '/skills': 'All Skills',
  '/skills/mythology-reel-creation': 'Mythology Reel Skill',
  '/skills/blender-story-shorts': 'Blender Story Shorts Skill',
  '/skills/faceless-shorts': 'Stickman Animated Video Skill',
  '/about': 'About Page',
  '/contact': 'Contact Page',
  '/faq': 'FAQ Page',
};

export function AdminAnalyticsPanel() {
  const [live, setLive] = useState<LiveVisitorState>({ totalLive: 0, byPath: [] });
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSummary = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAnalyticsSummary();
      setSummary(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analytics table not set up yet');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSummary();
    const unsubscribe = subscribeAdminLiveVisitors((nextLive) => {
      setLive(nextLive);
    });
    return () => {
      unsubscribe();
    };
  }, [loadSummary]);

  return (
    <div className="space-y-4">
      {/* Live + Today + Total Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-emerald-500/30 bg-[#0B1020] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Live Right Now
            </p>
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-extrabold text-white">
              {live.totalLive}
            </span>
            <span className="text-xs text-slate-400">
              {live.totalLive === 1 ? 'person online' : 'people online'}
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0B1020] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Today&apos;s Visitors (IST)
            </p>
            <Users className="h-4 w-4 text-[#22D3EE]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-extrabold text-white">
              {loading && !summary ? '—' : summary?.todayUnique ?? 0}
            </span>
            <span className="text-xs text-slate-400">
              ({summary?.todayViews ?? 0} views)
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0B1020] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Total Unique Visitors
            </p>
            <Activity className="h-4 w-4 text-[#3B82F6]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-extrabold text-white">
              {loading && !summary ? '—' : summary?.uniqueVisitors ?? 0}
            </span>
            <span className="text-xs text-slate-400">all-time</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0B1020] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Total Page Views
            </p>
            <Eye className="h-4 w-4 text-[#8B5CF6]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-extrabold text-white">
              {loading && !summary ? '—' : summary?.totalViews ?? 0}
            </span>
            <span className="text-xs text-slate-400">all-time</span>
          </div>
        </div>
      </div>

      {/* Live Active Pages & Top Pages Table */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Live Breakdown */}
        <div className="rounded-2xl border border-slate-800 bg-[#0B1020] p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Active Pages Right Now</h3>
            <span className="text-xs text-emerald-400">Realtime</span>
          </div>
          {live.byPath.length === 0 ? (
            <p className="text-xs text-slate-400">
              No public visitors active at this exact second.
            </p>
          ) : (
            <ul className="space-y-2">
              {live.byPath.map((item) => (
                <li
                  key={item.path}
                  className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-[#07090D] px-3.5 py-2 text-xs"
                >
                  <span className="truncate font-medium text-slate-200">
                    {PAGE_LABELS[item.path] ?? item.path}
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-bold text-emerald-300">
                    {item.count} live
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Top Pages Summary */}
        <div className="rounded-2xl border border-slate-800 bg-[#0B1020] p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#22D3EE]" />
              <h3 className="text-sm font-bold text-white">Most Visited Pages</h3>
            </div>
            <button
              type="button"
              onClick={() => void loadSummary()}
              disabled={loading}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-[#07090D] px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:text-white"
            >
              {loading ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <RefreshCw className="h-3 w-3" />
              )}
              Refresh
            </button>
          </div>

          {error ? (
            <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2.5 text-xs text-amber-200">
              Analytics SQL not run yet in Supabase (`page_views`). Run the analytics SQL in
              Supabase SQL Editor to start counting visits.
            </p>
          ) : !summary || summary.topPages.length === 0 ? (
            <p className="text-xs text-slate-400">No page views recorded yet.</p>
          ) : (
            <div className="space-y-2">
              {summary.topPages.map((row) => (
                <div
                  key={row.path}
                  className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-[#07090D] px-3.5 py-2 text-xs"
                >
                  <span className="truncate font-medium text-slate-200" title={row.path}>
                    {PAGE_LABELS[row.path] ?? row.path}
                  </span>
                  <span className="shrink-0 text-slate-400">
                    <strong className="text-white">{row.visitors}</strong> visitors ·{' '}
                    <strong className="text-[#22D3EE]">{row.views}</strong> views
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
