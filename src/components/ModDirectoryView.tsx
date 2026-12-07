import React, { useMemo, useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import { MODS_CATALOG } from '../data/modsCatalog';
import { MODPACKS_CATALOG } from '../data/modpacksCatalog';
import { getModVisualAssets } from '../data/modMedia';
import { CATEGORY_LABELS, UI_COPY } from '../data/translations';
import { Lang, ModCategory, ModEntry, ModLoader } from '../types/modpack';
import { ModIcon, ModVisualFrame } from './ModVisuals';

interface ModDirectoryViewProps {
  lang: Lang;
  onInspectMod: (mod: ModEntry) => void;
}

export const ModDirectoryView: React.FC<ModDirectoryViewProps> = ({
  lang,
  onInspectMod,
}) => {
  const t = UI_COPY[lang];
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ModCategory | 'all'>(
    'all'
  );
  const [loaderFilter, setLoaderFilter] = useState<ModLoader | 'all'>('all');

  const packCountByMod = useMemo(() => {
    const map: Record<string, number> = {};
    MODS_CATALOG.forEach((mod) => {
      map[mod.id] = MODPACKS_CATALOG.filter((p) =>
        p.includedModIds.includes(mod.id)
      ).length;
    });
    return map;
  }, []);

  const filteredMods = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MODS_CATALOG.filter((mod) => {
      if (categoryFilter !== 'all' && mod.category !== categoryFilter) {
        return false;
      }
      if (loaderFilter !== 'all' && !mod.loaders.includes(loaderFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        mod.name.toLowerCase().includes(q) ||
        mod.author.toLowerCase().includes(q) ||
        mod.summary[lang].toLowerCase().includes(q) ||
        mod.summary.en.toLowerCase().includes(q)
      );
    });
  }, [query, categoryFilter, loaderFilter, lang]);

  const categories = Object.keys(CATEGORY_LABELS) as ModCategory[];

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            {t.modExplorerTitle}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            {t.modExplorerSubtitle}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.filterModsPlaceholder}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#111722] dark:text-white"
            />
          </div>

          <select
            aria-label={t.allLoaders}
            value={loaderFilter}
            onChange={(e) =>
              setLoaderFilter(e.target.value as ModLoader | 'all')
            }
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#111722] dark:text-white"
          >
            <option value="all">{t.allLoaders}</option>
            <option value="Forge">Forge</option>
            <option value="NeoForge">NeoForge</option>
            <option value="Fabric">Fabric</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setCategoryFilter('all')}
          className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            categoryFilter === 'all'
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-200/70 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          {t.allCategories} ({MODS_CATALOG.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              categoryFilter === cat
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200/70 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {CATEGORY_LABELS[cat][lang]}
          </button>
        ))}
      </div>

      {filteredMods.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white py-14 text-center dark:border-slate-800 dark:bg-[#111722]">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            {t.noResultsTitle}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.noResultsSubtitle}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategoryFilter('all');
              setLoaderFilter('all');
            }}
            className="mt-4 cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {t.clearFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredMods.map((mod) => {
            const { primaryVisual } = getModVisualAssets(mod);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onInspectMod(mod)}
                className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-colors hover:border-emerald-500/60 dark:border-slate-800 dark:bg-[#111722] dark:hover:border-emerald-500/50"
              >
                <div className="w-full">
                  <ModVisualFrame
                    mod={mod}
                    asset={primaryVisual}
                    alt={`${mod.name} Minecraft mod preview`}
                    caption={`${CATEGORY_LABELS[mod.category][lang]} · ${mod.side}`}
                    aspectClass="aspect-[16/9]"
                  />

                  <div className="p-5 pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <ModIcon mod={mod} size="md" />
                        <div className="min-w-0">
                          <h2 className="font-display truncate text-lg font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                            {mod.name}
                          </h2>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            by {mod.author}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-500 shrink-0" />
                    </div>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {mod.summary[lang]}
                    </p>
                  </div>
                </div>

                <div className="mx-5 mt-4 flex items-center justify-between border-t border-slate-200 py-3.5 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <span className="truncate">{mod.loaders.join(' / ')}</span>
                  <span className="tabular-nums shrink-0">
                    {packCountByMod[mod.id]} {t.navModpacks}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};
