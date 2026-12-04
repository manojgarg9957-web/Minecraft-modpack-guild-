import React from 'react';
import { UI_COPY } from '../data/translations';
import { Lang } from '../types/modpack';

export type ActiveTab = 'modpacks' | 'mods' | 'compare' | 'live';

interface TopBarProps {
  lang: Lang;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onExploreCta: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  lang,
  activeTab,
  onSelectTab,
  onExploreCta,
}) => {
  const t = UI_COPY[lang];

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'modpacks', label: t.navModpacks },
    { id: 'mods', label: t.navMods },
    { id: 'compare', label: t.navCompare },
    { id: 'live', label: t.navLive },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B0F15]/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element brand wordmark */}
        <button
          type="button"
          onClick={() => {
            onSelectTab('modpacks');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display cursor-pointer text-xl font-bold tracking-tight text-slate-900 transition-colors hover:text-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500 dark:text-white dark:hover:text-emerald-400 whitespace-nowrap shrink-0"
        >
          {t.brand}
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`cursor-pointer border-b-2 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-emerald-500 text-slate-900 dark:text-white'
                    : 'border-transparent text-slate-600 hover:border-slate-400 hover:text-slate-900 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onExploreCta}
            className="cursor-pointer rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 whitespace-nowrap shrink-0"
          >
            {t.navCta}
          </button>
        </div>
      </div>
    </header>
  );
};
