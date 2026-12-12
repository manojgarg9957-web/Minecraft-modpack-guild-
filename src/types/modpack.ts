export type Lang = 'hi' | 'en';

export type ModLoader = 'Forge' | 'NeoForge' | 'Fabric' | 'Quilt';

export type ModCategory =
  | 'tech'
  | 'magic'
  | 'adventure'
  | 'storage'
  | 'worldgen'
  | 'mobs'
  | 'farming'
  | 'performance'
  | 'qol'
  | 'equipment';

export type PackGenre =
  | 'kitchen-sink'
  | 'tech'
  | 'rpg'
  | 'skyblock'
  | 'vanilla-plus'
  | 'expert'
  | 'creature'
  | 'performance';

export type PackDifficulty = 'Beginner' | 'Intermediate' | 'Hardcore' | 'Expert';

export interface BilingualText {
  hi: string;
  en: string;
}

export interface BilingualList {
  hi: string[];
  en: string[];
}

export interface ModEntry {
  id: string;
  name: string;
  author: string;
  category: ModCategory;
  loaders: ModLoader[];
  side: 'Both' | 'Client' | 'Server';
  summary: BilingualText;
  keyFeatures: BilingualList;
  whyIncluded: BilingualText;
}

export interface CategorySlice {
  category: ModCategory;
  count: number;
}

export interface PublicServerEntry {
  name: string;
  ip: string;
  region: string;
  note?: BilingualText;
}

export type PackPlatform = 'CurseForge' | 'Modrinth' | 'FTB';

export interface ModpackEntry {
  id: string;
  name: string;
  author: string;
  mcVersion: string;
  loader: ModLoader;
  platforms: PackPlatform[];
  curseforgeSlug?: string;
  totalMods: number;
  ramMinGb: number;
  ramRecommendedGb: number;
  difficulty: PackDifficulty;
  genre: PackGenre;
  downloads: string;
  coverImage?: string;
  accentTone: 'emerald' | 'amber' | 'cyan' | 'rose' | 'indigo' | 'teal';
  tagline: BilingualText;
  description: BilingualText;
  progressionGuide: BilingualList;
  categoryBreakdown: CategorySlice[];
  includedModIds: string[];
  installedModsRoster: string[];
  extraModNotes: BilingualList;
}

export interface ModrinthSearchHit {
  project_id: string;
  slug: string;
  title: string;
  description: string;
  author: string;
  categories: string[];
  versions: string[];
  downloads: number;
  follows: number;
  icon_url: string | null;
  date_modified: string;
}

export interface ModrinthDependencyProject {
  id: string;
  slug: string;
  title: string;
  description: string;
  categories: string[];
  downloads: number;
  icon_url: string | null;
  project_type: string;
}

export interface ModrinthVersionSummary {
  id: string;
  name: string;
  version_number: string;
  game_versions: string[];
  loaders: string[];
  date_published: string;
  downloads: number;
  files: {
    url: string;
    filename: string;
    size: number;
    primary: boolean;
  }[];
  dependencies: {
    project_id: string | null;
    dependency_type: string;
  }[];
}

export interface CurseForgeSearchPack {
  id: number;
  name: string;
  updated: number;
  synopsis: string;
  installs?: number;
  authors?: { name: string }[];
  art?: { type: string; url: string }[];
}

export interface CurseForgePackVersionRef {
  id: number;
  name: string;
  type: string;
  updated: number;
  targets?: {
    version: string;
    name: string;
    type: string;
  }[];
}

export interface CurseForgePackDetail {
  id: number;
  name: string;
  synopsis: string;
  description: string;
  installs?: number;
  plays?: number;
  authors?: { name: string }[];
  art?: { type: string; url: string }[];
  links?: { type: string; link: string }[];
  versions?: CurseForgePackVersionRef[];
}

export interface CurseForgeModFile {
  id: number;
  name: string;
  type: string;
  path: string;
  size: number;
  clientonly: boolean;
  serveronly: boolean;
  optional: boolean;
  curseforge?: {
    project: string;
    file: string;
  };
}

export interface CurseForgeVersionDetail {
  id: number;
  name: string;
  specs?: {
    minimum?: number;
    recommended?: number;
  };
  targets?: {
    version: string;
    name: string;
    type: string;
  }[];
  files?: CurseForgeModFile[];
}
