import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Globe,
  Laptop,
  Moon,
  Search,
  Sun,
  XCircle,
} from 'lucide-react';
import { ComparePacksView } from './components/ComparePacksView';
import { FaqSection } from './components/FaqSection';
import { LegalInfoView, LegalSection } from './components/LegalInfoView';
import { ModDetailModal } from './components/ModDetailModal';
import { ModDirectoryView } from './components/ModDirectoryView';
import { ModpackDetailView } from './components/ModpackDetailView';
import { PackArtwork } from './components/PackEmblem';
import { PcCompatibilityModal } from './components/PcCompatibilityModal';
import { CopyIpButton } from './components/PublicServerList';
import { ModrinthLiveView } from './components/ModrinthLiveView';
import { ActiveTab, TopBar } from './components/TopBar';
import { MODS_CATALOG } from './data/modsCatalog';
import { HERO_IMAGE_PATH, MODPACKS_CATALOG } from './data/modpacksCatalog';
import { getPublicServersForPack } from './data/publicServers';
import {
  DIFFICULTY_LABELS,
  GENRE_LABELS,
  UI_COPY,
} from './data/translations';
import {
  Lang,
  ModEntry,
  ModLoader,
  ModpackEntry,
  PackGenre,
  PackPlatform,
} from './types/modpack';
import { evaluatePackForPc, PcSpecs } from './utils/pcCompatibility';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [isDark, setIsDark] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>('modpacks');
  const [selectedPackId, setSelectedPackId] = useState<string | null>(null);
  const [inspectedMod, setInspectedMod] = useState<ModEntry | null>(null);

  const [packQuery, setPackQuery] = useState('');
  const [genreFilter, setGenreFilter] = useState<PackGenre | 'all'>('all');
  const [platformFilter, setPlatformFilter] = useState<PackPlatform | 'all'>('all');
  const [loaderFilter, setLoaderFilter] = useState<ModLoader | 'all'>('all');
  const [versionFilter, setVersionFilter] = useState<string>('all');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [pcModalOpen, setPcModalOpen] = useState(false);
  const [savedPcSpecs, setSavedPcSpecs] = useState<PcSpecs | null>(null);
  const [onlyCompatible, setOnlyCompatible] = useState(false);
  const [onlyWithServers, setOnlyWithServers] = useState(false);
  const [legalSection, setLegalSection] = useState<LegalSection | null>(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'about') return 'about';
    if (hash === 'faq') return 'faq';
    if (hash === 'contact') return 'contact';
    if (hash === 'privacy-policy' || hash === 'privacy') return 'privacy';
    if (hash === 'disclaimer') return 'disclaimer';
    return null;
  });

  const catalogRef = useRef<HTMLDivElement>(null);
  const t = UI_COPY[lang];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.lang = lang;
  }, [isDark, lang]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'about') setLegalSection('about');
      else if (hash === 'faq') setLegalSection('faq');
      else if (hash === 'contact') setLegalSection('contact');
      else if (hash === 'privacy-policy' || hash === 'privacy')
        setLegalSection('privacy');
      else if (hash === 'disclaimer') setLegalSection('disclaimer');
      else setLegalSection(null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const modNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    MODS_CATALOG.forEach((m) => {
      map[m.id] = m.name;
    });
    return map;
  }, []);

  const uniqueVersions = useMemo(() => {
    const set = new Set(MODPACKS_CATALOG.map((p) => p.mcVersion));
    return Array.from(set).sort((a, b) => {
      const pa = a.split('.').map(Number);
      const pb = b.split('.').map(Number);
      for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
        const diff = (pb[i] ?? 0) - (pa[i] ?? 0);
        if (diff !== 0) return diff;
      }
      return 0;
    });
  }, []);

  const filteredModpacks = useMemo(() => {
    const q = packQuery.trim().toLowerCase();
    return MODPACKS_CATALOG.filter((pack) => {
      if (genreFilter !== 'all' && pack.genre !== genreFilter) return false;
      if (platformFilter !== 'all' && !pack.platforms.includes(platformFilter))
        return false;
      if (loaderFilter !== 'all' && pack.loader !== loaderFilter) return false;
      if (versionFilter !== 'all' && pack.mcVersion !== versionFilter)
        return false;
      if (onlyCompatible && savedPcSpecs) {
        const res = evaluatePackForPc(pack, savedPcSpecs, lang);
        if (res.verdict === 'incompatible') return false;
      }
      const packServers = getPublicServersForPack(pack.id);
      if (onlyWithServers && packServers.length === 0) return false;
      if (!q) return true;

      const matchesPackText =
        pack.name.toLowerCase().includes(q) ||
        pack.author.toLowerCase().includes(q) ||
        pack.tagline[lang].toLowerCase().includes(q) ||
        pack.tagline.en.toLowerCase().includes(q) ||
        pack.description[lang].toLowerCase().includes(q);

      const matchesIncludedMod = pack.includedModIds.some((modId) =>
        (modNameMap[modId] ?? '').toLowerCase().includes(q)
      );

      const matchesRosterMod = pack.installedModsRoster.some((name) =>
        name.toLowerCase().includes(q)
      );

      const matchesExtraNotes = pack.extraModNotes[lang].some((n) =>
        n.toLowerCase().includes(q)
      );

      const matchesServer = packServers.some(
        (srv) =>
          srv.ip.toLowerCase().includes(q) || srv.name.toLowerCase().includes(q)
      );

      return (
        matchesPackText ||
        matchesIncludedMod ||
        matchesRosterMod ||
        matchesExtraNotes ||
        matchesServer
      );
    });
  }, [
    packQuery,
    genreFilter,
    platformFilter,
    loaderFilter,
    versionFilter,
    onlyCompatible,
    onlyWithServers,
    savedPcSpecs,
    lang,
    modNameMap,
  ]);

  const selectedPack: ModpackEntry | null = useMemo(() => {
    if (!selectedPackId) return null;
    return MODPACKS_CATALOG.find((p) => p.id === selectedPackId) ?? null;
  }, [selectedPackId]);

  const clearLegalHash = () => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
  };

  const handleSelectTab = (tab: ActiveTab) => {
    setLegalSection(null);
    clearLegalHash();
    setActiveTab(tab);
    if (tab !== 'modpacks') {
      setSelectedPackId(null);
    }
  };

  const handleOpenPack = (packId: string) => {
    setLegalSection(null);
    clearLegalHash();
    setActiveTab('modpacks');
    setSelectedPackId(packId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLegal = (section: LegalSection) => {
    const hashMap: Record<LegalSection, string> = {
      about: '#about',
      faq: '#faq',
      contact: '#contact',
      privacy: '#privacy-policy',
      disclaimer: '#disclaimer',
    };
    setLegalSection(section);
    setSelectedPackId(null);
    window.history.replaceState(null, '', hashMap[section]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToCatalog = () => {
    setLegalSection(null);
    clearLegalHash();
    setActiveTab('modpacks');
    setSelectedPackId(null);
    setTimeout(() => {
      catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const genres = Object.keys(GENRE_LABELS) as PackGenre[];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#0B0F15] dark:text-slate-100">
      <TopBar
        lang={lang}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onExploreCta={scrollToCatalog}
      />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero Section (visible on main Modpacks list) */}
        {!legalSection && activeTab === 'modpacks' && !selectedPack && (
          <section className="mb-10 space-y-6">
            <div className="grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111722] lg:grid-cols-12 lg:p-8">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-semibold tracking-wide text-emerald-600 dark:text-emerald-400">
                  {t.heroKicker}
                </p>
                <h1
                  style={{ textWrap: 'balance' }}
                  className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.6rem]"
                >
                  {t.heroTitle}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.heroSubtitle}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={scrollToCatalog}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0"
                  >
                    <span>{t.heroPrimaryBtn}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPcModalOpen(true)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    <Laptop className="h-4 w-4 text-emerald-500" />
                    <span>
                      {lang === 'hi'
                        ? 'अपना PC चेक करें'
                        : 'Check PC Compatibility'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectTab('live')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    <span>{t.heroSecondaryBtn}</span>
                  </button>
                </div>
              </div>

              <div className="relative min-h-[240px] overflow-hidden rounded-xl bg-slate-900 lg:col-span-6">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Minecraft Java voxel landscape with floating castle, waterwheel, and terraced hills"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 p-8 text-center">
                    <span className="font-display text-2xl font-bold text-emerald-400">
                      CraftAtlas
                    </span>
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* 4-column KPI strip directly below Hero */}
            <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111722] sm:grid-cols-4">
              <div>
                <div className="font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {MODPACKS_CATALOG.length}
                </div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.statPacksLabel}
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {MODS_CATALOG.length}+
                </div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.statModsLabel}
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  Forge / NeoForge / Fabric
                </div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.statLoadersLabel}
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                  1.7.10 – 1.21.1
                </div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.statVersionsLabel}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Workspace Toolbar: Language Switcher, Theme Switcher, and Mobile Tabs */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          {/* Mobile Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 md:hidden">
            {(
              [
                { id: 'modpacks', label: t.navModpacks },
                { id: 'mods', label: t.navMods },
                { id: 'compare', label: t.navCompare },
                { id: 'live', label: t.navLive },
              ] as { id: ActiveTab; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                  activeTab === item.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-200/70 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden text-xs font-medium text-slate-500 dark:text-slate-400 md:block">
            Minecraft Java Edition · Forge · NeoForge · Fabric
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* PC Compatibility Checker Button */}
            <button
              type="button"
              onClick={() => setPcModalOpen(true)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                savedPcSpecs
                  ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#111722] dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <Laptop className="h-3.5 w-3.5 text-emerald-500" />
              <span>
                {savedPcSpecs
                  ? `PC: ${savedPcSpecs.ramGb} GB · ${savedPcSpecs.storageType.toUpperCase()}`
                  : lang === 'hi'
                  ? 'अपना PC चेक करें'
                  : 'Check My PC'}
              </span>
            </button>

            {/* Bilingual Hindi / English Segmented Control */}
            <div
              role="group"
              aria-label="Language Selector"
              className="flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-[#111722]"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'hi'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                हिन्दी
              </button>
            </div>

            {/* Dark / Light Theme Toggle */}
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? t.themeLight : t.themeDark}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-[#111722] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span>{t.themeLight}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-slate-600" />
                  <span>{t.themeDark}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Route Views */}
        {legalSection ? (
          <LegalInfoView
            lang={lang}
            section={legalSection}
            onSelectSection={handleOpenLegal}
            onBack={() => handleSelectTab('modpacks')}
          />
        ) : (
          <>
            {activeTab === 'modpacks' && selectedPack && (
              <ModpackDetailView
                pack={selectedPack}
                lang={lang}
                savedPcSpecs={savedPcSpecs}
                onOpenPcChecker={() => setPcModalOpen(true)}
                onBack={() => setSelectedPackId(null)}
                onInspectMod={(mod) => setInspectedMod(mod)}
              />
            )}

            {activeTab === 'modpacks' && !selectedPack && (
          <section ref={catalogRef} className="space-y-6">
            {/* Search & Dropdown Filters */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={packQuery}
                  onChange={(e) => setPackQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#111722] dark:text-white"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label={t.allLoaders}
                  value={loaderFilter}
                  onChange={(e) =>
                    setLoaderFilter(e.target.value as ModLoader | 'all')
                  }
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#111722] dark:text-white"
                >
                  <option value="all">{t.allLoaders}</option>
                  <option value="Forge">Forge</option>
                  <option value="NeoForge">NeoForge</option>
                  <option value="Fabric">Fabric</option>
                </select>

                <select
                  aria-label={t.allVersions}
                  value={versionFilter}
                  onChange={(e) => setVersionFilter(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#111722] dark:text-white"
                >
                  <option value="all">{t.allVersions}</option>
                  {uniqueVersions.map((ver) => (
                    <option key={ver} value={ver}>
                      Java {ver}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Platform Filter Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    {
                      id: 'all',
                      label: lang === 'hi' ? 'सभी प्लेटफ़ॉर्म' : 'All Platforms',
                    },
                    { id: 'CurseForge', label: 'CurseForge' },
                    { id: 'Modrinth', label: 'Modrinth' },
                    { id: 'FTB', label: 'FTB' },
                  ] as { id: PackPlatform | 'all'; label: string }[]
                ).map((plat) => (
                  <button
                    key={plat.id}
                    type="button"
                    onClick={() => setPlatformFilter(plat.id)}
                    className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      platformFilter === plat.id
                        ? 'bg-emerald-600 text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#111722] dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {plat.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleSelectTab('live')}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
              >
                <span>
                  {lang === 'hi'
                    ? 'CurseForge व Modrinth पर सभी मॉडपैक्स लाइव खोजें'
                    : 'Search every CurseForge & Modrinth pack live'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Interactive Genre Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setGenreFilter('all')}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  genreFilter === 'all'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-200/70 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {t.allGenres} ({MODPACKS_CATALOG.length})
              </button>
              {genres.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  onClick={() => setGenreFilter(genre)}
                  className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    genreFilter === genre
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200/70 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {GENRE_LABELS[genre][lang]}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setOnlyWithServers((prev) => !prev)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  onlyWithServers
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Globe
                  className={`h-3.5 w-3.5 ${
                    onlyWithServers ? 'text-white' : 'text-emerald-500'
                  }`}
                />
                <span>
                  {lang === 'hi'
                    ? 'मल्टीप्लेयर सर्वर IPs'
                    : 'Public Server IPs'}
                </span>
              </button>
              {savedPcSpecs && (
                <button
                  type="button"
                  onClick={() => setOnlyCompatible((prev) => !prev)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    onlyCompatible
                      ? 'bg-emerald-600 text-white'
                      : 'border border-emerald-500/50 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-300'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'hi'
                      ? 'मेरे PC पर चलने वाले'
                      : 'Compatible with My PC'}
                  </span>
                </button>
              )}
            </div>

            {/* Modpacks Grid */}
            {filteredModpacks.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white py-16 text-center dark:border-slate-800 dark:bg-[#111722]">
                <p className="text-base font-semibold text-slate-900 dark:text-white">
                  {t.noResultsTitle}
                </p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {t.noResultsSubtitle}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setPackQuery('');
                      setGenreFilter('all');
                      setPlatformFilter('all');
                      setLoaderFilter('all');
                      setVersionFilter('all');
                      setOnlyCompatible(false);
                      setOnlyWithServers(false);
                    }}
                    className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {t.clearFilters}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectTab('live')}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                  >
                    <span>
                      {lang === 'hi'
                        ? 'CurseForge लाइव में खोजें'
                        : 'Search All CurseForge Packs Live'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredModpacks.map((pack) => {
                  const previewMods = pack.includedModIds
                    .slice(0, 6)
                    .map((id) => modNameMap[id])
                    .filter(Boolean);
                  const packServers = getPublicServersForPack(pack.id);
                  const primaryServer = packServers[0];

                  return (
                    <article
                      key={pack.id}
                      onClick={() => handleOpenPack(pack.id)}
                      className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-emerald-500/60 dark:border-slate-800 dark:bg-[#111722] dark:hover:border-emerald-500/50"
                    >
                      <div>
                        <PackArtwork pack={pack} />

                        <div className="p-5">
                          {/* Zero-pill unboxed metadata */}
                          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            {GENRE_LABELS[pack.genre][lang]} ·{' '}
                            {DIFFICULTY_LABELS[pack.difficulty][lang]} ·{' '}
                            {pack.platforms.join(' / ')}
                          </p>

                          <h2 className="font-display mt-1.5 text-xl font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                            {pack.name}
                          </h2>

                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {pack.tagline[lang]}
                          </p>

                          <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                            <span className="font-semibold text-slate-700 dark:text-slate-300">
                              {lang === 'hi' ? 'शामिल मॉड्स: ' : 'Installed mods: '}
                            </span>
                            {previewMods.join(', ')}
                            {pack.totalMods > previewMods.length &&
                              ` +${pack.totalMods - previewMods.length}`}
                          </p>

                          {savedPcSpecs &&
                            (() => {
                              const evalRes = evaluatePackForPc(
                                pack,
                                savedPcSpecs,
                                lang
                              );
                              const Icon =
                                evalRes.verdict === 'smooth'
                                  ? CheckCircle2
                                  : evalRes.verdict === 'playable'
                                  ? AlertTriangle
                                  : XCircle;
                              const colorCls =
                                evalRes.verdict === 'smooth'
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : evalRes.verdict === 'playable'
                                  ? 'text-amber-600 dark:text-amber-400'
                                  : 'text-rose-600 dark:text-rose-400';
                              const label =
                                evalRes.verdict === 'smooth'
                                  ? lang === 'hi'
                                    ? 'PC पर आराम से चलेगा'
                                    : 'Smooth on Your PC'
                                  : evalRes.verdict === 'playable'
                                  ? lang === 'hi'
                                    ? 'हल्की सेटिंग्स पर चलेगा'
                                    : 'Playable with Tweaks'
                                  : lang === 'hi'
                                  ? 'PC के लिए भारी है'
                                  : 'Too Heavy for PC';
                              return (
                                <p
                                  className={`mt-2.5 flex items-center gap-1.5 text-xs font-semibold ${colorCls}`}
                                >
                                  <Icon className="h-3.5 w-3.5 shrink-0" />
                                  <span>
                                    {label} · {evalRes.recommendedAllocationGb} GB JVM
                                  </span>
                                </p>
                              );
                            })()}
                        </div>
                      </div>

                      <div>
                        {primaryServer && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center justify-between gap-2 border-t border-slate-200 px-5 py-2.5 dark:border-slate-800"
                          >
                            <div className="flex min-w-0 items-center gap-1.5">
                              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0">
                                {lang === 'hi' ? 'सर्वर IP' : 'Server'}
                                {packServers.length > 1
                                  ? ` (${packServers.length})`
                                  : ''}
                                :
                              </span>
                              <code className="select-all truncate font-mono text-xs font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                                {primaryServer.ip}
                              </code>
                            </div>
                            <CopyIpButton
                              ip={primaryServer.ip}
                              lang={lang}
                              compact
                            />
                          </div>
                        )}

                        <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3.5 text-xs dark:border-slate-800">
                          <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                            {pack.totalMods}+ {t.modsCountSuffix} ·{' '}
                            {pack.ramRecommendedGb} GB RAM
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                            <span>{t.viewModList}</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Home View FAQ Section */}
            <FaqSection
              lang={lang}
              id="home-faq"
              onOpenContact={() => handleOpenLegal('contact')}
            />
          </section>
        )}

            {activeTab === 'mods' && (
              <ModDirectoryView
                lang={lang}
                onInspectMod={(mod) => setInspectedMod(mod)}
              />
            )}

            {activeTab === 'compare' && (
              <ComparePacksView
                lang={lang}
                onInspectMod={(mod) => setInspectedMod(mod)}
              />
            )}

            {activeTab === 'live' && <ModrinthLiveView lang={lang} />}
          </>
        )}
      </main>

      <footer className="mt-16 border-t border-slate-200 bg-white/60 py-12 dark:border-slate-800 dark:bg-[#0D121A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            {/* About & Disclaimer Summary */}
            <div className="space-y-3 md:col-span-6">
              <div className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {t.brand}
              </div>
              <p className="max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'hi'
                  ? 'CraftAtlas Minecraft Java Edition खिलाड़ियों के लिए एक स्वतंत्र मॉडपैक विश्वकोश है — यहाँ आप CurseForge व Modrinth मॉडपैक्स के अंदर शामिल सभी मॉड्स, RAM आवश्यकता और PC कम्पैटिबिलिटी देख सकते हैं।'
                  : 'CraftAtlas is an independent Minecraft Java Edition modpack encyclopedia providing full installed mod lists, progression guides, PC hardware checks, and live CurseForge & Modrinth inspection.'}
              </p>
              <p className="max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-500">
                {lang === 'hi'
                  ? 'अस्वीकरण: यह Mojang AB, Microsoft, CurseForge या Modrinth से संबद्ध आधिकारिक उत्पाद नहीं है।'
                  : 'Disclaimer: CraftAtlas is not an official Minecraft product and is not affiliated with Mojang AB, Microsoft, CurseForge, or Modrinth.'}
              </p>
            </div>

            {/* Explore Links */}
            <div className="space-y-3 md:col-span-3">
              <h2 className="text-xs font-semibold text-slate-900 dark:text-white">
                {lang === 'hi' ? 'एक्सप्लोर करें' : 'Explore'}
              </h2>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => handleSelectTab('modpacks')}
                    className="cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    {t.navModpacks}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSelectTab('mods')}
                    className="cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    {t.navMods}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSelectTab('compare')}
                    className="cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    {t.navCompare}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSelectTab('live')}
                    className="cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    {t.navLive}
                  </button>
                </li>
              </ul>
            </div>

            {/* Site Info & Legal Pages */}
            <div className="space-y-3 md:col-span-3">
              <h2 className="text-xs font-semibold text-slate-900 dark:text-white">
                {lang === 'hi' ? 'जानकारी व नीतियां' : 'Company & Legal'}
              </h2>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenLegal('about')}
                    className="cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    {lang === 'hi' ? 'About Us (हमारे बारे में)' : 'About Us'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenLegal('faq')}
                    className="cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    {lang === 'hi' ? 'FAQ (सामान्य प्रश्न)' : 'FAQ'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenLegal('contact')}
                    className="cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    {lang === 'hi' ? 'Contact Us (संपर्क करें)' : 'Contact Us'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenLegal('privacy')}
                    className="cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    {lang === 'hi'
                      ? 'Privacy Policy (गोपनीयता नीति)'
                      : 'Privacy Policy'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenLegal('disclaimer')}
                    className="cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    {lang === 'hi' ? 'Disclaimer (अस्वीकरण)' : 'Disclaimer'}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {t.footerNote}</p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => handleOpenLegal('about')}
                className="cursor-pointer hover:text-slate-900 dark:hover:text-white"
              >
                About Us
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleOpenLegal('faq')}
                className="cursor-pointer hover:text-slate-900 dark:hover:text-white"
              >
                FAQ
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleOpenLegal('contact')}
                className="cursor-pointer hover:text-slate-900 dark:hover:text-white"
              >
                Contact Us
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleOpenLegal('privacy')}
                className="cursor-pointer hover:text-slate-900 dark:hover:text-white"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleOpenLegal('disclaimer')}
                className="cursor-pointer hover:text-slate-900 dark:hover:text-white"
              >
                Disclaimer
              </button>
            </div>
          </div>
        </div>
      </footer>

      <ModDetailModal
        mod={inspectedMod}
        lang={lang}
        onClose={() => setInspectedMod(null)}
        onSelectModpack={handleOpenPack}
      />

      <PcCompatibilityModal
        isOpen={pcModalOpen}
        lang={lang}
        savedSpecs={savedPcSpecs}
        onSaveSpecs={(specs) => setSavedPcSpecs(specs)}
        onClearSpecs={() => {
          setSavedPcSpecs(null);
          setOnlyCompatible(false);
        }}
        onClose={() => setPcModalOpen(false)}
        onSelectPack={handleOpenPack}
      />
    </div>
  );
}
