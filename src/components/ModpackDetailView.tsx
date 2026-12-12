import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Laptop,
  Search,
  XCircle,
} from 'lucide-react';
import { MODS_CATALOG } from '../data/modsCatalog';
import {
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
  GENRE_LABELS,
  UI_COPY,
} from '../data/translations';
import { getPublicServersForPack } from '../data/publicServers';
import { Lang, ModCategory, ModEntry, ModpackEntry } from '../types/modpack';
import { evaluatePackForPc, PcSpecs } from '../utils/pcCompatibility';
import { ModIcon } from './ModVisuals';
import { PackArtwork } from './PackEmblem';
import { PublicServerSection } from './PublicServerList';

interface ModpackDetailViewProps {
  pack: ModpackEntry;
  lang: Lang;
  savedPcSpecs: PcSpecs | null;
  onOpenPcChecker: () => void;
  onBack: () => void;
  onInspectMod: (mod: ModEntry) => void;
}

const CATEGORY_BAR_COLORS: Record<ModCategory, string> = {
  tech: 'bg-emerald-500',
  magic: 'bg-indigo-500',
  adventure: 'bg-amber-500',
  storage: 'bg-cyan-500',
  worldgen: 'bg-teal-500',
  mobs: 'bg-rose-500',
  farming: 'bg-lime-500',
  performance: 'bg-sky-500',
  qol: 'bg-slate-400',
  equipment: 'bg-orange-500',
};

export const ModpackDetailView: React.FC<ModpackDetailViewProps> = ({
  pack,
  lang,
  savedPcSpecs,
  onOpenPcChecker,
  onBack,
  onInspectMod,
}) => {
  const t = UI_COPY[lang];
  const [modSearch, setModSearch] = useState('');
  const [rosterSearch, setRosterSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ModCategory | 'all'>(
    'all'
  );

  const includedMods = useMemo(() => {
    return pack.includedModIds
      .map((id) => MODS_CATALOG.find((m) => m.id === id))
      .filter((m): m is ModEntry => Boolean(m));
  }, [pack]);

  const publicServers = useMemo(
    () => getPublicServersForPack(pack.id),
    [pack.id]
  );

  const availableCategories = useMemo(() => {
    const set = new Set<ModCategory>();
    includedMods.forEach((m) => set.add(m.category));
    return Array.from(set);
  }, [includedMods]);

  const filteredMods = useMemo(() => {
    const q = modSearch.trim().toLowerCase();
    return includedMods.filter((mod) => {
      if (selectedCategory !== 'all' && mod.category !== selectedCategory) {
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
  }, [includedMods, selectedCategory, modSearch, lang]);

  const filteredRoster = useMemo(() => {
    const q = rosterSearch.trim().toLowerCase();
    if (!q) return pack.installedModsRoster;
    return pack.installedModsRoster.filter((name) =>
      name.toLowerCase().includes(q)
    );
  }, [pack.installedModsRoster, rosterSearch]);

  const totalBreakdownCount = useMemo(
    () => pack.categoryBreakdown.reduce((acc, item) => acc + item.count, 0),
    [pack.categoryBreakdown]
  );

  return (
    <div className="space-y-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{t.backToAll}</span>
      </button>

      {/* Pack Header Split */}
      <section className="grid grid-cols-1 items-stretch gap-8 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111722] lg:grid-cols-12">
        <div className="overflow-hidden rounded-lg lg:col-span-5">
          <PackArtwork
            pack={pack}
            className="h-full min-h-[220px] w-full lg:h-full"
          />
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {GENRE_LABELS[pack.genre][lang]} ·{' '}
                {DIFFICULTY_LABELS[pack.difficulty][lang]} ·{' '}
                {pack.platforms.join(' / ')} · by {pack.author}
              </p>
              {pack.curseforgeSlug && (
                <a
                  href={`https://www.curseforge.com/minecraft/modpacks/${pack.curseforgeSlug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                >
                  <span>
                    {lang === 'hi' ? 'CurseForge पर देखें' : 'View on CurseForge'}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {pack.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {pack.description[lang]}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-5 dark:border-slate-800 sm:grid-cols-4">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Java / Loader
              </div>
              <div className="font-mono mt-1 text-base font-semibold text-slate-900 dark:text-white tabular-nums">
                {pack.mcVersion} · {pack.loader}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {t.modsCountSuffix}
              </div>
              <div className="font-mono mt-1 text-base font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {pack.totalMods}+
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {t.ramRecommended}
              </div>
              <div className="font-mono mt-1 text-base font-semibold text-slate-900 dark:text-white tabular-nums">
                {pack.ramMinGb}–{pack.ramRecommendedGb} GB
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {t.liveDownloads}
              </div>
              <div className="font-mono mt-1 text-base font-semibold text-slate-900 dark:text-white tabular-nums">
                {pack.downloads}
              </div>
            </div>
          </div>

          {/* PC Hardware Compatibility Row */}
          {(() => {
            if (!savedPcSpecs) {
              return (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'hi'
                      ? 'जांचें कि यह मॉडपैक आपके PC पर कैसा चलेगा'
                      : 'Check how smoothly this modpack runs on your PC hardware'}
                  </span>
                  <button
                    type="button"
                    onClick={onOpenPcChecker}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Laptop className="h-3.5 w-3.5 text-emerald-500" />
                    <span>
                      {lang === 'hi' ? 'अपना PC चेक करें' : 'Check My PC'}
                    </span>
                  </button>
                </div>
              );
            }

            const evalResult = evaluatePackForPc(pack, savedPcSpecs, lang);
            const StatusIcon =
              evalResult.verdict === 'smooth'
                ? CheckCircle2
                : evalResult.verdict === 'playable'
                ? AlertTriangle
                : XCircle;
            const statusTone =
              evalResult.verdict === 'smooth'
                ? 'text-emerald-600 dark:text-emerald-400'
                : evalResult.verdict === 'playable'
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-rose-600 dark:text-rose-400';
            const statusText =
              evalResult.verdict === 'smooth'
                ? lang === 'hi'
                  ? 'आपके PC पर आराम से चलेगा'
                  : 'Runs Smoothly on Your PC'
                : evalResult.verdict === 'playable'
                ? lang === 'hi'
                  ? 'सेटिंग्स कम करके खेलने योग्य'
                  : 'Playable with Tweaks'
                : lang === 'hi'
                ? 'आपके PC के लिए बहुत भारी'
                : 'Too Heavy for Your PC';

            return (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                <div className="space-y-0.5">
                  <div className={`flex items-center gap-1.5 text-xs font-semibold ${statusTone}`}>
                    <StatusIcon className="h-4 w-4" />
                    <span>
                      {statusText} · JVM: {evalResult.recommendedAllocationGb} GB
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {evalResult.reasons[0]} {evalResult.tips[0] ?? ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenPcChecker}
                  className="cursor-pointer text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400 shrink-0"
                >
                  {lang === 'hi' ? 'स्पेक्स बदलें' : 'Edit PC Specs'}
                </button>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Public Multiplayer Server IPs with Copy-to-Clipboard */}
      <PublicServerSection
        packName={pack.name}
        mcVersion={pack.mcVersion}
        servers={publicServers}
        lang={lang}
      />

      {/* Included Core Mods Table (immediately accessible!) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111722]">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-slate-800 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {t.includedModsTitle} ({filteredMods.length})
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t.inspectModHint}
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={modSearch}
              onChange={(e) => setModSearch(e.target.value)}
              placeholder={t.filterModsPlaceholder}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
            />
          </div>
        </div>

        {/* Interactive category filter buttons */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {t.allCategories}
          </button>
          {availableCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {CATEGORY_LABELS[cat][lang]}
            </button>
          ))}
        </div>

        {filteredMods.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              {t.noResultsTitle}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t.noResultsSubtitle}
            </p>
            <button
              type="button"
              onClick={() => {
                setModSearch('');
                setSelectedCategory('all');
              }}
              className="mt-4 cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {t.clearFilters}
            </button>
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-3 pr-4">{t.modTableName}</th>
                  <th className="py-3 pr-4">{t.modTableCategory}</th>
                  <th className="py-3 pr-4">{t.modTableSide}</th>
                  <th className="py-3 pr-4">{t.modTableDetails}</th>
                  <th className="py-3 text-right" aria-label="Action" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredMods.map((mod) => (
                  <tr
                    key={mod.id}
                    onClick={() => onInspectMod(mod)}
                    className="group cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="py-3.5 pr-4 align-top">
                      <div className="flex items-start gap-3">
                        <ModIcon mod={mod} size="sm" className="mt-0.5" />
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                            {mod.name}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {mod.author}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 align-top text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {CATEGORY_LABELS[mod.category][lang]}
                    </td>
                    <td className="py-3.5 pr-4 align-top font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {mod.side}
                    </td>
                    <td className="py-3.5 pr-4 align-top text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {mod.summary[lang]}
                    </td>
                    <td className="py-3.5 align-top text-right">
                      <ChevronRight className="inline-block h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-500" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Complete Installed Mods Roster */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111722]">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 dark:border-slate-800 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              {t.installedModsRosterTitle} ({filteredRoster.length})
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t.installedModsRosterSubtitle}
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={rosterSearch}
              onChange={(e) => setRosterSearch(e.target.value)}
              placeholder={t.rosterSearchPlaceholder}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 divide-y divide-slate-200 dark:divide-slate-800 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
          {filteredRoster.map((modName, idx) => (
            <div
              key={`${modName}-${idx}`}
              className="flex items-center justify-between py-2.5 text-sm"
            >
              <span className="font-medium text-slate-800 dark:text-slate-200">
                {modName}
              </span>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Category Breakdown + Progression Guide */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111722] lg:col-span-5">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {t.modBreakdownTitle}
          </h2>
          <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            {pack.categoryBreakdown.map((slice) => {
              const pct = (slice.count / totalBreakdownCount) * 100;
              return (
                <div
                  key={slice.category}
                  style={{ width: `${pct}%` }}
                  className={CATEGORY_BAR_COLORS[slice.category]}
                  title={`${CATEGORY_LABELS[slice.category][lang]}: ${slice.count}`}
                />
              );
            })}
          </div>
          <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
            {pack.categoryBreakdown.map((slice) => (
              <div
                key={slice.category}
                className="flex items-center justify-between py-2.5 text-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2.5 w-2.5 rounded-sm ${CATEGORY_BAR_COLORS[slice.category]}`}
                    aria-hidden="true"
                  />
                  <span className="text-slate-700 dark:text-slate-300">
                    {CATEGORY_LABELS[slice.category][lang]}
                  </span>
                </div>
                <span className="font-mono text-xs font-medium text-slate-900 dark:text-slate-100 tabular-nums">
                  {slice.count}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111722] lg:col-span-7">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {t.progressionTitle}
          </h2>
          <ol className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
            {pack.progressionGuide[lang].map((step, index) => (
              <li
                key={index}
                className="flex items-start gap-4 py-3.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
              >
                <span className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0">
                  0{index + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Additional Pack-Specific Notes */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111722]">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          {t.extraModsTitle}
        </h2>
        <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
          {pack.extraModNotes[lang].map((note, idx) => (
            <li
              key={idx}
              className="py-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
            >
              {note}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
