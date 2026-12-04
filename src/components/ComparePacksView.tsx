import React, { useMemo, useState } from 'react';
import { MODS_CATALOG } from '../data/modsCatalog';
import { MODPACKS_CATALOG } from '../data/modpacksCatalog';
import {
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
  UI_COPY,
} from '../data/translations';
import { Lang, ModEntry } from '../types/modpack';

interface ComparePacksViewProps {
  lang: Lang;
  onInspectMod: (mod: ModEntry) => void;
}

export const ComparePacksView: React.FC<ComparePacksViewProps> = ({
  lang,
  onInspectMod,
}) => {
  const t = UI_COPY[lang];
  const [packAId, setPackAId] = useState<string>('atm9');
  const [packBId, setPackBId] = useState<string>('prominence-2');

  const packA =
    MODPACKS_CATALOG.find((p) => p.id === packAId) ?? MODPACKS_CATALOG[0];
  const packB =
    MODPACKS_CATALOG.find((p) => p.id === packBId) ?? MODPACKS_CATALOG[1];

  const comparison = useMemo(() => {
    const setA = new Set(packA.includedModIds);
    const setB = new Set(packB.includedModIds);

    const shared = MODS_CATALOG.filter(
      (m) => setA.has(m.id) && setB.has(m.id)
    );
    const onlyA = MODS_CATALOG.filter(
      (m) => setA.has(m.id) && !setB.has(m.id)
    );
    const onlyB = MODS_CATALOG.filter(
      (m) => !setA.has(m.id) && setB.has(m.id)
    );

    return { shared, onlyA, onlyB };
  }, [packA, packB]);

  return (
    <section className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          {t.compareTitle}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          {t.compareSubtitle}
        </p>
      </div>

      {/* Pack Selectors */}
      <div className="grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111722] md:grid-cols-2">
        <div>
          <label
            htmlFor="compare-pack-a"
            className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
          >
            {t.selectPackA}
          </label>
          <select
            id="compare-pack-a"
            value={packA.id}
            onChange={(e) => setPackAId(e.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
          >
            {MODPACKS_CATALOG.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.mcVersion} · {p.loader})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="compare-pack-b"
            className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
          >
            {t.selectPackB}
          </label>
          <select
            id="compare-pack-b"
            value={packB.id}
            onChange={(e) => setPackBId(e.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
          >
            {MODPACKS_CATALOG.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.mcVersion} · {p.loader})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Side-by-side Spec Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111722]">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <th className="py-3 pr-4">Spec</th>
              <th className="py-3 pr-4 text-slate-900 dark:text-white">
                {packA.name}
              </th>
              <th className="py-3 text-slate-900 dark:text-white">
                {packB.name}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            <tr>
              <td className="py-3 pr-4 text-slate-500 dark:text-slate-400">
                Java / Loader
              </td>
              <td className="font-mono py-3 pr-4 text-slate-900 dark:text-slate-100 tabular-nums">
                {packA.mcVersion} · {packA.loader}
              </td>
              <td className="font-mono py-3 text-slate-900 dark:text-slate-100 tabular-nums">
                {packB.mcVersion} · {packB.loader}
              </td>
            </tr>
            <tr>
              <td className="py-3 pr-4 text-slate-500 dark:text-slate-400">
                {t.modsCountSuffix}
              </td>
              <td className="font-mono py-3 pr-4 font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {packA.totalMods}+
              </td>
              <td className="font-mono py-3 font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {packB.totalMods}+
              </td>
            </tr>
            <tr>
              <td className="py-3 pr-4 text-slate-500 dark:text-slate-400">
                {t.ramRecommended}
              </td>
              <td className="font-mono py-3 pr-4 text-slate-900 dark:text-slate-100 tabular-nums">
                {packA.ramMinGb}–{packA.ramRecommendedGb} GB
              </td>
              <td className="font-mono py-3 text-slate-900 dark:text-slate-100 tabular-nums">
                {packB.ramMinGb}–{packB.ramRecommendedGb} GB
              </td>
            </tr>
            <tr>
              <td className="py-3 pr-4 text-slate-500 dark:text-slate-400">
                Difficulty
              </td>
              <td className="py-3 pr-4 text-slate-900 dark:text-slate-100">
                {DIFFICULTY_LABELS[packA.difficulty][lang]}
              </td>
              <td className="py-3 text-slate-900 dark:text-slate-100">
                {DIFFICULTY_LABELS[packB.difficulty][lang]}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mod Overlap Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111722]">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            {t.sharedModsTitle} ({comparison.shared.length})
          </h2>
          <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
            {comparison.shared.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => onInspectMod(mod)}
                className="flex w-full cursor-pointer items-center justify-between py-2.5 text-left text-sm transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {mod.name}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {CATEGORY_LABELS[mod.category][lang]}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111722]">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            {t.uniqueToA} ({comparison.onlyA.length})
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {packA.name}
          </p>
          <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
            {comparison.onlyA.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => onInspectMod(mod)}
                className="flex w-full cursor-pointer items-center justify-between py-2.5 text-left text-sm transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {mod.name}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {CATEGORY_LABELS[mod.category][lang]}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111722]">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            {t.uniqueToB} ({comparison.onlyB.length})
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {packB.name}
          </p>
          <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
            {comparison.onlyB.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => onInspectMod(mod)}
                className="flex w-full cursor-pointer items-center justify-between py-2.5 text-left text-sm transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {mod.name}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {CATEGORY_LABELS[mod.category][lang]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
