import React, { useEffect, useState } from 'react';
import { getModVisualAssets, ModVisualAsset } from '../data/modMedia';
import { CATEGORY_LABELS } from '../data/translations';
import { Lang, ModCategory, ModEntry } from '../types/modpack';

const CATEGORY_ICON_COLORS: Record<
  ModCategory,
  { bg: string; border: string; text: string }
> = {
  tech: {
    bg: 'bg-emerald-950/80',
    border: 'border-emerald-500/40',
    text: 'text-emerald-300',
  },
  magic: {
    bg: 'bg-indigo-950/80',
    border: 'border-indigo-500/40',
    text: 'text-indigo-300',
  },
  adventure: {
    bg: 'bg-amber-950/80',
    border: 'border-amber-500/40',
    text: 'text-amber-300',
  },
  storage: {
    bg: 'bg-cyan-950/80',
    border: 'border-cyan-500/40',
    text: 'text-cyan-300',
  },
  worldgen: {
    bg: 'bg-teal-950/80',
    border: 'border-teal-500/40',
    text: 'text-teal-300',
  },
  mobs: {
    bg: 'bg-rose-950/80',
    border: 'border-rose-500/40',
    text: 'text-rose-300',
  },
  farming: {
    bg: 'bg-lime-950/80',
    border: 'border-lime-500/40',
    text: 'text-lime-300',
  },
  performance: {
    bg: 'bg-sky-950/80',
    border: 'border-sky-500/40',
    text: 'text-sky-300',
  },
  qol: {
    bg: 'bg-slate-800',
    border: 'border-slate-500/40',
    text: 'text-slate-200',
  },
  equipment: {
    bg: 'bg-orange-950/80',
    border: 'border-orange-500/40',
    text: 'text-orange-300',
  },
};

function getMonogram(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export const ModIcon: React.FC<{
  mod: ModEntry;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ mod, size = 'md', className = '' }) => {
  const { iconUrl } = getModVisualAssets(mod);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [mod.id, iconUrl]);

  const sizeClasses =
    size === 'sm'
      ? 'h-9 w-9 text-xs'
      : size === 'lg'
      ? 'h-14 w-14 text-base'
      : 'h-11 w-11 text-sm';

  const tone = CATEGORY_ICON_COLORS[mod.category];

  if (iconUrl && !failed) {
    return (
      <div
        className={`relative overflow-hidden rounded-lg border border-slate-200 bg-slate-900 shrink-0 dark:border-slate-700/80 ${sizeClasses} ${className}`}
      >
        <img
          src={iconUrl}
          alt={`${mod.name} mod icon`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center rounded-lg border font-mono font-bold tracking-tight shrink-0 ${tone.bg} ${tone.border} ${tone.text} ${sizeClasses} ${className}`}
      aria-label={`${mod.name} emblem`}
    >
      {getMonogram(mod.name)}
    </div>
  );
};

export const ModVisualFrame: React.FC<{
  mod: ModEntry;
  asset: ModVisualAsset;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
}> = ({
  mod,
  asset,
  alt,
  caption,
  aspectClass = 'aspect-[16/10]',
  className = '',
}) => {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'svg'>('primary');

  useEffect(() => {
    setStage('primary');
  }, [mod.id, asset.url]);

  const activeSrc = stage === 'primary' ? asset.url : asset.fallbackUrl;
  const isIconFraming = stage === 'primary' && asset.kind === 'icon';

  const handleImageError = () => {
    if (stage === 'primary' && asset.fallbackUrl && asset.fallbackUrl !== asset.url) {
      setStage('fallback');
    } else {
      setStage('svg');
    }
  };

  return (
    <div
      className={`relative w-full overflow-hidden bg-slate-900 ${aspectClass} ${className}`}
    >
      {stage !== 'svg' ? (
        isIconFraming ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-5">
            <img
              src={activeSrc}
              alt={alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={handleImageError}
              className="max-h-full max-w-full rounded-xl object-contain shadow-lg transition-transform duration-300 group-hover:scale-[1.04]"
            />
          </div>
        ) : (
          <img
            src={activeSrc}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={handleImageError}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/60 p-4 text-center">
          <span className="font-mono text-lg font-bold tracking-wider text-emerald-400">
            {getMonogram(mod.name)}
          </span>
        </div>
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent"
        aria-hidden="true"
      />

      {caption && (
        <span className="pointer-events-none absolute bottom-2.5 left-3 font-mono text-[11px] font-medium tracking-wide text-slate-200">
          {caption}
        </span>
      )}
    </div>
  );
};

export const ModDetailImages: React.FC<{
  mod: ModEntry;
  lang: Lang;
}> = ({ mod, lang }) => {
  const { primaryVisual, secondaryVisual } = getModVisualAssets(mod);

  const labelFor = (kind: ModVisualAsset['kind'], slot: 1 | 2): string => {
    if (kind === 'gallery') {
      return lang === 'hi'
        ? `इन-गेम स्क्रीनशॉट ${slot}`
        : `In-Game Screenshot ${slot}`;
    }
    if (kind === 'icon') {
      return lang === 'hi' ? 'मॉड का आधिकारिक आइकन' : 'Official Mod Emblem';
    }
    return lang === 'hi'
      ? `${CATEGORY_LABELS[mod.category].hi} विज़ुअल`
      : `${CATEGORY_LABELS[mod.category].en} Showcase`;
  };

  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
        {lang === 'hi'
          ? `${mod.name} के दृश्य व गैलरी`
          : `${mod.name} Screenshots & Artwork`}
      </h3>
      <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="overflow-hidden rounded-lg bg-slate-900">
          <ModVisualFrame
            mod={mod}
            asset={primaryVisual}
            alt={`${mod.name} Minecraft mod visual preview 1`}
            caption={labelFor(primaryVisual.kind, 1)}
            aspectClass="aspect-[16/10]"
          />
        </div>
        <div className="overflow-hidden rounded-lg bg-slate-900">
          <ModVisualFrame
            mod={mod}
            asset={secondaryVisual}
            alt={`${mod.name} Minecraft mod visual preview 2`}
            caption={labelFor(secondaryVisual.kind, 2)}
            aspectClass="aspect-[16/10]"
          />
        </div>
      </div>
    </div>
  );
};
