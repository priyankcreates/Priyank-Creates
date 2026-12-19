import {
  ACCENT_THEMES,
  type AccentThemeId,
  type DemoVideoItem,
  type Product,
  type ProductAvailability,
} from '../data/products';
import { STORAGE_BUCKET, supabase } from '../lib/supabase';

export interface SkillRow {
  id: string;
  sort_order: number;
  slug: string;
  name: string;
  card_title: string;
  price: number;
  original_price: number;
  discount_label: string;
  offer_badge: string;
  price_label: string;
  category: string;
  highlight: string | null;
  short_description: string;
  description: string;
  how_it_works: string[];
  features: string[];
  benefits: string[];
  what_you_get: string[];
  video_formats: string[] | null;
  video_styles: string[] | null;
  compatibility: string[];
  daily_target: string;
  important_note: string | null;
  demo_videos: DemoVideoItem[];
  demo_placeholder_note: string | null;
  purchase_message: string;
  cta_label: string;
  secondary_cta_label: string;
  accent_theme: AccentThemeId;
  availability: ProductAvailability;
  updated_at?: string;
}

export interface StorageMediaItem {
  name: string;
  path: string;
  folder: string;
  publicUrl: string;
  sizeBytes: number;
  mimeType: string;
  updatedAt: string | null;
}

function resolveMediaUrl(value: string): string {
  if (!value) return value;
  if (value.startsWith('http://') || value.startsWith('https://')) {
    return value;
  }
  if (value.startsWith('storage://') && supabase) {
    const cleanPath = value.replace(/^storage:\/\//, '').replace(/^\/+/, '');
    return supabase.storage.from(STORAGE_BUCKET).getPublicUrl(cleanPath).data.publicUrl;
  }
  return value;
}

export function rowToProduct(row: SkillRow): Product {
  const themeKey: AccentThemeId =
    row.accent_theme in ACCENT_THEMES ? row.accent_theme : 'gold';

  const demoVideos: DemoVideoItem[] = Array.isArray(row.demo_videos)
    ? row.demo_videos.map((v) => ({
        ...v,
        src: resolveMediaUrl(v.src),
        poster: resolveMediaUrl(v.poster),
      }))
    : [];

  return {
    id: row.id,
    name: row.name,
    cardTitle: row.card_title,
    slug: row.slug,
    price: Number(row.price),
    originalPrice: Number(row.original_price),
    discountLabel: row.discount_label,
    offerBadge: row.offer_badge,
    priceLabel: row.price_label,
    category: row.category,
    highlight: row.highlight ?? undefined,
    shortDescription: row.short_description,
    description: row.description,
    howItWorks: Array.isArray(row.how_it_works) ? row.how_it_works : [],
    features: Array.isArray(row.features) ? row.features : [],
    benefits: Array.isArray(row.benefits) ? row.benefits : [],
    whatYouGet: Array.isArray(row.what_you_get) ? row.what_you_get : [],
    videoFormats: Array.isArray(row.video_formats) ? row.video_formats : undefined,
    videoStyles: Array.isArray(row.video_styles) ? row.video_styles : undefined,
    compatibility: Array.isArray(row.compatibility) ? row.compatibility : [],
    dailyTarget: row.daily_target,
    importantNote: row.important_note ?? undefined,
    demoVideos,
    demoPlaceholderNote: row.demo_placeholder_note ?? undefined,
    purchaseMessage: row.purchase_message,
    ctaLabel: row.cta_label,
    secondaryCtaLabel: row.secondary_cta_label,
    accentColor: ACCENT_THEMES[themeKey],
    availability: row.availability,
  };
}

export function productToRow(product: Product, sortOrder: number): SkillRow {
  return {
    id: product.id,
    sort_order: sortOrder,
    slug: product.slug,
    name: product.name,
    card_title: product.cardTitle,
    price: product.price,
    original_price: product.originalPrice,
    discount_label: product.discountLabel,
    offer_badge: product.offerBadge,
    price_label: product.priceLabel,
    category: product.category,
    highlight: product.highlight ?? null,
    short_description: product.shortDescription,
    description: product.description,
    how_it_works: product.howItWorks,
    features: product.features,
    benefits: product.benefits,
    what_you_get: product.whatYouGet,
    video_formats: product.videoFormats ?? null,
    video_styles: product.videoStyles ?? null,
    compatibility: product.compatibility,
    daily_target: product.dailyTarget,
    important_note: product.importantNote ?? null,
    demo_videos: product.demoVideos,
    demo_placeholder_note: product.demoPlaceholderNote ?? null,
    purchase_message: product.purchaseMessage,
    cta_label: product.ctaLabel,
    secondary_cta_label: product.secondaryCtaLabel,
    accent_theme: product.accentColor.id,
    availability: product.availability,
  };
}

export async function fetchSkillsFromSupabase(): Promise<Product[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data as SkillRow[] | null)?.map(rowToProduct) ?? [];
}

export async function upsertSkillInSupabase(
  product: Product,
  sortOrder: number
): Promise<Product> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const payload = productToRow(product, sortOrder);
  const { data, error } = await supabase
    .from('skills')
    .upsert(payload, { onConflict: 'id' })
    .select('*')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return rowToProduct(data as SkillRow);
}

export async function seedDefaultSkillsInSupabase(products: Product[]): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const rows = products.map((product, index) => productToRow(product, index + 1));
  const { error } = await supabase.from('skills').upsert(rows, { onConflict: 'id' });

  if (error) {
    throw new Error(error.message);
  }
}

export async function checkIsAdmin(): Promise<boolean> {
  if (!supabase) return false;
  const { data, error } = await supabase.rpc('check_is_admin');
  if (error) return false;
  return Boolean(data);
}

function sanitizeFileName(name: string): string {
  return name
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9._-]/g, '');
}

export async function uploadMediaFile(
  folder: 'videos' | 'posters' | 'images',
  file: File
): Promise<{ path: string; publicUrl: string }> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const cleanName = sanitizeFileName(file.name) || `upload-${Date.now()}`;
  const filePath = `${folder}/${Date.now()}-${cleanName}`;

  const { error } = await supabase.storage.from(STORAGE_BUCKET).upload(filePath, file, {
    contentType: file.type || undefined,
    upsert: true,
    cacheControl: '31536000',
  });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
  return { path: filePath, publicUrl: data.publicUrl };
}

export async function listMediaFiles(): Promise<StorageMediaItem[]> {
  if (!supabase) return [];

  const folders = ['videos', 'videos/mythology', 'videos/blender', 'videos/faceless', 'posters', 'images'];
  const collected: StorageMediaItem[] = [];
  const seen = new Set<string>();

  for (const folder of folders) {
    const { data, error } = await supabase.storage.from(STORAGE_BUCKET).list(folder, {
      limit: 100,
      sortBy: { column: 'updated_at', order: 'desc' },
    });

    if (error || !data) continue;

    for (const item of data) {
      // Skip folder placeholders (id === null or no metadata)
      if (!item.id || !item.name || item.name === '.emptyFolderPlaceholder') continue;
      const fullPath = `${folder}/${item.name}`;
      if (seen.has(fullPath)) continue;
      seen.add(fullPath);

      const { data: urlData } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(fullPath);
      const metadata = item.metadata as { size?: number; mimetype?: string } | null;

      collected.push({
        name: item.name,
        path: fullPath,
        folder,
        publicUrl: urlData.publicUrl,
        sizeBytes: metadata?.size ?? 0,
        mimeType: metadata?.mimetype ?? '',
        updatedAt: item.updated_at ?? null,
      });
    }
  }

  return collected;
}

export async function deleteMediaFile(fullPath: string): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { error } = await supabase.storage.from(STORAGE_BUCKET).remove([fullPath]);
  if (error) {
    throw new Error(error.message);
  }
}
