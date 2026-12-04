import React, { useState } from 'react';
import { ModpackEntry } from '../types/modpack';

const TONE_MAP: Record<
  ModpackEntry['accentTone'],
  { bg: string; stroke: string; fillPrimary: string; fillSecondary: string }
> = {
  emerald: {
    bg: 'from-emerald-950/80 via-slate-900 to-slate-950',
    stroke: '#34d399',
    fillPrimary: 'rgba(16, 185, 129, 0.22)',
    fillSecondary: 'rgba(16, 185, 129, 0.08)',
  },
  amber: {
    bg: 'from-amber-950/70 via-slate-900 to-slate-950',
    stroke: '#fbbf24',
    fillPrimary: 'rgba(245, 158, 11, 0.22)',
    fillSecondary: 'rgba(245, 158, 11, 0.08)',
  },
  cyan: {
    bg: 'from-cyan-950/75 via-slate-900 to-slate-950',
    stroke: '#22d3ee',
    fillPrimary: 'rgba(6, 182, 212, 0.22)',
    fillSecondary: 'rgba(6, 182, 212, 0.08)',
  },
  rose: {
    bg: 'from-rose-950/75 via-slate-900 to-slate-950',
    stroke: '#fb7185',
    fillPrimary: 'rgba(244, 63, 94, 0.22)',
    fillSecondary: 'rgba(244, 63, 94, 0.08)',
  },
  indigo: {
    bg: 'from-indigo-950/75 via-slate-900 to-slate-950',
    stroke: '#818cf8',
    fillPrimary: 'rgba(99, 102, 241, 0.22)',
    fillSecondary: 'rgba(99, 102, 241, 0.08)',
  },
  teal: {
    bg: 'from-teal-950/75 via-slate-900 to-slate-950',
    stroke: '#2dd4bf',
    fillPrimary: 'rgba(20, 184, 166, 0.22)',
    fillSecondary: 'rgba(20, 184, 166, 0.08)',
  },
};

export const PackArtwork: React.FC<{
  pack: ModpackEntry;
  className?: string;
}> = ({ pack, className = 'aspect-[4/3] w-full' }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const tone = TONE_MAP[pack.accentTone];

  if (pack.coverImage && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
        <img
          src={pack.coverImage}
          alt={`${pack.name} Minecraft Java Modpack artwork`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute bottom-3 left-4 font-mono text-xs font-medium tracking-wider text-slate-200">
          {pack.mcVersion} · {pack.loader}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${tone.bg} ${className}`}
    >
      <svg
        viewBox="0 0 320 240"
        className="h-full w-full opacity-90"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${pack.id}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(148, 163, 184, 0.09)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="320" height="240" fill={`url(#grid-${pack.id})`} />
        {/* Isometric Voxel Cluster */}
        <g transform="translate(160, 112)">
          <polygon
            points="0,-54 52,-24 0,6 -52,-24"
            fill={tone.fillPrimary}
            stroke={tone.stroke}
            strokeWidth="1.5"
          />
          <polygon
            points="-52,-24 0,6 0,62 -52,32"
            fill={tone.fillSecondary}
            stroke={tone.stroke}
            strokeWidth="1.5"
          />
          <polygon
            points="52,-24 0,6 0,62 52,32"
            fill="rgba(15, 23, 42, 0.55)"
            stroke={tone.stroke}
            strokeWidth="1.5"
          />
          {/* Inner voxel cube */}
          <polygon
            points="0,-32 24,-18 0,-4 -24,-18"
            fill={tone.stroke}
            fillOpacity="0.28"
          />
          <line
            x1="-84"
            y1="0"
            x2="-52"
            y2="0"
            stroke={tone.stroke}
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <line
            x1="52"
            y1="0"
            x2="84"
            y2="0"
            stroke={tone.stroke}
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        </g>
      </svg>
      <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between font-mono text-xs text-slate-300">
        <span>
          {pack.mcVersion} · {pack.loader}
        </span>
        <span className="tabular-nums">{pack.totalMods} Mods</span>
      </div>
    </div>
  );
};
