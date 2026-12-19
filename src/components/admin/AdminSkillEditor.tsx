import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Film,
  Image as ImageIcon,
  Loader2,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { DemoVideoItem, Product, ProductAvailability } from '../../data/products';
import { uploadMediaFile, upsertSkillInSupabase } from '../../services/skillsService';

interface AdminSkillEditorProps {
  skill: Product;
  sortOrder: number;
  onSaved: (updated: Product) => void;
  onCancel: () => void;
}

function linesToArray(value: string): string[] {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function arrayToLines(items?: string[]): string {
  return (items ?? []).join('\n');
}

function readVideoDuration(file: File): Promise<string | undefined> {
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.onloadedmetadata = () => {
      const totalSeconds = Math.round(video.duration || 0);
      URL.revokeObjectURL(objectUrl);
      if (!totalSeconds || Number.isNaN(totalSeconds)) {
        resolve(undefined);
        return;
      }
      const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
      const secs = String(totalSeconds % 60).padStart(2, '0');
      resolve(`${mins}:${secs}`);
    };
    video.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(undefined);
    };
    video.src = objectUrl;
  });
}

export function AdminSkillEditor({
  skill,
  sortOrder,
  onSaved,
  onCancel,
}: AdminSkillEditorProps) {
  const [form, setForm] = useState<Product>(() => ({
    ...skill,
    demoVideos: skill.demoVideos.map((v) => ({ ...v })),
  }));
  const [howItWorksText, setHowItWorksText] = useState(() => arrayToLines(skill.howItWorks));
  const [featuresText, setFeaturesText] = useState(() => arrayToLines(skill.features));
  const [benefitsText, setBenefitsText] = useState(() => arrayToLines(skill.benefits));
  const [whatYouGetText, setWhatYouGetText] = useState(() => arrayToLines(skill.whatYouGet));
  const [compatibilityText, setCompatibilityText] = useState(() => arrayToLines(skill.compatibility));
  const [formatsOrStylesText, setFormatsOrStylesText] = useState(() =>
    arrayToLines(skill.videoFormats ?? skill.videoStyles)
  );

  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const updateField = <K extends keyof Product>(key: K, value: Product[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateDemoVideo = (index: number, patch: Partial<DemoVideoItem>) => {
    setForm((prev) => {
      const next = [...prev.demoVideos];
      next[index] = { ...next[index], ...patch };
      return { ...prev, demoVideos: next };
    });
  };

  const moveDemoVideo = (index: number, direction: -1 | 1) => {
    setForm((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.demoVideos.length) return prev;
      const next = [...prev.demoVideos];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return { ...prev, demoVideos: next };
    });
  };

  const removeDemoVideo = (index: number) => {
    setForm((prev) => ({
      ...prev,
      demoVideos: prev.demoVideos.filter((_, i) => i !== index),
    }));
  };

  const addDemoVideo = () => {
    const newVideo: DemoVideoItem = {
      id: `demo-${Date.now()}`,
      title: `${form.cardTitle} – New Sample`,
      caption: `Sample video created with ${form.cardTitle}.`,
      src: '',
      poster: '',
      aspectRatio: '9:16',
      durationLabel: '00:30',
    };
    setForm((prev) => ({ ...prev, demoVideos: [...prev.demoVideos, newVideo] }));
  };

  const handleUploadDemoAsset = async (
    index: number,
    kind: 'video' | 'poster',
    file: File | undefined
  ) => {
    if (!file) return;
    const key = `${index}-${kind}`;
    setUploadingKey(key);
    setError(null);
    try {
      const folder = kind === 'video' ? 'videos' : 'posters';
      const detectedDuration = kind === 'video' ? await readVideoDuration(file) : undefined;
      const { publicUrl } = await uploadMediaFile(folder, file);

      if (kind === 'video') {
        updateDemoVideo(index, {
          src: publicUrl,
          ...(detectedDuration ? { durationLabel: detectedDuration } : {}),
        });
      } else {
        updateDemoVideo(index, { poster: publicUrl });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploadingKey(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(false);

    try {
      const extraLines = linesToArray(formatsOrStylesText);
      const updatedProduct: Product = {
        ...form,
        price: Number(form.price) || 0,
        originalPrice: Number(form.originalPrice) || 0,
        howItWorks: linesToArray(howItWorksText),
        features: linesToArray(featuresText),
        benefits: linesToArray(benefitsText),
        whatYouGet: linesToArray(whatYouGetText),
        compatibility: linesToArray(compatibilityText),
        videoFormats: skill.videoFormats ? extraLines : undefined,
        videoStyles: skill.videoStyles ? extraLines : undefined,
      };

      const saved = await upsertSkillInSupabase(updatedProduct, sortOrder);
      setSuccess(true);
      onSaved(saved);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save skill');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-800 bg-[#0B1020] p-5 shadow-2xl sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            Editing Skill #{sortOrder}
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-white">{skill.cardTitle}</h2>
          <p className="text-xs text-slate-400">Slug: /skills/{skill.slug}</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:text-white"
          >
            <X className="h-4 w-4" />
            Back
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          <Check className="h-4 w-4 text-emerald-400" />
          Saved to Supabase! Changes are now live on the website.
        </div>
      )}

      {/* Basic Info & Pricing */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Card Title
          </span>
          <input
            type="text"
            required
            value={form.cardTitle}
            onChange={(e) => updateField('cardTitle', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Detail Page Name
          </span>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Availability
          </span>
          <select
            value={form.availability}
            onChange={(e) => updateField('availability', e.target.value as ProductAvailability)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
          >
            <option value="available">Available</option>
            <option value="coming_soon">Coming Soon</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Sale Price (₹)
          </span>
          <input
            type="number"
            min={0}
            required
            value={form.price}
            onChange={(e) => updateField('price', Number(e.target.value))}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Original Price (₹)
          </span>
          <input
            type="number"
            min={0}
            required
            value={form.originalPrice}
            onChange={(e) => updateField('originalPrice', Number(e.target.value))}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Discount Label
          </span>
          <input
            type="text"
            required
            value={form.discountLabel}
            onChange={(e) => updateField('discountLabel', e.target.value)}
            placeholder="80% OFF"
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Offer Badge
          </span>
          <input
            type="text"
            required
            value={form.offerBadge}
            onChange={(e) => updateField('offerBadge', e.target.value)}
            placeholder="Special Launch Offer"
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Category
          </span>
          <input
            type="text"
            required
            value={form.category}
            onChange={(e) => updateField('category', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Primary CTA Button Label
          </span>
          <input
            type="text"
            required
            value={form.ctaLabel}
            onChange={(e) => updateField('ctaLabel', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
          />
        </label>
      </div>

      {/* Descriptions & Instagram DM Message */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Hero / Detail Highlight
          </span>
          <input
            type="text"
            value={form.highlight ?? ''}
            onChange={(e) => updateField('highlight', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Instagram DM Pre-Filled Message
          </span>
          <input
            type="text"
            required
            value={form.purchaseMessage}
            onChange={(e) => updateField('purchaseMessage', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Short Card Description
          </span>
          <textarea
            rows={3}
            required
            value={form.shortDescription}
            onChange={(e) => updateField('shortDescription', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Full Detail Description
          </span>
          <textarea
            rows={3}
            required
            value={form.description}
            onChange={(e) => updateField('description', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
          />
        </label>
      </div>

      {/* Bullet Lists (1 item per line) */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Key Features (1 per line)
          </span>
          <textarea
            rows={5}
            value={featuresText}
            onChange={(e) => setFeaturesText(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-xs leading-relaxed text-slate-100 focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            How It Works Steps (1 per line)
          </span>
          <textarea
            rows={5}
            value={howItWorksText}
            onChange={(e) => setHowItWorksText(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-xs leading-relaxed text-slate-100 focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            What You Will Get (1 per line)
          </span>
          <textarea
            rows={5}
            value={whatYouGetText}
            onChange={(e) => setWhatYouGetText(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-xs leading-relaxed text-slate-100 focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Benefits (1 per line)
          </span>
          <textarea
            rows={4}
            value={benefitsText}
            onChange={(e) => setBenefitsText(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-xs leading-relaxed text-slate-100 focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Compatible AI Agents (1 per line)
          </span>
          <textarea
            rows={4}
            value={compatibilityText}
            onChange={(e) => setCompatibilityText(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-xs leading-relaxed text-slate-100 focus:border-[#3B82F6] focus:outline-none"
          />
        </label>

        {(skill.videoFormats || skill.videoStyles) && (
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              {skill.videoFormats ? 'Supported Video Formats' : 'Video Styles'} (1 per line)
            </span>
            <textarea
              rows={4}
              value={formatsOrStylesText}
              onChange={(e) => setFormatsOrStylesText(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2.5 text-xs leading-relaxed text-slate-100 focus:border-[#3B82F6] focus:outline-none"
            />
          </label>
        )}
      </div>

      {/* Demo Videos Manager with Direct Supabase Storage Uploads */}
      <div className="mt-8 border-t border-slate-800 pt-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              Demo Videos ({form.demoVideos.length})
            </h3>
            <p className="text-xs text-slate-400">
              Upload new .mp4 videos or .jpg/.webp posters directly to Supabase Storage.
            </p>
          </div>
          <button
            type="button"
            onClick={addDemoVideo}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-[#22D3EE] transition hover:bg-cyan-500/20"
          >
            <Plus className="h-4 w-4" />
            Add Demo Video
          </button>
        </div>

        <div className="space-y-4">
          {form.demoVideos.map((video, index) => (
            <div
              key={`${video.id}-${index}`}
              className="rounded-2xl border border-slate-800 bg-[#07090D] p-4 sm:p-5"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                  <Film className="h-4 w-4 text-[#22D3EE]" />
                  Demo #{index + 1}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => moveDemoVideo(index, -1)}
                    className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:text-white disabled:opacity-40"
                    aria-label="Move up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={index === form.demoVideos.length - 1}
                    onClick={() => moveDemoVideo(index, 1)}
                    className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:text-white disabled:opacity-40"
                    aria-label="Move down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeDemoVideo(index)}
                    className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-300 hover:bg-rose-500/20"
                    aria-label="Remove demo video"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Video Title
                  </span>
                  <input
                    type="text"
                    required
                    value={video.title}
                    onChange={(e) => updateDemoVideo(index, { title: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-[#0B1020] px-3 py-2 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Duration
                    </span>
                    <input
                      type="text"
                      value={video.durationLabel ?? ''}
                      onChange={(e) => updateDemoVideo(index, { durationLabel: e.target.value })}
                      placeholder="00:35"
                      className="w-full rounded-xl border border-slate-700 bg-[#0B1020] px-3 py-2 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Aspect Ratio
                    </span>
                    <select
                      value={video.aspectRatio}
                      onChange={(e) =>
                        updateDemoVideo(index, {
                          aspectRatio: e.target.value as '9:16' | '16:9',
                        })
                      }
                      className="w-full rounded-xl border border-slate-700 bg-[#0B1020] px-3 py-2 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
                    >
                      <option value="9:16">9:16 (Vertical)</option>
                      <option value="16:9">16:9 (Landscape)</option>
                    </select>
                  </label>
                </div>

                <label className="block md:col-span-2">
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Caption
                  </span>
                  <input
                    type="text"
                    value={video.caption}
                    onChange={(e) => updateDemoVideo(index, { caption: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-[#0B1020] px-3 py-2 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
                  />
                </label>

                {/* Video URL + Upload */}
                <div>
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Video File URL (Supabase Storage or /videos/...)
                  </span>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      required
                      value={video.src}
                      onChange={(e) => updateDemoVideo(index, { src: e.target.value })}
                      placeholder="https://.../storage/v1/object/public/media/videos/..."
                      className="flex-1 rounded-xl border border-slate-700 bg-[#0B1020] px-3 py-2 text-xs text-white focus:border-[#3B82F6] focus:outline-none"
                    />
                    <label className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-500/15 px-3 py-2 text-xs font-semibold text-blue-200 transition hover:bg-blue-500/25">
                      {uploadingKey === `${index}-video` ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Upload className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {uploadingKey === `${index}-video` ? 'Uploading...' : 'Upload MP4'}
                      </span>
                      <input
                        type="file"
                        accept="video/mp4,video/webm"
                        className="hidden"
                        disabled={Boolean(uploadingKey)}
                        onChange={(e) => {
                          void handleUploadDemoAsset(index, 'video', e.target.files?.[0]);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                </div>

                {/* Poster URL + Upload */}
                <div>
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Poster Image URL
                  </span>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      required
                      value={video.poster}
                      onChange={(e) => updateDemoVideo(index, { poster: e.target.value })}
                      placeholder="https://.../storage/v1/object/public/media/posters/..."
                      className="flex-1 rounded-xl border border-slate-700 bg-[#0B1020] px-3 py-2 text-xs text-white focus:border-[#3B82F6] focus:outline-none"
                    />
                    <label className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-violet-500/40 bg-violet-500/15 px-3 py-2 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/25">
                      {uploadingKey === `${index}-poster` ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <ImageIcon className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {uploadingKey === `${index}-poster` ? 'Uploading...' : 'Upload Poster'}
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        disabled={Boolean(uploadingKey)}
                        onChange={(e) => {
                          void handleUploadDemoAsset(index, 'poster', e.target.files?.[0]);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Save Bar */}
      <div className="mt-8 flex items-center justify-end gap-3 border-t border-slate-800 pt-5">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-300 transition hover:text-white"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>{saving ? 'Saving to Supabase...' : 'Save Skill Changes'}</span>
        </button>
      </div>
    </form>
  );
}
