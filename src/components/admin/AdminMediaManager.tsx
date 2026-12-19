import { useCallback, useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Film,
  FolderOpen,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  deleteMediaFile,
  listMediaFiles,
  uploadMediaFile,
  type StorageMediaItem,
} from '../../services/skillsService';

function formatBytes(bytes: number): string {
  if (!bytes) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function AdminMediaManager() {
  const [files, setFiles] = useState<StorageMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [targetFolder, setTargetFolder] = useState<'videos' | 'posters' | 'images'>('videos');
  const [filterFolder, setFilterFolder] = useState<string>('all');
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [confirmDeletePath, setConfirmDeletePath] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadFiles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await listMediaFiles();
      setFiles(items);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to list storage files');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFiles();
  }, [loadFiles]);

  const handleFileUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      await uploadMediaFile(targetFolder, file);
      await loadFiles();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleCopy = async (item: StorageMediaItem) => {
    try {
      await navigator.clipboard.writeText(item.publicUrl);
      setCopiedPath(item.path);
      setTimeout(() => setCopiedPath(null), 2000);
    } catch {
      setError('Could not copy URL automatically. Open link and copy manually.');
    }
  };

  const handleDelete = async (path: string) => {
    setError(null);
    try {
      await deleteMediaFile(path);
      setConfirmDeletePath(null);
      await loadFiles();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const visibleFiles =
    filterFolder === 'all'
      ? files
      : files.filter((item) => item.folder.startsWith(filterFolder));

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0B1020] p-5 sm:p-7">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            Supabase Storage (`media` bucket)
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Upload demo videos (.mp4), posters (.jpg/.webp), or images and copy their CDN URLs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={targetFolder}
            onChange={(e) => setTargetFolder(e.target.value as 'videos' | 'posters' | 'images')}
            className="rounded-xl border border-slate-700 bg-[#07090D] px-3 py-2 text-xs font-medium text-slate-200 focus:border-[#3B82F6] focus:outline-none"
            aria-label="Target storage folder"
          >
            <option value="videos">Folder: videos/</option>
            <option value="posters">Folder: posters/</option>
            <option value="images">Folder: images/</option>
          </select>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition hover:brightness-110">
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            <span>{uploading ? 'Uploading...' : 'Upload File'}</span>
            <input
              type="file"
              accept="video/mp4,video/webm,image/jpeg,image/png,image/webp"
              className="hidden"
              disabled={uploading}
              onChange={(e) => {
                void handleFileUpload(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
          </label>

          <button
            type="button"
            onClick={() => void loadFiles()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#07090D] px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {[
          { id: 'all', label: `All (${files.length})` },
          { id: 'videos', label: 'Videos' },
          { id: 'posters', label: 'Posters' },
          { id: 'images', label: 'Images' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterFolder(tab.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              filterFolder === tab.id
                ? 'bg-[#3B82F6]/20 text-[#22D3EE] ring-1 ring-[#3B82F6]/40'
                : 'bg-[#07090D] text-slate-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16 text-sm text-slate-400">
          <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#22D3EE]" />
          Loading Supabase Storage files...
        </div>
      ) : visibleFiles.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-800 bg-[#07090D]/70 px-6 py-12 text-center">
          <FolderOpen className="mx-auto h-10 w-10 text-slate-500" />
          <p className="mt-3 text-sm font-semibold text-white">No files in Supabase Storage yet</p>
          <p className="mt-1 text-xs text-slate-400">
            Use &quot;Upload File&quot; above or run <code>scripts/upload-media-to-supabase.mjs</code>{' '}
            to upload your existing videos and posters.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleFiles.map((item) => {
            const isVideo =
              item.mimeType.startsWith('video/') ||
              item.name.toLowerCase().endsWith('.mp4') ||
              item.name.toLowerCase().endsWith('.webm');

            return (
              <div
                key={item.path}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#07090D] p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-[#101827]">
                    {isVideo ? (
                      <Film className="h-5 w-5 text-[#22D3EE]" />
                    ) : (
                      <img
                        src={item.publicUrl}
                        alt={item.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white" title={item.name}>
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {item.folder}/ • {formatBytes(item.sizeBytes)}
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium text-slate-500">
                      {isVideo ? (
                        <Film className="h-3 w-3" />
                      ) : (
                        <ImageIcon className="h-3 w-3" />
                      )}
                      {item.mimeType || (isVideo ? 'video' : 'image')}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleCopy(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-[#0B1020] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white"
                    >
                      {copiedPath === item.path ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy URL
                        </>
                      )}
                    </button>
                    <a
                      href={item.publicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-[#0B1020] px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open
                    </a>
                  </div>

                  {confirmDeletePath === item.path ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => void handleDelete(item.path)}
                        className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeletePath(null)}
                        className="rounded-lg border border-slate-700 px-2 py-1.5 text-xs text-slate-300"
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeletePath(item.path)}
                      className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-300 hover:bg-rose-500/20"
                      aria-label={`Delete ${item.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
