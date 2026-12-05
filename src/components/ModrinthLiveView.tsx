import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { unzipSync, strFromU8 } from 'fflate';
import {
  Box,
  ExternalLink,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { UI_COPY } from '../data/translations';
import {
  CurseForgeModFile,
  CurseForgePackDetail,
  CurseForgeSearchPack,
  CurseForgeVersionDetail,
  Lang,
  ModrinthDependencyProject,
  ModrinthSearchHit,
  ModrinthVersionSummary,
} from '../types/modpack';

interface ModrinthLiveViewProps {
  lang: Lang;
  initialSource?: 'curseforge' | 'modrinth';
}

interface ExtractedModItem {
  key: string;
  filename: string;
  displayName: string;
  projectId: string | null;
  slug: string | null;
  description: string | null;
  categories: string[];
  clientSide: string;
  serverSide: string;
  fileSize: number;
  kind: 'mod' | 'resource';
}

interface ModrinthIndexJson {
  name?: string;
  versionId?: string;
  files?: {
    path: string;
    downloads?: string[];
    env?: {
      client?: string;
      server?: string;
    };
    fileSize?: number;
  }[];
}

const CF_PRESET_QUERIES = [
  'All the Mods',
  'RLCraft',
  'Better MC',
  'DawnCraft',
  'Medieval MC',
  'Fear Nightfall',
  'SkyFactory',
  'Prominence',
  'Pixelmon',
  'Create',
];

const CF_KNOWN_PACKS: { id: number; keywords: string[] }[] = [
  { id: 285109, keywords: ['rlcraft', 'rl craft', 'shivaxi'] },
  { id: 925200, keywords: ['all the mods 10', 'atm10', 'atm 10', 'all the mods'] },
  { id: 715572, keywords: ['all the mods 9', 'atm9', 'atm 9', 'all the mods'] },
  { id: 876781, keywords: ['better mc', 'bmc4', 'better minecraft'] },
  { id: 296062, keywords: ['skyfactory', 'sky factory', 'skyfactory 4', 'sf4'] },
  { id: 829758, keywords: ['dawncraft', 'dawn craft'] },
  { id: 466901, keywords: ['prominence', 'prominence ii', 'prominence 2'] },
  { id: 876851, keywords: ['medieval mc', 'mmc4'] },
  { id: 490660, keywords: ['deceasedcraft', 'zombie'] },
  { id: 887839, keywords: ['fear nightfall', 'horror'] },
  { id: 572778, keywords: ['roguelike', 'rad2', 'rad 2'] },
  { id: 957753, keywords: ['cisco', 'ciscos'] },
  { id: 643605, keywords: ['steampunk', 'steam punk', 'create'] },
  { id: 681792, keywords: ['create astral', 'create', 'astral'] },
  { id: 349129, keywords: ['mc eternal', 'eternal'] },
  { id: 256289, keywords: ['project ozone', 'po3', 'skyblock'] },
  { id: 899572, keywords: ['all of fabric', 'aof7'] },
  { id: 878495, keywords: ['valhelsia'] },
  { id: 268208, keywords: ['sevtech', 'sev tech'] },
  { id: 882461, keywords: ['enigmatica', 'e9e'] },
  { id: 711537, keywords: ['vault hunters'] },
  { id: 389615, keywords: ['pixelmon'] },
  { id: 396246, keywords: ['fabulously optimized', 'fps', 'performance'] },
  { id: 252507, keywords: ['gtnh', 'gregtech', 'new horizons'] },
];

function isSafeHttpUrl(url?: string | null): url is string {
  if (!url) return false;
  return /^https?:\/\//i.test(url.trim());
}

function formatDownloads(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

function formatFileSize(bytes: number): string {
  if (!bytes) return '';
  if (bytes >= 1_048_576) return `${(bytes / 1_048_576).toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function cleanJarName(path: string): string {
  const base = path.split('/').pop() ?? path;
  return base.replace(/\.jar$/i, '').replace(/[-_+]/g, ' ');
}

function extractModrinthProjectId(urls?: string[]): string | null {
  if (!urls || urls.length === 0) return null;
  for (const url of urls) {
    const match = url.match(/cdn\.modrinth\.com\/data\/([a-zA-Z0-9]+)\//);
    if (match?.[1]) return match[1];
  }
  return null;
}

export const ModrinthLiveView: React.FC<ModrinthLiveViewProps> = ({
  lang,
  initialSource = 'curseforge',
}) => {
  const t = UI_COPY[lang];
  const [source, setSource] = useState<'curseforge' | 'modrinth'>(initialSource);
  const [query, setQuery] = useState('');

  // Modrinth state
  const [hits, setHits] = useState<ModrinthSearchHit[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const [selectedHit, setSelectedHit] = useState<ModrinthSearchHit | null>(
    null
  );
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [versions, setVersions] = useState<ModrinthVersionSummary[]>([]);
  const [selectedVersionId, setSelectedVersionId] = useState<string>('');
  const [dependencies, setDependencies] = useState<ModrinthDependencyProject[]>(
    []
  );
  const [mrpackLoading, setMrpackLoading] = useState(false);
  const [mrpackError, setMrpackError] = useState(false);
  const [extractedItems, setExtractedItems] = useState<ExtractedModItem[]>([]);
  const [modFilter, setModFilter] = useState('');
  const [sideFilter, setSideFilter] = useState<'all' | 'client' | 'server'>(
    'all'
  );
  const [fileTab, setFileTab] = useState<'mod' | 'resource'>('mod');

  // CurseForge Live state
  const [cfPacks, setCfPacks] = useState<CurseForgeSearchPack[]>([]);
  const [selectedCfPack, setSelectedCfPack] =
    useState<CurseForgePackDetail | null>(null);
  const [cfVersionId, setCfVersionId] = useState<number | null>(null);
  const [cfVersionDetail, setCfVersionDetail] =
    useState<CurseForgeVersionDetail | null>(null);
  const [cfVersionLoading, setCfVersionLoading] = useState(false);
  const [cfModFilter, setCfModFilter] = useState('');
  const [cfSideFilter, setCfSideFilter] = useState<'all' | 'client' | 'server'>(
    'all'
  );

  const searchReqIdRef = useRef(0);
  const detailReqIdRef = useRef(0);
  const cfVersionReqIdRef = useRef(0);

  // Fetch Modrinth Packs
  const fetchModrinthPacks = useCallback(async (searchQuery: string) => {
    const reqId = ++searchReqIdRef.current;
    setLoading(true);
    setError(false);
    try {
      const params = new URLSearchParams({
        facets: '[["project_type:modpack"]]',
        limit: '12',
        index: searchQuery.trim() ? 'relevance' : 'downloads',
      });
      if (searchQuery.trim()) {
        params.set('query', searchQuery.trim());
      }
      const res = await fetch(
        `https://api.modrinth.com/v2/search?${params.toString()}`
      );
      if (!res.ok) throw new Error('Modrinth search failed');
      const data = await res.json();
      if (reqId !== searchReqIdRef.current) return;
      setHits(Array.isArray(data.hits) ? data.hits : []);
    } catch {
      if (reqId === searchReqIdRef.current) {
        setError(true);
      }
    } finally {
      if (reqId === searchReqIdRef.current) {
        setLoading(false);
      }
    }
  }, []);

  // Fetch CurseForge Packs via public CurseForge index (api.modpacks.ch)
  const fetchCurseForgePacks = useCallback(async (searchQuery: string) => {
    const reqId = ++searchReqIdRef.current;
    setLoading(true);
    setError(false);
    try {
      const q = searchQuery.trim().toLowerCase();
      const merged: CurseForgeSearchPack[] = [];
      const seen = new Set<number>();

      const pushPack = (p: CurseForgeSearchPack | null | undefined) => {
        if (!p || !p.id || !p.name || seen.has(p.id)) return;
        seen.add(p.id);
        merged.push(p);
      };

      if (!q) {
        // Load top flagship CurseForge modpacks live by verified Project IDs
        const topIds = [
          285109, 925200, 876781, 296062, 715572, 829758,
          466901, 490660, 876851, 887839, 572778, 643605,
        ];
        const details = await Promise.all(
          topIds.map((id) =>
            fetch(`https://api.modpacks.ch/public/curseforge/${id}`)
              .then((r) => (r.ok ? r.json() : null))
              .catch(() => null)
          )
        );
        details.forEach((d) => {
          if (d && d.status !== 'error' && d.id) {
            pushPack(d);
          }
        });
      } else {
        // 1. Direct lookup if user typed a numeric CurseForge Project ID or matched flagship packs
        const directIds: number[] = [];
        if (/^\d{4,8}$/.test(q)) {
          directIds.push(Number(q));
        }
        CF_KNOWN_PACKS.forEach((entry) => {
          if (
            entry.keywords.some(
              (kw) => kw.includes(q) || q.includes(kw)
            )
          ) {
            if (!directIds.includes(entry.id)) {
              directIds.push(entry.id);
            }
          }
        });

        const [directResults, searchResp] = await Promise.all([
          Promise.all(
            directIds.slice(0, 8).map((id) =>
              fetch(`https://api.modpacks.ch/public/curseforge/${id}`)
                .then((r) => (r.ok ? r.json() : null))
                .catch(() => null)
            )
          ),
          fetch(
            `https://api.modpacks.ch/public/curseforge/search/50?term=${encodeURIComponent(
              searchQuery.trim()
            )}`
          )
            .then((r) => (r.ok ? r.json() : { packs: [] }))
            .catch(() => ({ packs: [] })),
        ]);

        directResults.forEach((d) => {
          if (d && d.status !== 'error' && d.id) {
            pushPack(d);
          }
        });

        const liveHits: CurseForgeSearchPack[] = Array.isArray(searchResp?.packs)
          ? searchResp.packs
          : [];
        const queryTokens = q.split(/\s+/).filter(Boolean);
        liveHits
          .sort((a, b) => {
            const aMatch = queryTokens.every((tok) =>
              a.name.toLowerCase().includes(tok)
            )
              ? 1
              : 0;
            const bMatch = queryTokens.every((tok) =>
              b.name.toLowerCase().includes(tok)
            )
              ? 1
              : 0;
            if (bMatch !== aMatch) return bMatch - aMatch;
            return (b.installs ?? 0) - (a.installs ?? 0);
          })
          .slice(0, 18)
          .forEach(pushPack);
      }

      if (reqId !== searchReqIdRef.current) return;
      setCfPacks(merged.slice(0, 24));
    } catch {
      if (reqId === searchReqIdRef.current) {
        setError(true);
      }
    } finally {
      if (reqId === searchReqIdRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (source === 'curseforge') {
      fetchCurseForgePacks(query);
    } else {
      fetchModrinthPacks(query);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source]);

  const loadCurseForgeVersionMods = useCallback(
    async (packId: number, versionId: number) => {
      const reqId = ++cfVersionReqIdRef.current;
      setCfVersionLoading(true);
      setCfVersionDetail(null);
      try {
        const res = await fetch(
          `https://api.modpacks.ch/public/curseforge/${packId}/${versionId}`
        );
        if (res.ok) {
          const data: CurseForgeVersionDetail = await res.json();
          if (reqId !== cfVersionReqIdRef.current) return;
          setCfVersionDetail(data);
        }
      } catch {
        // Keep current detail header
      } finally {
        if (reqId === cfVersionReqIdRef.current) {
          setCfVersionLoading(false);
        }
      }
    },
    []
  );

  const inspectCurseForgePack = async (pack: CurseForgeSearchPack) => {
    const reqId = ++detailReqIdRef.current;
    setSelectedHit(null);
    setSelectedCfPack({
      id: pack.id,
      name: pack.name,
      synopsis: pack.synopsis,
      description: '',
      art: pack.art,
      authors: pack.authors,
      installs: pack.installs,
    });
    setDetailsLoading(true);
    setCfVersionDetail(null);
    setCfModFilter('');
    setCfSideFilter('all');

    try {
      const res = await fetch(
        `https://api.modpacks.ch/public/curseforge/${pack.id}`
      );
      if (res.ok) {
        const detail: CurseForgePackDetail = await res.json();
        if (reqId !== detailReqIdRef.current) return;
        setSelectedCfPack(detail);
        const latestVer = detail.versions?.[0];
        if (latestVer) {
          setCfVersionId(latestVer.id);
          loadCurseForgeVersionMods(pack.id, latestVer.id);
        }
      }
    } catch {
      // Retain summary
    } finally {
      if (reqId === detailReqIdRef.current) {
        setDetailsLoading(false);
      }
    }
  };

  const extractMrpackManifest = useCallback(
    async (version: ModrinthVersionSummary) => {
      const mrpackFile =
        version.files.find((f) => f.filename.endsWith('.mrpack')) ??
        version.files[0];
      if (!mrpackFile?.url) {
        setMrpackError(true);
        return;
      }

      setMrpackLoading(true);
      setMrpackError(false);
      setExtractedItems([]);

      try {
        const res = await fetch(mrpackFile.url);
        if (!res.ok) throw new Error('Failed to fetch mrpack');
        const buffer = await res.arrayBuffer();
        const unzipped = unzipSync(new Uint8Array(buffer), {
          filter: (file) => file.name === 'modrinth.index.json',
        });

        const indexBytes = unzipped['modrinth.index.json'];
        if (!indexBytes) throw new Error('Missing modrinth.index.json');

        const parsed: ModrinthIndexJson = JSON.parse(strFromU8(indexBytes));
        const manifestFiles = Array.isArray(parsed.files) ? parsed.files : [];

        const initialItems: ExtractedModItem[] = manifestFiles.map((f, idx) => {
          const isMod = f.path.startsWith('mods/');
          const filename = f.path.split('/').pop() ?? f.path;
          const projectId = extractModrinthProjectId(f.downloads);
          return {
            key: `${f.path}-${idx}`,
            filename,
            displayName: cleanJarName(f.path),
            projectId,
            slug: null,
            description: null,
            categories: [],
            clientSide: f.env?.client ?? 'required',
            serverSide: f.env?.server ?? 'required',
            fileSize: f.fileSize ?? 0,
            kind: isMod ? 'mod' : 'resource',
          };
        });

        const uniqueProjectIds = Array.from(
          new Set(
            initialItems
              .map((item) => item.projectId)
              .filter((id): id is string => Boolean(id))
          )
        );

        const projectMetaMap = new Map<
          string,
          {
            title: string;
            slug: string;
            description: string;
            categories: string[];
          }
        >();

        for (let i = 0; i < uniqueProjectIds.length; i += 100) {
          const chunk = uniqueProjectIds.slice(i, i + 100);
          try {
            const projectsRes = await fetch(
              `https://api.modrinth.com/v2/projects?ids=${encodeURIComponent(
                JSON.stringify(chunk)
              )}`
            );
            if (projectsRes.ok) {
              const projectsList = await projectsRes.json();
              if (Array.isArray(projectsList)) {
                projectsList.forEach((proj) => {
                  if (proj?.id) {
                    projectMetaMap.set(proj.id, {
                      title: proj.title,
                      slug: proj.slug,
                      description: proj.description ?? '',
                      categories: Array.isArray(proj.categories)
                        ? proj.categories
                        : [],
                    });
                  }
                });
              }
            }
          } catch {
            // Keep filename fallback
          }
        }

        const enriched = initialItems
          .map((item) => {
            if (item.projectId && projectMetaMap.has(item.projectId)) {
              const meta = projectMetaMap.get(item.projectId)!;
              return {
                ...item,
                displayName: meta.title,
                slug: meta.slug,
                description: meta.description,
                categories: meta.categories,
              };
            }
            return item;
          })
          .sort((a, b) => a.displayName.localeCompare(b.displayName));

        setExtractedItems(enriched);
      } catch {
        setMrpackError(true);
      } finally {
        setMrpackLoading(false);
      }
    },
    []
  );

  const inspectModrinthPack = async (hit: ModrinthSearchHit) => {
    setSelectedCfPack(null);
    setSelectedHit(hit);
    setDetailsLoading(true);
    setDependencies([]);
    setVersions([]);
    setSelectedVersionId('');
    setExtractedItems([]);
    setModFilter('');
    setSideFilter('all');
    setFileTab('mod');
    setMrpackError(false);

    try {
      const [depsRes, versRes] = await Promise.all([
        fetch(
          `https://api.modrinth.com/v2/project/${encodeURIComponent(
            hit.project_id
          )}/dependencies`
        ),
        fetch(
          `https://api.modrinth.com/v2/project/${encodeURIComponent(
            hit.project_id
          )}/version`
        ),
      ]);

      if (depsRes.ok) {
        const depsData = await depsRes.json();
        setDependencies(
          Array.isArray(depsData.projects) ? depsData.projects : []
        );
      }
      if (versRes.ok) {
        const versData: ModrinthVersionSummary[] = await versRes.json();
        const topVersions = Array.isArray(versData)
          ? versData.slice(0, 12)
          : [];
        setVersions(topVersions);
        if (topVersions.length > 0) {
          setSelectedVersionId(topVersions[0].id);
          extractMrpackManifest(topVersions[0]);
        }
      }
    } catch {
      // Keep panel open
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleVersionChange = (versionId: string) => {
    setSelectedVersionId(versionId);
    const chosen = versions.find((v) => v.id === versionId);
    if (chosen) {
      extractMrpackManifest(chosen);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (source === 'curseforge') {
      fetchCurseForgePacks(query);
    } else {
      fetchModrinthPacks(query);
    }
  };

  const handleQuickSearch = (term: string) => {
    setQuery(term);
    if (source === 'curseforge') {
      fetchCurseForgePacks(term);
    } else {
      fetchModrinthPacks(term);
    }
  };

  const modItemsCount = useMemo(
    () => extractedItems.filter((i) => i.kind === 'mod').length,
    [extractedItems]
  );

  const resourceItemsCount = useMemo(
    () => extractedItems.filter((i) => i.kind === 'resource').length,
    [extractedItems]
  );

  const filteredExtracted = useMemo(() => {
    const q = modFilter.trim().toLowerCase();
    return extractedItems.filter((item) => {
      if (item.kind !== fileTab) return false;
      if (sideFilter === 'client' && item.clientSide === 'unsupported')
        return false;
      if (sideFilter === 'server' && item.serverSide === 'unsupported')
        return false;
      if (!q) return true;
      return (
        item.displayName.toLowerCase().includes(q) ||
        item.filename.toLowerCase().includes(q) ||
        (item.description ?? '').toLowerCase().includes(q)
      );
    });
  }, [extractedItems, fileTab, sideFilter, modFilter]);

  const cfInstalledMods: CurseForgeModFile[] = useMemo(() => {
    if (!cfVersionDetail?.files) return [];
    const modsOnly = cfVersionDetail.files.filter((f) => f.type === 'mod');
    const q = cfModFilter.trim().toLowerCase();
    return modsOnly
      .filter((m) => {
        if (cfSideFilter === 'client' && m.serveronly) return false;
        if (cfSideFilter === 'server' && m.clientonly) return false;
        if (!q) return true;
        return m.name.toLowerCase().includes(q);
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [cfVersionDetail, cfModFilter, cfSideFilter]);

  const cfTotalModCount = useMemo(() => {
    if (!cfVersionDetail?.files) return 0;
    return cfVersionDetail.files.filter((f) => f.type === 'mod').length;
  }, [cfVersionDetail]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            {t.liveTitle}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            {t.liveSubtitle}
          </p>
        </div>

        {/* Segmented Switch: CurseForge Live vs Modrinth Live */}
        <div
          role="group"
          aria-label="Modpack Repository Source"
          className="flex items-center rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#111722] shrink-0"
        >
          <button
            type="button"
            onClick={() => {
              setSource('curseforge');
              setSelectedHit(null);
            }}
            className={`cursor-pointer rounded-md px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              source === 'curseforge'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            CurseForge Live
          </button>
          <button
            type="button"
            onClick={() => {
              setSource('modrinth');
              setSelectedCfPack(null);
            }}
            className={`cursor-pointer rounded-md px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              source === 'modrinth'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            Modrinth Live
          </button>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.liveSearchPlaceholder}
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#111722] dark:text-white"
          />
        </div>
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0"
        >
          {t.liveSearchBtn}
        </button>
      </form>

      {/* Quick CurseForge Preset Buttons */}
      <div className="flex flex-wrap items-center gap-1.5">
        {CF_PRESET_QUERIES.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => handleQuickSearch(preset)}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              query.toLowerCase() === preset.toLowerCase()
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200/70 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {preset}
          </button>
        ))}
      </div>

      {/* Selected CurseForge Modpack Inspector */}
      {selectedCfPack && source === 'curseforge' && (
        <div className="rounded-xl border border-emerald-500/40 bg-white p-6 dark:border-emerald-500/30 dark:bg-[#111722]">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-4 min-w-0">
              {selectedCfPack.art?.[0]?.url ? (
                <img
                  src={selectedCfPack.art[0].url}
                  alt={selectedCfPack.name}
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 rounded-lg object-cover shrink-0 bg-slate-800"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 shrink-0">
                  <Box className="h-6 w-6" />
                </div>
              )}
              <div className="min-w-0">
                <h2 className="font-display truncate text-xl font-bold text-slate-900 dark:text-white">
                  {selectedCfPack.name}
                </h2>
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  CurseForge ID #{selectedCfPack.id}
                  {selectedCfPack.authors?.[0]?.name
                    ? ` · by ${selectedCfPack.authors[0].name}`
                    : ''}
                  {selectedCfPack.installs
                    ? ` · ${formatDownloads(selectedCfPack.installs)} installs`
                    : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {(() => {
                const websiteLink =
                  selectedCfPack.links?.find((l) => l.type === 'website')
                    ?.link ?? selectedCfPack.links?.[0]?.link;
                if (!isSafeHttpUrl(websiteLink)) return null;
                return (
                  <a
                    href={websiteLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    <span>CurseForge</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                );
              })()}
              <button
                type="button"
                onClick={() => setSelectedCfPack(null)}
                aria-label={t.liveCloseDetails}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {selectedCfPack.synopsis}
          </p>

          {detailsLoading ? (
            <div className="mt-6 space-y-3">
              <div className="h-5 w-52 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-10 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-10 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              {selectedCfPack.versions && selectedCfPack.versions.length > 0 && (
                <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <label
                      htmlFor="cf-version-select"
                      className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
                    >
                      {t.mrpackVersionLabel}
                    </label>
                    <select
                      id="cf-version-select"
                      value={cfVersionId ?? ''}
                      onChange={(e) => {
                        const nextId = Number(e.target.value);
                        setCfVersionId(nextId);
                        loadCurseForgeVersionMods(selectedCfPack.id, nextId);
                      }}
                      className="mt-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
                    >
                      {selectedCfPack.versions.slice(0, 15).map((ver) => {
                        const mcVer = ver.targets?.find(
                          (tg) => tg.name === 'minecraft'
                        )?.version;
                        return (
                          <option key={ver.id} value={ver.id}>
                            {ver.name} {mcVer ? `(Java ${mcVer})` : ''}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {cfVersionDetail && (
                    <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {(() => {
                        const mcTarget = cfVersionDetail.targets?.find(
                          (tg) => tg.name === 'minecraft'
                        )?.version;
                        const loaderTarget = cfVersionDetail.targets?.find(
                          (tg) => tg.type === 'modloader'
                        )?.name;
                        if (!mcTarget && !loaderTarget) return null;
                        return (
                          <span>
                            {[mcTarget ? `Java ${mcTarget}` : '', loaderTarget]
                              .filter(Boolean)
                              .join(' · ')}
                          </span>
                        );
                      })()}
                      <span>
                        {cfTotalModCount} {t.modsCountSuffix}
                      </span>
                      {cfVersionDetail.specs?.recommended ? (
                        <span>
                          RAM:{' '}
                          {Math.round(
                            cfVersionDetail.specs.recommended / 1024
                          )}{' '}
                          GB
                        </span>
                      ) : null}
                    </div>
                  )}
                </div>
              )}

              {cfVersionLoading ? (
                <div className="space-y-3 py-4">
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    {lang === 'hi'
                      ? 'CurseForge पैक में डाले हुए सभी मॉड्स लोड हो रहे हैं...'
                      : 'Loading complete installed mod list from CurseForge manifest...'}
                  </p>
                  <div className="h-9 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-9 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              ) : cfTotalModCount > 0 ? (
                <div className="space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative flex-1">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="search"
                        value={cfModFilter}
                        onChange={(e) => setCfModFilter(e.target.value)}
                        placeholder={t.mrpackSearchModsPlaceholder}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
                      />
                    </div>

                    <select
                      aria-label={t.allSides}
                      value={cfSideFilter}
                      onChange={(e) =>
                        setCfSideFilter(
                          e.target.value as 'all' | 'client' | 'server'
                        )
                      }
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
                    >
                      <option value="all">{t.allSides}</option>
                      <option value="client">Client</option>
                      <option value="server">Server</option>
                    </select>
                  </div>

                  <div className="max-h-96 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead className="sticky top-0 bg-slate-50 dark:bg-[#0B0F15]">
                        <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                          <th className="px-4 py-2.5">
                            Mod Jar ({cfInstalledMods.length})
                          </th>
                          <th className="px-4 py-2.5 hidden sm:table-cell">
                            Side
                          </th>
                          <th className="px-4 py-2.5 text-right">Size</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {cfInstalledMods.map((modFile) => (
                          <tr
                            key={modFile.id}
                            className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
                          >
                            <td className="px-4 py-2.5">
                              {modFile.curseforge?.project ? (
                                <a
                                  href={`https://www.curseforge.com/projects/${modFile.curseforge.project}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 font-medium text-slate-900 hover:text-emerald-600 dark:text-slate-100 dark:hover:text-emerald-400"
                                >
                                  <span>{cleanJarName(modFile.name)}</span>
                                  <ExternalLink className="h-3 w-3 opacity-60 shrink-0" />
                                </a>
                              ) : (
                                <span className="font-medium text-slate-900 dark:text-slate-100">
                                  {cleanJarName(modFile.name)}
                                </span>
                              )}
                              <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                                {modFile.name}
                              </div>
                            </td>
                            <td className="hidden px-4 py-2.5 font-mono text-xs text-slate-500 dark:text-slate-400 sm:table-cell whitespace-nowrap">
                              {modFile.clientonly
                                ? 'Client'
                                : modFile.serveronly
                                ? 'Server'
                                : 'Both'}
                            </td>
                            <td className="px-4 py-2.5 text-right font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                              {formatFileSize(modFile.size)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>
      )}

      {/* Selected Modrinth Modpack Inspector */}
      {selectedHit && source === 'modrinth' && (
        <div className="rounded-xl border border-emerald-500/40 bg-white p-6 dark:border-emerald-500/30 dark:bg-[#111722]">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-4 min-w-0">
              {selectedHit.icon_url ? (
                <img
                  src={selectedHit.icon_url}
                  alt={selectedHit.title}
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 rounded-lg object-cover shrink-0 bg-slate-800"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 shrink-0">
                  <Box className="h-6 w-6" />
                </div>
              )}
              <div className="min-w-0">
                <h2 className="font-display truncate text-xl font-bold text-slate-900 dark:text-white">
                  {selectedHit.title}
                </h2>
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  by {selectedHit.author} ·{' '}
                  {formatDownloads(selectedHit.downloads)} {t.liveDownloads}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={`https://modrinth.com/modpack/${selectedHit.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <span>Modrinth</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedHit(null)}
                aria-label={t.liveCloseDetails}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {selectedHit.description}
          </p>

          {detailsLoading ? (
            <div className="mt-6 space-y-3">
              <div className="h-5 w-52 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-10 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-10 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              {versions.length > 0 && (
                <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <label
                      htmlFor="mrpack-version-select"
                      className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
                    >
                      {t.mrpackVersionLabel}
                    </label>
                    <select
                      id="mrpack-version-select"
                      value={selectedVersionId}
                      onChange={(e) => handleVersionChange(e.target.value)}
                      className="mt-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
                    >
                      {versions.map((ver) => (
                        <option key={ver.id} value={ver.id}>
                          {ver.version_number} (
                          {ver.game_versions.slice(0, 2).join(', ')} ·{' '}
                          {ver.loaders.join('/')})
                        </option>
                      ))}
                    </select>
                  </div>

                  {!mrpackLoading && extractedItems.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setFileTab('mod')}
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                          fileTab === 'mod'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {t.mrpackModsFound} ({modItemsCount})
                      </button>
                      {resourceItemsCount > 0 && (
                        <button
                          type="button"
                          onClick={() => setFileTab('resource')}
                          className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            fileTab === 'resource'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {t.mrpackOtherFiles} ({resourceItemsCount})
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}

              {mrpackLoading ? (
                <div className="space-y-3 py-4">
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    {t.mrpackLoading}
                  </p>
                  <div className="h-9 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-9 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-9 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              ) : extractedItems.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative flex-1">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="search"
                        value={modFilter}
                        onChange={(e) => setModFilter(e.target.value)}
                        placeholder={t.mrpackSearchModsPlaceholder}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
                      />
                    </div>

                    <select
                      aria-label={t.allSides}
                      value={sideFilter}
                      onChange={(e) =>
                        setSideFilter(
                          e.target.value as 'all' | 'client' | 'server'
                        )
                      }
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
                    >
                      <option value="all">{t.allSides}</option>
                      <option value="client">Client</option>
                      <option value="server">Server</option>
                    </select>
                  </div>

                  <div className="max-h-96 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead className="sticky top-0 bg-slate-50 dark:bg-[#0B0F15]">
                        <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                          <th className="px-4 py-2.5">Mod</th>
                          <th className="px-4 py-2.5 hidden md:table-cell">
                            Description / File
                          </th>
                          <th className="px-4 py-2.5 text-right">Env</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {filteredExtracted.map((item) => (
                          <tr
                            key={item.key}
                            className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
                          >
                            <td className="px-4 py-2.5 align-top">
                              {item.slug ? (
                                <a
                                  href={`https://modrinth.com/mod/${item.slug}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
                                >
                                  <span>{item.displayName}</span>
                                  <ExternalLink className="h-3 w-3 opacity-60 shrink-0" />
                                </a>
                              ) : (
                                <span className="font-semibold text-slate-900 dark:text-white">
                                  {item.displayName}
                                </span>
                              )}
                              <div className="font-mono text-xs text-slate-500 dark:text-slate-400 md:hidden">
                                {item.filename}
                              </div>
                            </td>
                            <td className="hidden px-4 py-2.5 align-top md:table-cell">
                              {item.description ? (
                                <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                                  {item.description}
                                </p>
                              ) : (
                                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                                  {item.filename}
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-2.5 align-top text-right font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                              C:{item.clientSide === 'unsupported' ? 'No' : 'Yes'}{' '}
                              · S:
                              {item.serverSide === 'unsupported' ? 'No' : 'Yes'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {mrpackError && (
                    <p className="text-xs text-amber-600 dark:text-amber-400">
                      {t.mrpackFallbackNote}
                    </p>
                  )}
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {t.liveDependenciesTitle} ({dependencies.length})
                  </h3>
                  {dependencies.length === 0 ? (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {t.liveNoDeps}
                    </p>
                  ) : (
                    <div className="max-h-72 divide-y divide-slate-200 overflow-y-auto pr-1 dark:divide-slate-800">
                      {dependencies.map((dep) => (
                        <div
                          key={dep.id}
                          className="flex items-start justify-between gap-3 py-2.5 text-sm"
                        >
                          <div className="min-w-0">
                            <div className="truncate font-medium text-slate-900 dark:text-slate-100">
                              {dep.title}
                            </div>
                            <div className="line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                              {dep.description}
                            </div>
                          </div>
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0">
                            {dep.project_type}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Search Results Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-40 animate-pulse rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111722]"
            />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-xl border border-slate-200 bg-white py-12 text-center dark:border-slate-800 dark:bg-[#111722]">
          <p className="text-sm font-medium text-rose-600 dark:text-rose-400">
            {t.liveError}
          </p>
          <button
            type="button"
            onClick={() =>
              source === 'curseforge'
                ? fetchCurseForgePacks(query)
                : fetchModrinthPacks(query)
            }
            className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>{t.liveRetry}</span>
          </button>
        </div>
      ) : source === 'curseforge' ? (
        cfPacks.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white py-12 text-center dark:border-slate-800 dark:bg-[#111722]">
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              {t.liveEmpty}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {cfPacks.map((pack) => (
              <button
                key={pack.id}
                type="button"
                onClick={() => inspectCurseForgePack(pack)}
                className="group flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-emerald-500/60 dark:border-slate-800 dark:bg-[#111722] dark:hover:border-emerald-500/50"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    {isSafeHttpUrl(pack.art?.[0]?.url) ? (
                      <img
                        src={pack.art![0].url}
                        alt={pack.name}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 rounded-lg object-cover shrink-0 bg-slate-800"
                      />
                    ) : (
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 shrink-0">
                        <Box className="h-5 w-5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h2 className="font-display truncate text-base font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                        {pack.name}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        CurseForge
                        {pack.authors?.[0]?.name
                          ? ` · ${pack.authors[0].name}`
                          : ''}
                        {pack.installs
                          ? ` · ${formatDownloads(pack.installs)}`
                          : ` · #${pack.id}`}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
                    {pack.synopsis}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-200 pt-3 text-xs font-semibold text-emerald-600 dark:border-slate-800 dark:text-emerald-400">
                  {lang === 'hi'
                    ? 'डाले हुए सभी मॉड्स देखें →'
                    : 'Inspect Installed Mods →'}
                </div>
              </button>
            ))}
          </div>
        )
      ) : hits.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white py-12 text-center dark:border-slate-800 dark:bg-[#111722]">
          <p className="text-sm font-medium text-slate-900 dark:text-white">
            {t.liveEmpty}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {hits.map((hit) => (
            <button
              key={hit.project_id}
              type="button"
              onClick={() => inspectModrinthPack(hit)}
              className="group flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-emerald-500/60 dark:border-slate-800 dark:bg-[#111722] dark:hover:border-emerald-500/50"
            >
              <div className="flex items-start gap-3.5">
                {hit.icon_url ? (
                  <img
                    src={hit.icon_url}
                    alt={hit.title}
                    referrerPolicy="no-referrer"
                    className="h-11 w-11 rounded-lg object-cover shrink-0 bg-slate-800"
                  />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 shrink-0">
                    <Box className="h-5 w-5" />
                  </div>
                )}
                <div className="min-w-0">
                  <h2 className="font-display truncate text-base font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                    {hit.title}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Modrinth · {hit.author} · {formatDownloads(hit.downloads)}
                  </p>
                </div>
              </div>

              <p className="mt-3 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
                {hit.description}
              </p>

              <div className="mt-4 border-t border-slate-200 pt-3 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                {hit.versions.slice(-3).reverse().join(', ')}
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
