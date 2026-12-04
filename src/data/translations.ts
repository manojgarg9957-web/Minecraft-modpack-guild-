import { Lang, ModCategory, PackDifficulty, PackGenre } from '../types/modpack';

export const UI_COPY: Record<
  Lang,
  {
    brand: string;
    navModpacks: string;
    navMods: string;
    navCompare: string;
    navLive: string;
    navCta: string;
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryBtn: string;
    heroSecondaryBtn: string;
    statPacksLabel: string;
    statModsLabel: string;
    statLoadersLabel: string;
    statVersionsLabel: string;
    searchPlaceholder: string;
    allGenres: string;
    allLoaders: string;
    allVersions: string;
    clearFilters: string;
    modsCountSuffix: string;
    ramRecommended: string;
    ramMinimum: string;
    viewModList: string;
    backToAll: string;
    packOverview: string;
    progressionTitle: string;
    modBreakdownTitle: string;
    includedModsTitle: string;
    filterModsPlaceholder: string;
    allCategories: string;
    modTableName: string;
    modTableCategory: string;
    modTableSide: string;
    modTableDetails: string;
    keyFeaturesLabel: string;
    whyIncludedLabel: string;
    otherPacksLabel: string;
    extraModsTitle: string;
    noResultsTitle: string;
    noResultsSubtitle: string;
    modExplorerTitle: string;
    modExplorerSubtitle: string;
    usedInPacks: string;
    compareTitle: string;
    compareSubtitle: string;
    selectPackA: string;
    selectPackB: string;
    sharedModsTitle: string;
    uniqueToA: string;
    uniqueToB: string;
    liveTitle: string;
    liveSubtitle: string;
    liveSearchPlaceholder: string;
    liveSearchBtn: string;
    liveLoading: string;
    liveError: string;
    liveRetry: string;
    liveEmpty: string;
    liveDependenciesTitle: string;
    liveVersionsTitle: string;
    liveCloseDetails: string;
    liveDownloads: string;
    liveNoDeps: string;
    installedModsRosterTitle: string;
    installedModsRosterSubtitle: string;
    rosterSearchPlaceholder: string;
    mrpackLoading: string;
    mrpackModsFound: string;
    mrpackOtherFiles: string;
    mrpackVersionLabel: string;
    mrpackSearchModsPlaceholder: string;
    mrpackFallbackNote: string;
    allSides: string;
    footerNote: string;
    themeDark: string;
    themeLight: string;
    inspectModHint: string;
    close: string;
  }
> = {
  hi: {
    brand: 'CraftAtlas',
    navModpacks: 'मॉडपैक्स',
    navMods: 'मॉड डायरेक्टरी',
    navCompare: 'तुलना करें',
    navLive: 'CurseForge व Modrinth',
    navCta: 'पैक एक्सप्लोर करें',
    heroKicker: 'Minecraft Java Edition · संपूर्ण मॉडपैक विश्वकोश',
    heroTitle: 'हर Minecraft Java मॉडपैक और उसके सभी मॉड्स की पूरी जानकारी',
    heroSubtitle:
      'All the Mods 9, RLCraft, Dawncraft, Better MC, SkyFactory 4 और GTNH जैसे लोकप्रिय मॉडपैक्स में कौन-कौन से मॉड हैं, हर मॉड क्या काम करता है, कितनी RAM चाहिए और कैसे खेलें — सब एक जगह।',
    heroPrimaryBtn: 'मॉडपैक्स देखें',
    heroSecondaryBtn: 'सभी CurseForge पैक खोजें',
    statPacksLabel: 'क्यूरेटेड मॉडपैक्स',
    statModsLabel: 'विस्तृत मॉड एंट्रीज',
    statLoadersLabel: 'सपोर्टेड लोडर्स',
    statVersionsLabel: 'Java वर्ज़न रेंज',
    searchPlaceholder: 'मॉडपैक या किसी मॉड का नाम खोजें (जैसे Create, ATM9, Dragon)...',
    allGenres: 'सभी श्रेणियां',
    allLoaders: 'सभी लोडर्स',
    allVersions: 'सभी वर्ज़न',
    clearFilters: 'फ़िल्टर हटाएं',
    modsCountSuffix: 'मॉड्स',
    ramRecommended: 'सुझावित RAM',
    ramMinimum: 'न्यूनतम RAM',
    viewModList: 'सभी मॉड्स और डिटेल देखें',
    backToAll: 'सभी मॉडपैक्स पर वापस जाएं',
    packOverview: 'मॉडपैक परिचय',
    progressionTitle: 'शुरुआत से एंडगेम तक प्रोग्रेशन गाइड',
    modBreakdownTitle: 'मॉड श्रेणी विभाजन',
    includedModsTitle: 'इस मॉडपैक में शामिल प्रमुख मॉड्स',
    filterModsPlaceholder: 'इस पैक के अंदर मॉड खोजें (जैसे Mekanism, JEI, Dragon)...',
    allCategories: 'सभी प्रकार',
    modTableName: 'मॉड का नाम व निर्माता',
    modTableCategory: 'श्रेणी',
    modTableSide: 'साइड',
    modTableDetails: 'मुख्य कार्य और विवरण',
    keyFeaturesLabel: 'मुख्य फीचर्स और आइटम्स',
    whyIncludedLabel: 'इस पैक में भूमिका',
    otherPacksLabel: 'इन मॉडपैक्स में भी शामिल है',
    extraModsTitle: 'अतिरिक्त लाइब्रेरी, यूटिलिटी और वर्ल्ड मॉड्स',
    noResultsTitle: 'कोई परिणाम नहीं मिला',
    noResultsSubtitle: 'अपना सर्च शब्द बदलें या सभी फ़िल्टर रीसेट करके दोबारा देखें।',
    modExplorerTitle: 'Minecraft Java मॉड डायरेक्टरी',
    modExplorerSubtitle: 'हर मॉड की पूरी कार्यप्रणाली, साइड (Client/Server), और यह किन-किन मॉडपैक्स में शामिल है।',
    usedInPacks: 'इन मॉडपैक्स में उपयोग',
    compareTitle: 'दो मॉडपैक्स की सीधी तुलना करें',
    compareSubtitle: 'चुनें कि किन दो मॉडपैक्स में कौन से मॉड कॉमन हैं और किसमें कौन से खास मॉड अलग हैं।',
    selectPackA: 'पहला मॉडपैक चुनें',
    selectPackB: 'दूसरा मॉडपैक चुनें',
    sharedModsTitle: 'दोनों मॉडपैक्स में कॉमन मॉड्स',
    uniqueToA: 'केवल पहले पैक में',
    uniqueToB: 'केवल दूसरे पैक में',
    liveTitle: 'CurseForge और Modrinth लाइव मॉडपैक खोज',
    liveSubtitle: 'सीधे CurseForge और Modrinth डेटाबेस से किसी भी Minecraft Java मॉडपैक को खोजें और उसके अंदर इंस्टॉल सभी मॉड्स की असली लिस्ट देखें।',
    liveSearchPlaceholder: 'कोई भी CurseForge या Modrinth मॉडपैक खोजें (जैसे All the Mods, RLCraft, Pixelmon)...',
    liveSearchBtn: 'खोजें',
    liveLoading: 'लाइव डेटाबेस से मॉडपैक्स लोड हो रहे हैं...',
    liveError: 'लाइव डेटाबेस से कनेक्ट करने में समस्या आई। कृपया पुनः प्रयास करें।',
    liveRetry: 'पुनः प्रयास करें',
    liveEmpty: 'कोई मॉडपैक नहीं मिला। किसी दूसरे नाम से खोजें।',
    liveDependenciesTitle: 'घोषित मॉड्स और डिपेंडेंसीज',
    liveVersionsTitle: 'नवीनतम रिलीज़ वर्ज़न और लोडर',
    liveCloseDetails: 'बंद करें',
    liveDownloads: 'डाउनलोड्स',
    liveNoDeps: 'इस वर्ज़न के मॉड्स देखने के लिए वर्ज़न चुनें।',
    installedModsRosterTitle: 'इस मॉडपैक में डाले हुए सभी प्रमुख व अतिरिक्त मॉड्स',
    installedModsRosterSubtitle: 'नीचे इस मॉडपैक के अंदर इंस्टॉल किए गए मॉड्स, लाइब्रेरी और यूटिलिटीज की विस्तृत सूची दी गई है।',
    rosterSearchPlaceholder: 'लिस्ट में से किसी मॉड का नाम खोजें...',
    mrpackLoading: '.mrpack फ़ाइल से इस मॉडपैक में डाले हुए सभी मॉड्स पढ़े जा रहे हैं...',
    mrpackModsFound: 'इस वर्ज़न में डाले हुए मॉड्स',
    mrpackOtherFiles: 'रिसोर्स पैक्स व शेडर्स',
    mrpackVersionLabel: 'मॉडपैक वर्ज़न चुनें',
    mrpackSearchModsPlaceholder: 'इस मॉडपैक में डाले हुए मॉड खोजें...',
    mrpackFallbackNote: 'इस .mrpack फ़ाइल को ब्राउज़र में पढ़ा नहीं जा सका, नीचे घोषित डिपेंडेंसीज दिखाई गई हैं।',
    allSides: 'सभी (Client/Server)',
    footerNote: 'CraftAtlas · Minecraft Java Edition खिलाड़ियों के लिए विस्तृत मॉडपैक गाइड',
    themeDark: 'डार्क मोड',
    themeLight: 'लाइट मोड',
    inspectModHint: 'किसी भी मॉड पर क्लिक करके उसका पूरा विवरण देखें',
    close: 'बंद करें',
  },
  en: {
    brand: 'CraftAtlas',
    navModpacks: 'Modpacks',
    navMods: 'Mod Directory',
    navCompare: 'Compare Packs',
    navLive: 'CurseForge & Live',
    navCta: 'Explore Packs',
    heroKicker: 'Minecraft Java Edition · Complete Modpack Encyclopedia',
    heroTitle: 'Every Minecraft Java Modpack and Every Mod Inside It, Explained',
    heroSubtitle:
      'Discover exact mod lists, gameplay mechanics, RAM requirements, loader versions, and progression guides for All the Mods 9, RLCraft, Dawncraft, Better MC, SkyFactory 4, GTNH, and more.',
    heroPrimaryBtn: 'Browse Modpacks',
    heroSecondaryBtn: 'Search All CurseForge Packs',
    statPacksLabel: 'Curated Modpacks',
    statModsLabel: 'Detailed Mod Entries',
    statLoadersLabel: 'Supported Loaders',
    statVersionsLabel: 'Java Version Span',
    searchPlaceholder: 'Search modpack or included mod (e.g. Create, ATM9, Dragon)...',
    allGenres: 'All Genres',
    allLoaders: 'All Loaders',
    allVersions: 'All Versions',
    clearFilters: 'Reset Filters',
    modsCountSuffix: 'Mods',
    ramRecommended: 'Recommended RAM',
    ramMinimum: 'Minimum RAM',
    viewModList: 'View Full Modlist & Details',
    backToAll: 'Back to All Modpacks',
    packOverview: 'Modpack Overview',
    progressionTitle: 'Early-to-Endgame Progression Guide',
    modBreakdownTitle: 'Mod Category Breakdown',
    includedModsTitle: 'Core Mods Included in This Pack',
    filterModsPlaceholder: 'Filter mods inside this pack (e.g. Mekanism, JEI, Dragon)...',
    allCategories: 'All Categories',
    modTableName: 'Mod & Author',
    modTableCategory: 'Category',
    modTableSide: 'Side',
    modTableDetails: 'Core Mechanics & Role',
    keyFeaturesLabel: 'Key Items & Mechanics',
    whyIncludedLabel: 'Role in This Pack',
    otherPacksLabel: 'Also Included In',
    extraModsTitle: 'Additional Libraries, Utilities & World Mods',
    noResultsTitle: 'No matching results found',
    noResultsSubtitle: 'Try clearing filters or searching for another modpack or mod name.',
    modExplorerTitle: 'Minecraft Java Mod Directory',
    modExplorerSubtitle: 'Inspect what each individual mod adds, where it runs (Client/Server), and which modpacks include it.',
    usedInPacks: 'Included in Modpacks',
    compareTitle: 'Compare Two Modpacks Side-by-Side',
    compareSubtitle: 'See which mods overlap between two packs and which mods make each pack unique.',
    selectPackA: 'Select First Modpack',
    selectPackB: 'Select Second Modpack',
    sharedModsTitle: 'Shared Mods in Both Packs',
    uniqueToA: 'Unique to Pack A',
    uniqueToB: 'Unique to Pack B',
    liveTitle: 'CurseForge & Modrinth Live Explorer',
    liveSubtitle: 'Search any Minecraft Java modpack live on CurseForge or Modrinth and inspect the complete list of mods installed inside any version.',
    liveSearchPlaceholder: 'Search any CurseForge or Modrinth modpack (e.g. All the Mods, RLCraft, Pixelmon)...',
    liveSearchBtn: 'Search',
    liveLoading: 'Fetching live modpacks...',
    liveError: 'Unable to reach the live modpack index right now. Please try again.',
    liveRetry: 'Retry',
    liveEmpty: 'No modpacks matched your query.',
    liveDependenciesTitle: 'Declared Mods & Dependencies',
    liveVersionsTitle: 'Latest Release Versions & Loaders',
    liveCloseDetails: 'Close',
    liveDownloads: 'Downloads',
    liveNoDeps: 'Select a release version above to inspect its bundled .mrpack mod list.',
    installedModsRosterTitle: 'Complete Installed Mods Roster in This Pack',
    installedModsRosterSubtitle: 'Full searchable checklist of additional gameplay, utility, and library mods installed inside this modpack.',
    rosterSearchPlaceholder: 'Search installed mod name...',
    mrpackLoading: 'Extracting full installed mod list from .mrpack manifest...',
    mrpackModsFound: 'Installed Mods in This Version',
    mrpackOtherFiles: 'Resource Packs & Shaders',
    mrpackVersionLabel: 'Inspect Version',
    mrpackSearchModsPlaceholder: 'Filter mods installed in this modpack...',
    mrpackFallbackNote: 'Could not extract .mrpack archive directly; showing declared dependencies instead.',
    allSides: 'All Sides',
    footerNote: 'CraftAtlas · Comprehensive Reference Guide for Minecraft Java Edition Players',
    themeDark: 'Dark Mode',
    themeLight: 'Light Mode',
    inspectModHint: 'Click any mod row to open its full breakdown',
    close: 'Close',
  },
};

export const CATEGORY_LABELS: Record<ModCategory, { hi: string; en: string }> = {
  tech: { hi: 'टेक व मशीनरी', en: 'Tech & Automation' },
  magic: { hi: 'जादू व आर्केन', en: 'Magic & Arcane' },
  adventure: { hi: 'एडवेंचर व डंजन्स', en: 'Adventure & Dungeons' },
  storage: { hi: 'स्टोरेज व लॉजिस्टिक्स', en: 'Storage & Logistics' },
  worldgen: { hi: 'बायोम व वर्ल्डजेन', en: 'Worldgen & Biomes' },
  mobs: { hi: 'मॉब्स व बॉसेस', en: 'Mobs & Bosses' },
  farming: { hi: 'खेती व भोजन', en: 'Farming & Food' },
  performance: { hi: 'परफॉर्मेंस व शेडर्स', en: 'Performance & Shaders' },
  qol: { hi: 'यूआई व QoL', en: 'UI & Quality of Life' },
  equipment: { hi: 'हथियार व आर्मर', en: 'Gear & Combat' },
};

export const GENRE_LABELS: Record<PackGenre, { hi: string; en: string }> = {
  'kitchen-sink': { hi: 'किचन सिंक (मेगा पैक)', en: 'Kitchen Sink' },
  tech: { hi: 'टेक व इंडस्ट्री', en: 'Tech & Automation' },
  rpg: { hi: 'RPG व हार्डकोर सर्वाइवल', en: 'RPG & Hardcore' },
  skyblock: { hi: 'स्काईब्लॉक', en: 'Skyblock' },
  'vanilla-plus': { hi: 'वनीला+ व एक्सप्लोरेशन', en: 'Vanilla+ & Exploration' },
  expert: { hi: 'एक्सपर्ट प्रोग्रेशन', en: 'Expert Progression' },
  creature: { hi: 'क्रिएचर कलेक्शन', en: 'Creature Collector' },
  performance: { hi: 'परफॉर्मेंस व FPS', en: 'Performance & FPS' },
};

export const DIFFICULTY_LABELS: Record<PackDifficulty, { hi: string; en: string }> = {
  Beginner: { hi: 'आसान (शुरुआती)', en: 'Beginner' },
  Intermediate: { hi: 'मध्यम', en: 'Intermediate' },
  Hardcore: { hi: 'कठिन (हार्डकोर)', en: 'Hardcore' },
  Expert: { hi: 'एक्सपर्ट', en: 'Expert' },
};
