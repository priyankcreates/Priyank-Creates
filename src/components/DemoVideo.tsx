import { useRef, useState } from 'react';
import { Box, Film, Play, Sparkles, Volume2 } from 'lucide-react';
import type { DemoVideoItem } from '../data/products';

interface DemoVideoProps {
  video: DemoVideoItem;
  accentLabel?: string;
}

export function DemoVideo({ video, accentLabel }: DemoVideoProps) {
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const aspectClass = video.aspectRatio === '9:16' ? 'aspect-[9/16]' : 'aspect-video';

  const handlePlay = () => {
    if (videoRef.current && videoRef.current.muted) {
      videoRef.current.muted = false;
    }
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#101827]/90 shadow-xl transition-all duration-300 hover:border-[#3B82F6]/40">
      <div className={`relative w-full overflow-hidden bg-[#07090D] ${aspectClass}`}>
        {!hasError ? (
          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            poster={video.poster}
            aria-label={video.title}
            className="h-full w-full bg-[#07090D] object-contain"
            onPlay={handlePlay}
            onError={() => setHasError(true)}
          >
            <source src={video.src} type="video/mp4" />
            Your browser does not support HTML5 video playback.
          </video>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-400">
              <Film className="h-5 w-5" />
            </div>
            <p className="text-sm font-medium text-slate-200">Video file unavailable</p>
            <p className="text-xs text-slate-400">
              Please verify the asset path in <code>public/videos/</code>.
            </p>
          </div>
        )}

        {!hasError && (
          <div className="pointer-events-none absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-md">
              <Volume2 className="h-3 w-3 text-[#22D3EE]" />
              Video + Audio
            </span>
            {video.durationLabel && (
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-md">
                <Play className="h-3 w-3 fill-current" />
                {video.durationLabel}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          {accentLabel && (
            <span className="mb-1.5 inline-block text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
              {accentLabel}
            </span>
          )}
          <h4 className="text-sm font-semibold leading-snug text-white">{video.title}</h4>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">{video.caption}</p>
        </div>
      </div>
    </article>
  );
}

interface DemoComingSoonProps {
  title: string;
  note: string;
  highlights?: string[];
}

export function DemoComingSoon({ title, note, highlights = [] }: DemoComingSoonProps) {
  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-violet-500/30 bg-gradient-to-br from-[#101827] via-[#0B1020] to-[#130f26] p-6 shadow-xl">
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#8B5CF6]/20 blur-3xl" />
      <div className="relative">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-300">
          <Sparkles className="h-3.5 w-3.5" />
          Demo Coming Soon
        </div>

        <div className="mb-5 flex aspect-[9/16] max-h-[340px] w-full flex-col items-center justify-center rounded-xl border border-dashed border-violet-400/30 bg-[#07090D]/75 p-6 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/30 bg-gradient-to-br from-[#8B5CF6]/25 to-[#3B82F6]/25 text-violet-200 shadow-lg shadow-violet-900/30">
            <Box className="h-7 w-7" />
          </div>
          <h4 className="text-base font-bold text-white">{title}</h4>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-400">{note}</p>

          {highlights.length > 0 && (
            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 text-[11px] text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="text-xs text-slate-400">
        Need more details before purchasing? Message{' '}
        <span className="font-medium text-slate-200">@priyankcreates.io</span> on Instagram.
      </p>
    </div>
  );
}
