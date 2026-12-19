/**
 * One-time migration script: Uploads local `public/videos/*`, `public/posters/*`,
 * and `public/images/logo.webp` into Supabase Storage (`media` bucket), then
 * updates `public.skills.demo_videos` URLs in Supabase Postgres.
 *
 * Usage (PowerShell):
 *   $env:SUPABASE_URL="https://YOUR_PROJECT_REF.supabase.co"
 *   $env:SUPABASE_SERVICE_ROLE_KEY="YOUR_SERVICE_ROLE_OR_SECRET_KEY"
 *   node scripts/upload-media-to-supabase.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error(
    'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables.\n' +
      'Example (PowerShell):\n' +
      '  $env:SUPABASE_URL="https://YOUR_PROJECT.supabase.co"\n' +
      '  $env:SUPABASE_SERVICE_ROLE_KEY="sb_secret_..."\n' +
      '  node scripts/upload-media-to-supabase.mjs'
  );
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const BUCKET = 'media';
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

const MIME_MAP = {
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

function collectFiles(subDir) {
  const fullDir = path.join(PUBLIC_DIR, subDir);
  if (!fs.existsSync(fullDir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(fullDir, { withFileTypes: true })) {
    const entryPath = path.join(fullDir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(path.join(subDir, entry.name)));
    } else {
      const originalWebPath = '/' + path.join(subDir, entry.name).replace(/\\/g, '/');
      const storagePath = path
        .join(subDir, entry.name)
        .replace(/\\/g, '/')
        .replace(/\s+/g, '-');
      results.push({ localPath: entryPath, originalWebPath, storagePath });
    }
  }
  return results;
}

async function main() {
  const { error: bucketErr } = await supabase.storage.getBucket(BUCKET);
  if (bucketErr) {
    console.error(`Bucket "${BUCKET}" not found. Please run supabase/setup.sql in Supabase SQL Editor first.`, bucketErr.message);
    process.exit(1);
  }

  const files = [
    ...collectFiles('videos'),
    ...collectFiles('posters'),
    ...collectFiles('images'),
  ];

  console.log(`Found ${files.length} media files to upload to Supabase Storage (${BUCKET})...`);

  const uploadedUrls = new Map();

  for (const file of files) {
    const ext = path.extname(file.localPath).toLowerCase();
    const contentType = MIME_MAP[ext] || 'application/octet-stream';
    const buffer = fs.readFileSync(file.localPath);

    const { error } = await supabase.storage.from(BUCKET).upload(file.storagePath, buffer, {
      contentType,
      upsert: true,
      cacheControl: '31536000',
    });

    if (error) {
      console.error(`FAILED: ${file.storagePath} -> ${error.message}`);
      process.exit(1);
    }

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(file.storagePath);
    uploadedUrls.set(file.originalWebPath, data.publicUrl);
    console.log(`Uploaded: ${file.storagePath} -> ${data.publicUrl}`);
  }

  // Update demo_videos URLs in public.skills
  const { data: rows, error: fetchErr } = await supabase.from('skills').select('id, demo_videos');
  if (fetchErr) {
    console.error('Could not fetch skills table:', fetchErr.message);
    process.exit(1);
  }

  for (const row of rows ?? []) {
    const updatedVideos = (row.demo_videos ?? []).map((video) => ({
      ...video,
      src: uploadedUrls.get(video.src) || video.src,
      poster: uploadedUrls.get(video.poster) || video.poster,
    }));

    const { error: updateErr } = await supabase
      .from('skills')
      .update({ demo_videos: updatedVideos })
      .eq('id', row.id);

    if (updateErr) {
      console.error(`Failed updating URLs for skill "${row.id}":`, updateErr.message);
      process.exit(1);
    }
    console.log(`Updated Supabase Storage URLs for skill: ${row.id}`);
  }

  console.log('\nDone! All media files are now served from Supabase Storage.');
}

main();
