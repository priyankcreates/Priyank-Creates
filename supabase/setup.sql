-- ============================================================================
-- PRIYANK CREATES — SUPABASE SCHEMA, STORAGE & RLS SETUP
-- Run this once in Supabase Dashboard -> SQL Editor -> New Query
-- Safe to re-run (idempotent).
-- ============================================================================

-- 1. Private helper schema (not exposed to Data API)
create schema if not exists private;

-- 2. Admin allowlist table (managed by project owner via SQL Editor / Dashboard)
create table if not exists public.admin_emails (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.admin_emails enable row level security;

-- Lock down admin_emails completely from anon & regular users
revoke all on public.admin_emails from anon, authenticated;

-- Seed default creator admin email (add your login email here if different)
insert into public.admin_emails (email)
values ('priyankchandel2014@gmail.com')
on conflict (email) do nothing;

-- 3. Verified admin check function (uses auth.users + email_confirmed_at; never user_metadata)
create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from auth.users u
    join public.admin_emails a on lower(a.email) = lower(u.email)
    where u.id = (select auth.uid())
      and u.email_confirmed_at is not null
  );
$$;

revoke execute on function private.is_admin() from public, anon;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

-- Public boolean helper for the /admin UI check (SECURITY INVOKER)
create or replace function public.check_is_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select case
    when (select auth.uid()) is null then false
    else private.is_admin()
  end;
$$;

revoke execute on function public.check_is_admin() from public;
grant execute on function public.check_is_admin() to anon, authenticated;

-- 4. Updated-at trigger helper
create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 5. Skills catalog table
create table if not exists public.skills (
  id text primary key,
  sort_order integer not null default 0,
  slug text unique not null,
  name text not null,
  card_title text not null,
  price integer not null check (price >= 0),
  original_price integer not null check (original_price >= 0),
  discount_label text not null default '80% OFF',
  offer_badge text not null default 'Special Launch Offer',
  price_label text not null default '',
  category text not null,
  highlight text,
  short_description text not null,
  description text not null,
  how_it_works jsonb not null default '[]'::jsonb,
  features jsonb not null default '[]'::jsonb,
  benefits jsonb not null default '[]'::jsonb,
  what_you_get jsonb not null default '[]'::jsonb,
  video_formats jsonb,
  video_styles jsonb,
  compatibility jsonb not null default '[]'::jsonb,
  daily_target text not null default '',
  important_note text,
  demo_videos jsonb not null default '[]'::jsonb,
  demo_placeholder_note text,
  purchase_message text not null,
  cta_label text not null,
  secondary_cta_label text not null default 'Watch Demo',
  accent_theme text not null default 'gold' check (accent_theme in ('gold', 'purple', 'cyan')),
  availability text not null default 'available' check (availability in ('available', 'coming_soon', 'unavailable')),
  updated_at timestamptz not null default now()
);

create index if not exists idx_skills_sort_order on public.skills (sort_order);

drop trigger if exists trg_skills_updated_at on public.skills;
create trigger trg_skills_updated_at
  before update on public.skills
  for each row
  execute function private.set_updated_at();

alter table public.skills enable row level security;

-- Explicit Data API grants (required on Supabase)
grant usage on schema public to anon, authenticated;
grant select on public.skills to anon, authenticated;
grant insert, update, delete on public.skills to authenticated;

-- RLS policies on public.skills
drop policy if exists "Public can view skills" on public.skills;
create policy "Public can view skills"
  on public.skills
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin can insert skills" on public.skills;
create policy "Admin can insert skills"
  on public.skills
  for insert
  to authenticated
  with check ((select private.is_admin()));

drop policy if exists "Admin can update skills" on public.skills;
create policy "Admin can update skills"
  on public.skills
  for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists "Admin can delete skills" on public.skills;
create policy "Admin can delete skills"
  on public.skills
  for delete
  to authenticated
  using ((select private.is_admin()));

-- 6. Seed the 3 official skills (safe on conflict)
insert into public.skills (
  id, sort_order, slug, name, card_title,
  price, original_price, discount_label, offer_badge, price_label,
  category, highlight, short_description, description,
  how_it_works, features, benefits, what_you_get,
  video_formats, video_styles, compatibility, daily_target, important_note,
  demo_videos, purchase_message, cta_label, secondary_cta_label,
  accent_theme, availability
)
values
(
  'mythology-reel-creation',
  1,
  'mythology-reel-creation',
  'Mythology Reel Skill',
  'Mythology Reel Skill',
  99,
  499,
  '80% OFF',
  'Special Launch Offer',
  '₹99 Special Launch Price (Reg. ₹499)',
  'AI Video Creation Skill',
  'AI Skill to Create Hindu Mythology Reels & Shorts',
  'Get this AI skill to create engaging, cinematic Hindu mythology Instagram Reels and YouTube Shorts without manually editing everything.',
  'Turn any Hindu mythology story idea or voiceover into a cinematic mythological video. Antigravity writes the script, creates divine characters, builds detailed mythological environments, generates cinematic 3D scenes with dramatic lighting, smooth transitions, and engaging captions, then renders a crisp 9:16 video. Seamlessly accessible on both PC and mobile, giving you the flexibility to create content anytime, anywhere.' || E'\n\n' || 'No paid Claude plan, no API keys, no AI video generators.',
  '["Add the skill to a supported AI agent.","Enter your mythology topic or script.","Follow the AI-assisted video creation workflow.","Create your mythology video."]'::jsonb,
  '["AI-based video creation workflow","Mythology topic and script-driven storytelling","Cinematic temple & mythological scene direction","Guidance for compatible AI tools","Vertical 9:16 Reels & Shorts formatting","Beginner-friendly step-by-step workflow"]'::jsonb,
  '["Create Hindu mythology Reels and Shorts without manually handling the entire video editing process.","Approximately 3–4 videos daily as a target, depending on workflow and AI tool usage limits.","Compatible free AI tools may help reduce additional video creation costs (free tool usage limits apply)."]'::jsonb,
  '["Mythology Reel Creation Skill","AI-based video creation workflow","Mythology video creation assistance","Guidance for compatible AI tools"]'::jsonb,
  null,
  null,
  '["Claude AI","Google Antigravity","Muse AI","Other compatible AI agents"]'::jsonb,
  'Approximately 3–4 videos daily as a target, depending on workflow and AI tool usage limits. Compatible free AI tools may help reduce additional video creation costs. Free tool usage limits apply.',
  'Output volume and reach depend on AI tool usage limits, workflow setup, content quality, and platform behavior.',
  '[
    {
      "id": "follow-karlo-please",
      "title": "Follow Karlo Please – Mythology Reel Sample",
      "caption": "Sample storytelling reel you can create using the Mythology Reel Skill.",
      "src": "/videos/mythology/Follow Karlo Pleas.mp4",
      "poster": "/posters/follow-karlo-please.jpg",
      "aspectRatio": "9:16",
      "durationLabel": "00:48"
    },
    {
      "id": "kedarnath-panch-kedar",
      "title": "Kedarnath & Panch Kedar – Mythology Reel Sample",
      "caption": "Sample Hindu mythology storytelling reel you can create using the Mythology Reel Skill.",
      "src": "/videos/mythology/Kedarnath_Panch_Kedar.mp4",
      "poster": "/posters/kedarnath-panch-kedar.jpg",
      "aspectRatio": "9:16",
      "durationLabel": "01:07"
    }
  ]'::jsonb,
  'Hi Priyank! I am interested in purchasing the Mythology Reel Skill for ₹99. Please share the payment instructions.',
  'Get Mythology Reel Skill – ₹99',
  'Watch Mythology Demo',
  'gold',
  'available'
),
(
  'blender-story-shorts',
  2,
  'blender-story-shorts',
  'Blender Story Shorts Skill',
  'Blender Story Shorts Skill',
  99,
  499,
  '80% OFF',
  'Special Launch Offer',
  '₹99 Special Launch Price (Reg. ₹499)',
  'AI 3D Animation Skill',
  'AI Skill to Create Complete 3D Animated Story Videos',
  'Get this AI skill to create cinematic 3D animated story videos—from Claude AI script and local voice to ForgeGUI, 43 animations, and Blender rendering.',
  'Turn any story idea or voiceover into a stunning Blender-style 3D animated video. Antigravity writes the script, creates custom 3D characters, builds detailed environments, generates animated scenes with cinematic camera movements, realistic lighting, smooth transitions, and captions, then renders a crisp 9:16 video. Seamlessly accessible on both PC and mobile, giving you the flexibility to create content anytime, anywhere.' || E'\n\n' || 'No paid Claude plan, no API keys, no AI video generators.',
  '["Claude AI automatically generates the story and script.","Voice generation takes place locally on the computer.","ForgeGUI creates 3D characters and props.","Use 43 included character animations.","Blender rendering creates the animated video.","Final editing adds captions, background music, and sound effects."]'::jsonb,
  '["AI story generation","Script writing workflow","Local voice generation","ForgeGUI character creation","Prop creation workflow","43 included character animations","Blender rendering workflow","Caption integration","Background music","Sound effects"]'::jsonb,
  '["The workflow is designed to minimize the need for manually operating Blender throughout the entire video creation process.","Create vertical 9:16 Reels and Shorts, landscape YouTube videos, and long-form 3D animated stories.","Approximately 3–4 videos daily as a target, depending on computer performance, rendering time, and AI usage limits."]'::jsonb,
  '["Blender Story Shorts Skill","Complete AI-powered 3D animation workflow","Story and script generation assistance","Character and prop creation workflow","43 included character animations","Voice generation workflow","Automatic rendering workflow","Final editing workflow"]'::jsonb,
  '["Vertical 9:16 Instagram Reels","YouTube Shorts","Landscape YouTube videos","Long-form 3D animated stories","Different video durations"]'::jsonb,
  null,
  '["Claude AI","Google Antigravity","Other compatible AI agents and required software"]'::jsonb,
  'Approximately 3–4 videos daily as a target, depending on computer performance, rendering time, and AI usage limits.',
  null,
  '[
    {
      "id": "blender-hold-in-a-sneeze",
      "title": "Hold In A Sneeze – Blender Story Shorts Skill Sample",
      "caption": "Sample animated short showing what you can create using the Blender Story Shorts Skill (video + audio).",
      "src": "/videos/blender/Faceless-Short-Hold-In-A-Sneeze.mp4",
      "poster": "/posters/blender-hold-in-a-sneeze.jpg",
      "aspectRatio": "9:16",
      "durationLabel": "00:35"
    },
    {
      "id": "blender-face-mites",
      "title": "Face Mites – Blender Story Shorts Skill Sample",
      "caption": "Sample animated explainer short showing what you can create using the Blender Story Shorts Skill (video + audio).",
      "src": "/videos/blender/Faceless-Short-Face-Mites.mp4",
      "poster": "/posters/blender-face-mites.jpg",
      "aspectRatio": "9:16",
      "durationLabel": "00:38"
    }
  ]'::jsonb,
  'Hi Priyank! I am interested in purchasing the Blender Story Shorts Skill for ₹99. Please share the payment instructions.',
  'Get Blender Story Shorts Skill – ₹99',
  'Watch Blender Demo',
  'purple',
  'available'
),
(
  'faceless-shorts',
  3,
  'faceless-shorts',
  'Stickman Animated Video Skill',
  'Stickman Animated Video Skill',
  99,
  499,
  '80% OFF',
  'Special Launch Offer',
  '₹99 Special Launch Price (Reg. ₹499)',
  'AI Stickman Video Skill',
  'AI Skill: Give a Topic, Create a Stickman Animated Video',
  'Get this AI skill to create engaging narrated and animated Stickman YouTube Shorts and Instagram Reels without showing your face.',
  'Turn any story idea or voiceover into a complete faceless storytelling video. Antigravity writes the script, generates scene-by-scene visuals, creates engaging storytelling sequences, adds AI voiceovers, background music, smooth transitions, and attention-grabbing captions, then renders a crisp 9:16 video. Seamlessly accessible on both PC and mobile, giving you the flexibility to create content anytime, anywhere.' || E'\n\n' || 'No paid Claude plan, no API keys, no AI video generators.',
  '["Enter a video topic.","AI generates an engaging script.","Create narration and voiceover.","Generate relevant visuals and animations.","Combine the elements into a complete Short."]'::jsonb,
  '["Topic-to-Short AI-powered workflow","Automatic script generation workflow","Voiceover & narration generation workflow","Animation and visual creation workflow","Five distinct creative video styles","Complete Short assembly assistance"]'::jsonb,
  '["Create engaging narrated and animated Stickman Shorts and Reels without ever showing your face on camera.","Switch across five distinct visual storytelling styles for survival, explainer, or educational niches.","Approximately 3–4 videos daily as a target, depending on AI tool usage limits, rendering time, and system performance."]'::jsonb,
  '["Stickman Animated Video Skill","AI-powered video creation workflow","Automatic script generation workflow","Voiceover generation workflow","Animation and visual creation workflow","Five creative video styles","Complete Short creation assistance"]'::jsonb,
  null,
  '["Inked Survival Stories","3D Animated Explainers","Cinematic Storytelling","Illustrated Narration","Engaging Educational Visuals"]'::jsonb,
  '["Claude AI","Google Antigravity","Muse AI","Other compatible AI agents"]'::jsonb,
  'Approximately 3–4 videos daily as a target, depending on AI tool usage limits, rendering time, and system performance. Compatible free AI tools may help reduce additional video creation costs. Free usage limits apply.',
  null,
  '[
    {
      "id": "faceless-emu-war",
      "title": "The Great Emu War (1932) – Stickman Animated Video Skill Sample",
      "caption": "Sample narrated short you can create using the Stickman Animated Video Skill (9:16 vertical format).",
      "src": "/videos/faceless/d195ebb7-f242-42b8-96fa-187000aba287.mp4",
      "poster": "/posters/faceless-emu-war.jpg",
      "aspectRatio": "9:16",
      "durationLabel": "00:27"
    },
    {
      "id": "faceless-project-pigeon",
      "title": "Project Pigeon – Stickman Animated Video Skill Sample",
      "caption": "Sample animated storytelling short you can create using the Stickman Animated Video Skill (video + audio).",
      "src": "/videos/faceless/Project-Pigeon.mp4",
      "poster": "/posters/project-pigeon.jpg",
      "aspectRatio": "9:16",
      "durationLabel": "00:30"
    }
  ]'::jsonb,
  'Hi Priyank! I am interested in purchasing the Stickman Animated Video Skill for ₹99. Please share the payment instructions.',
  'Get Stickman Animated Video Skill – ₹99',
  'Watch Stickman Demo',
  'cyan',
  'available'
)
on conflict (id) do nothing;

-- 7. Supabase Storage Bucket ('media') for Demo Videos, Posters & Brand Assets
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  52428800, -- 50 MB max per file (fits Supabase Free tier)
  array['video/mp4', 'video/webm', 'image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = true,
  file_size_limit = 52428800,
  allowed_mime_types = array['video/mp4', 'video/webm', 'image/jpeg', 'image/png', 'image/webp'];

-- Storage RLS Policies on storage.objects (SELECT + INSERT + UPDATE + DELETE for upsert)
drop policy if exists "Public can read media bucket" on storage.objects;
create policy "Public can read media bucket"
  on storage.objects
  for select
  to public
  using (bucket_id = 'media');

drop policy if exists "Admin can upload media" on storage.objects;
create policy "Admin can upload media"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'media'
    and (select private.is_admin())
  );

drop policy if exists "Admin can update media" on storage.objects;
create policy "Admin can update media"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'media'
    and (select private.is_admin())
  )
  with check (
    bucket_id = 'media'
    and (select private.is_admin())
  );

drop policy if exists "Admin can delete media" on storage.objects;
create policy "Admin can delete media"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'media'
    and (select private.is_admin())
  );

-- 8. Website Visitor Analytics (Page Views + Admin Summary)
create table if not exists public.page_views (
  id bigint generated always as identity primary key,
  visitor_id text not null,
  path text not null,
  referrer text,
  created_at timestamptz not null default now()
);

create index if not exists idx_page_views_created_at on public.page_views (created_at desc);
create index if not exists idx_page_views_path on public.page_views (path);

alter table public.page_views enable row level security;

grant insert on public.page_views to anon, authenticated;
grant select on public.page_views to authenticated;

drop policy if exists "Anyone can record page view" on public.page_views;
create policy "Anyone can record page view"
  on public.page_views
  for insert
  to anon, authenticated
  with check (
    length(path) between 1 and 200
    and length(visitor_id) between 1 and 80
  );

drop policy if exists "Admin can read page views" on public.page_views;
create policy "Admin can read page views"
  on public.page_views
  for select
  to authenticated
  using ((select private.is_admin()));

create or replace function public.get_analytics_summary()
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $$
  select jsonb_build_object(
    'total_views', count(*),
    'unique_visitors', count(distinct visitor_id),
    'today_views', count(*) filter (
      where created_at >= date_trunc('day', now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata'
    ),
    'today_unique', count(distinct visitor_id) filter (
      where created_at >= date_trunc('day', now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata'
    ),
    'top_pages', coalesce((
      select jsonb_agg(t) from (
        select path, count(*) as views, count(distinct visitor_id) as visitors
        from public.page_views
        group by path
        order by views desc
        limit 10
      ) t
    ), '[]'::jsonb)
  )
  from public.page_views;
$$;

revoke execute on function public.get_analytics_summary() from public, anon;
grant execute on function public.get_analytics_summary() to authenticated;
