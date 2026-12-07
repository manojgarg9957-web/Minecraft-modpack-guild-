import React, { useEffect } from 'react';
import { X, ArrowUpRight, Layers, ShieldCheck } from 'lucide-react';
import { CATEGORY_LABELS, UI_COPY } from '../data/translations';
import { MODPACKS_CATALOG } from '../data/modpacksCatalog';
import { Lang, ModEntry } from '../types/modpack';
import { ModDetailImages, ModIcon } from './ModVisuals';

interface ModDetailModalProps {
  mod: ModEntry | null;
  lang: Lang;
  onClose: () => void;
  onSelectModpack: (packId: string) => void;
}

export const ModDetailModal: React.FC<ModDetailModalProps> = ({
  mod,
  lang,
  onClose,
  onSelectModpack,
}) => {
  const t = UI_COPY[lang];

  useEffect(() => {
    if (!mod) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mod, onClose]);

  if (!mod) return null;

  const packsUsingMod = MODPACKS_CATALOG.filter((p) =>
    p.includedModIds.includes(mod.id)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mod-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#111722]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="flex min-w-0 items-start gap-3.5">
            <ModIcon mod={mod} size="lg" className="mt-0.5" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {CATEGORY_LABELS[mod.category][lang]} · {mod.loaders.join(' / ')} ·{' '}
                {mod.side}
              </p>
              <h2
                id="mod-modal-title"
                className="font-display mt-1 text-2xl font-bold text-slate-900 dark:text-white"
              >
                {mod.name}
              </h2>
              <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                by {mod.author}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-6">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
            {mod.summary[lang]}
          </p>

          <ModDetailImages mod={mod} lang={lang} />

          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Layers className="h-4 w-4 text-emerald-500" />
              <span>{t.keyFeaturesLabel}</span>
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {mod.keyFeatures[lang].map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>{t.whyIncludedLabel}</span>
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {mod.whyIncluded[lang]}
            </p>
          </div>

          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              {t.otherPacksLabel} ({packsUsingMod.length})
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {packsUsingMod.map((pack) => (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectModpack(pack.id);
                  }}
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-left transition-colors hover:border-emerald-500/60 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-emerald-500/50 dark:hover:bg-slate-800/60"
                >
                  <div className="min-w-0 pr-2">
                    <div className="truncate text-sm font-medium text-slate-900 dark:text-white">
                      {pack.name}
                    </div>
                    <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {pack.mcVersion} · {pack.loader}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
