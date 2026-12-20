import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Session } from '@supabase/supabase-js';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Film,
  HardDrive,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AdminAnalyticsPanel } from '../components/admin/AdminAnalyticsPanel';
import { AdminMediaManager } from '../components/admin/AdminMediaManager';
import { AdminSkillEditor } from '../components/admin/AdminSkillEditor';
import { useSkills } from '../context/SkillsContext';
import { PRODUCTS, type Product } from '../data/products';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { checkIsAdmin, seedDefaultSkillsInSupabase } from '../services/skillsService';
import { usePageMeta } from '../utils/seo';

type AdminTab = 'skills' | 'storage';

export function AdminPage() {
  usePageMeta({
    title: 'Admin Panel | Priyank Creates',
    description: 'Manage skills, launch pricing, and Supabase Storage videos for Priyank Creates.',
  });

  const { skills, source, loading: skillsLoading, refreshSkills } = useSkills();

  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [checkingAdmin, setCheckingAdmin] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('skills');
  const [editingSkill, setEditingSkill] = useState<{ skill: Product; sortOrder: number } | null>(
    null
  );
  const [seeding, setSeeding] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const verifyAdminStatus = useCallback(async (currentSession: Session | null) => {
    if (!currentSession) {
      setIsAdmin(false);
      return;
    }
    setCheckingAdmin(true);
    try {
      const allowed = await checkIsAdmin();
      setIsAdmin(allowed);
    } finally {
      setCheckingAdmin(false);
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setAuthLoading(false);
      void verifyAdminStatus(data.session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      void verifyAdminStatus(nextSession);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [verifyAdminStatus]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setSigningIn(true);
    setLoginError(null);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setLoginError(error.message);
      }
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Sign-in failed');
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setEditingSkill(null);
    setIsAdmin(false);
  };

  const handleSeedDefaults = async () => {
    setSeeding(true);
    setActionError(null);
    setActionMessage(null);
    try {
      await seedDefaultSkillsInSupabase(PRODUCTS);
      await refreshSkills();
      setActionMessage('All 3 default skills seeded into Supabase database successfully.');
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to seed skills');
    } finally {
      setSeeding(false);
    }
  };

  const totalDemos = skills.reduce((sum, s) => sum + s.demoVideos.length, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            <Lock className="h-3.5 w-3.5" />
            Creator Dashboard
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-white">
            Priyank Creates Admin
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Manage skill pricing, launch offers, descriptions, and Supabase Storage videos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0B1020] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Site
          </Link>
          {session && (
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          )}
        </div>
      </div>

      {/* Case 1: Supabase Environment Variables Not Configured */}
      {!isSupabaseConfigured ? (
        <div className="glass-panel rounded-3xl p-6 sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-500/10 text-amber-300">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Connect Supabase to Activate Live Admin &amp; Storage
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
                The storefront is currently running in <strong>Local Fallback Mode</strong> with your
                3 digital skills. Once you add your Supabase project keys, this{' '}
                <code>/admin</code> page lets you log in, edit pricing/details live, and upload demo
                videos directly to Supabase Storage.
              </p>

              <ol className="mt-5 space-y-2.5 text-sm text-slate-300">
                <li>
                  1. Create a free Supabase project and run{' '}
                  <code className="rounded bg-slate-900 px-1.5 py-0.5 text-[#22D3EE]">
                    supabase/setup.sql
                  </code>{' '}
                  in Supabase SQL Editor.
                </li>
                <li>
                  2. Create your admin user in{' '}
                  <strong>Authentication → Users → Add user</strong> (disable public Signups for
                  security).
                </li>
                <li>
                  3. Add{' '}
                  <code className="rounded bg-slate-900 px-1.5 py-0.5 text-[#22D3EE]">
                    VITE_SUPABASE_URL
                  </code>{' '}
                  and{' '}
                  <code className="rounded bg-slate-900 px-1.5 py-0.5 text-[#22D3EE]">
                    VITE_SUPABASE_PUBLISHABLE_KEY
                  </code>{' '}
                  to <code>.env.local</code> (for local testing) and in{' '}
                  <strong>Cloudflare Pages → Settings → Variables and Secrets</strong>.
                </li>
              </ol>
            </div>
          </div>
        </div>
      ) : authLoading ? (
        <div className="flex items-center justify-center py-24 text-slate-400">
          <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#22D3EE]" />
          Checking admin session...
        </div>
      ) : !session ? (
        /* Case 2: Admin Sign-In Form */
        <div className="mx-auto max-w-md">
          <form
            onSubmit={handleLogin}
            className="glass-panel rounded-3xl p-6 shadow-2xl shadow-blue-950/40 sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/30 bg-[#3B82F6]/15 text-[#22D3EE]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-white">Admin Sign In</h2>
                <p className="text-xs text-slate-400">Authorized creator access only</p>
              </div>
            </div>

            {loginError && (
              <div className="mb-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
                {loginError}
              </div>
            )}

            <div className="space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Admin Email
                </span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="priyankchandel2014@gmail.com"
                  className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Password
                </span>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your Supabase password"
                    className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 pr-10 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </label>
            </div>

            <button
              type="submit"
              disabled={signingIn}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 disabled:opacity-60"
            >
              {signingIn && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{signingIn ? 'Signing In...' : 'Sign In to Admin'}</span>
            </button>
          </form>
        </div>
      ) : checkingAdmin ? (
        <div className="flex items-center justify-center py-24 text-slate-400">
          <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#22D3EE]" />
          Verifying admin permissions...
        </div>
      ) : !isAdmin ? (
        /* Case 3: Signed In, Not in public.admin_emails or Unconfirmed Email */
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-white">
            Admin Permission Required
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8]">
            You are signed in as <strong className="text-white">{session.user.email}</strong>, but
            this email is not authorized in <code>public.admin_emails</code> (or is not confirmed
            yet).
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-800 bg-[#07090D] p-4 text-xs text-[#22D3EE]">
            {`insert into public.admin_emails (email)\nvalues ('${session.user.email ?? 'your-email@example.com'}')\non conflict (email) do nothing;`}
          </pre>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void verifyAdminStatus(session)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-white"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Re-check Permission
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-300"
            >
              Sign Out
            </button>
          </div>
        </div>
      ) : (
        /* Case 4: Verified Admin Dashboard */
        <div className="space-y-6">
          {/* Live Visitors & Traffic Analytics */}
          <AdminAnalyticsPanel />

          {/* Status Strip */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-[#0B1020] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Database Source
              </p>
              <div className="mt-2 flex items-center gap-2">
                <Database
                  className={`h-4 w-4 ${source === 'supabase' ? 'text-emerald-400' : 'text-amber-400'}`}
                />
                <span className="text-sm font-bold text-white">
                  {source === 'supabase' ? 'Supabase Live DB' : 'Local Fallback (Empty DB)'}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0B1020] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Active Skills
              </p>
              <div className="mt-2 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#22D3EE]" />
                <span className="text-sm font-bold text-white">{skills.length} Digital Skills</span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0B1020] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Demo Videos
              </p>
              <div className="mt-2 flex items-center gap-2">
                <Film className="h-4 w-4 text-[#8B5CF6]" />
                <span className="text-sm font-bold text-white">{totalDemos} Demo Reels</span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0B1020] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Signed In Admin
              </p>
              <div className="mt-2 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span className="truncate text-sm font-semibold text-white">
                  {session.user.email}
                </span>
              </div>
            </div>
          </div>

          {source === 'local' && !skillsLoading && (
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-bold text-amber-100">
                  Your Supabase `skills` table has no rows yet
                </p>
                <p className="mt-1 text-xs text-amber-200/80">
                  Click the button to import the default 3 skills into Supabase so you can edit
                  them live.
                </p>
              </div>
              <button
                type="button"
                disabled={seeding}
                onClick={() => void handleSeedDefaults()}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-300 disabled:opacity-60"
              >
                {seeding && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>{seeding ? 'Seeding...' : 'Seed Default 3 Skills'}</span>
              </button>
            </div>
          )}

          {actionMessage && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
              {actionMessage}
            </div>
          )}
          {actionError && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              {actionError}
            </div>
          )}

          {/* Dashboard Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl border border-slate-800 bg-[#0B1020] p-1">
              <button
                type="button"
                onClick={() => setActiveTab('skills')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  activeTab === 'skills'
                    ? 'bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Skills &amp; Pricing ({skills.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingSkill(null);
                  setActiveTab('storage');
                }}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  activeTab === 'storage'
                    ? 'bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <HardDrive className="h-3.5 w-3.5" />
                Storage Media
              </button>
            </div>

            <button
              type="button"
              onClick={() => void refreshSkills()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0B1020] px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${skillsLoading ? 'animate-spin' : ''}`} />
              Sync DB
            </button>
          </div>

          {/* Active Tab Content */}
          {activeTab === 'storage' ? (
            <AdminMediaManager />
          ) : editingSkill ? (
            <AdminSkillEditor
              skill={editingSkill.skill}
              sortOrder={editingSkill.sortOrder}
              onCancel={() => setEditingSkill(null)}
              onSaved={(updated) => {
                setActionMessage(`Saved "${updated.cardTitle}" cleanly.`);
                void refreshSkills();
              }}
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill, index) => (
                <div
                  key={skill.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1020] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${skill.accentColor.badgeClass}`}
                      >
                        {skill.category}
                      </span>
                      <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                        {skill.discountLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-white">
                      {skill.cardTitle}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#94A3B8]">
                      {skill.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-300">
                      <span className="font-bold text-white">₹{skill.price}</span>
                      <span className="text-slate-500 line-through">₹{skill.originalPrice}</span>
                      <span>•</span>
                      <span>{skill.demoVideos.length} Demo Videos</span>
                      <span>•</span>
                      <span className="capitalize">{skill.availability.replace('_', ' ')}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-2.5 border-t border-slate-800 pt-4">
                    <button
                      type="button"
                      onClick={() => setEditingSkill({ skill, sortOrder: index + 1 })}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit Skill &amp; Videos
                    </button>
                    <Link
                      to={`/skills/${skill.slug}`}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-[#07090D] px-3 py-2.5 text-xs font-medium text-slate-300 hover:text-white"
                      aria-label={`View ${skill.cardTitle}`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
