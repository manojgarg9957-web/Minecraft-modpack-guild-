import { Lang, ModpackEntry } from '../types/modpack';

export type CpuTier =
  | 'intel-i3-legacy'
  | 'intel-i3-modern'
  | 'intel-i5-mid'
  | 'intel-i5-modern'
  | 'intel-i7-mid'
  | 'intel-i7-modern'
  | 'amd-ryzen3'
  | 'amd-ryzen5-mid'
  | 'amd-ryzen-modern'
  | 'apple-silicon';

export type StorageType = 'ssd' | 'hdd';
export type GpuType = 'integrated' | 'dedicated';

export interface PcSpecs {
  ramGb: 4 | 8 | 12 | 16 | 32;
  cpu: CpuTier;
  storageType: StorageType;
  freeStorageGb: 4 | 10 | 25 | 60;
  gpu: GpuType;
}

export type CompatibilityVerdict = 'smooth' | 'playable' | 'incompatible';

export interface PackCompatibilityResult {
  pack: ModpackEntry;
  verdict: CompatibilityVerdict;
  recommendedAllocationGb: number;
  estimatedStorageGb: number;
  reasons: string[];
  tips: string[];
}

export const CPU_OPTIONS: {
  id: CpuTier;
  label: { hi: string; en: string };
  tierScore: number; // 1 = entry, 2 = mid, 3 = high
}[] = [
  {
    id: 'intel-i3-legacy',
    label: {
      hi: 'Intel Core i3 (6th–10th Gen) / Pentium / Celeron',
      en: 'Intel Core i3 (6th–10th Gen) / Pentium / Celeron',
    },
    tierScore: 1,
  },
  {
    id: 'intel-i3-modern',
    label: {
      hi: 'Intel Core i3 (11th–14th Gen)',
      en: 'Intel Core i3 (11th–14th Gen)',
    },
    tierScore: 2,
  },
  {
    id: 'intel-i5-mid',
    label: {
      hi: 'Intel Core i5 (8th–11th Gen)',
      en: 'Intel Core i5 (8th–11th Gen)',
    },
    tierScore: 2,
  },
  {
    id: 'intel-i5-modern',
    label: {
      hi: 'Intel Core i5 (12th–14th Gen / Core Ultra 5)',
      en: 'Intel Core i5 (12th–14th Gen / Core Ultra 5)',
    },
    tierScore: 3,
  },
  {
    id: 'intel-i7-mid',
    label: {
      hi: 'Intel Core i7 / i9 (8th–11th Gen)',
      en: 'Intel Core i7 / i9 (8th–11th Gen)',
    },
    tierScore: 2,
  },
  {
    id: 'intel-i7-modern',
    label: {
      hi: 'Intel Core i7 / i9 (12th–14th Gen / Core Ultra 7/9)',
      en: 'Intel Core i7 / i9 (12th–14th Gen / Core Ultra 7/9)',
    },
    tierScore: 3,
  },
  {
    id: 'amd-ryzen3',
    label: {
      hi: 'AMD Ryzen 3 / Athlon',
      en: 'AMD Ryzen 3 / Athlon',
    },
    tierScore: 1,
  },
  {
    id: 'amd-ryzen5-mid',
    label: {
      hi: 'AMD Ryzen 5 / 7 (3000–5000 Series)',
      en: 'AMD Ryzen 5 / 7 (3000–5000 Series)',
    },
    tierScore: 2,
  },
  {
    id: 'amd-ryzen-modern',
    label: {
      hi: 'AMD Ryzen 5 / 7 / 9 (7000–9000 Series)',
      en: 'AMD Ryzen 5 / 7 / 9 (7000–9000 Series)',
    },
    tierScore: 3,
  },
  {
    id: 'apple-silicon',
    label: {
      hi: 'Apple Silicon (M1 / M2 / M3 / M4)',
      en: 'Apple Silicon (M1 / M2 / M3 / M4)',
    },
    tierScore: 3,
  },
];

function getPackEstimatedStorageGb(pack: ModpackEntry): number {
  if (pack.totalMods >= 350) return 8;
  if (pack.totalMods >= 220) return 5;
  if (pack.totalMods >= 120) return 3;
  return 1.5;
}

export function evaluatePackForPc(
  pack: ModpackEntry,
  specs: PcSpecs,
  lang: Lang
): PackCompatibilityResult {
  // OS + launcher overhead: leave at least 2 GB for 4GB systems, 3 GB for 8GB+, 4 GB for 16GB+
  const maxSafeAllocGb =
    specs.ramGb <= 4
      ? 2.5
      : specs.ramGb <= 8
      ? 5.5
      : specs.ramGb <= 12
      ? 8.5
      : specs.ramGb - 4;

  const cpuInfo =
    CPU_OPTIONS.find((c) => c.id === specs.cpu) ?? CPU_OPTIONS[2];
  const estimatedStorageGb = getPackEstimatedStorageGb(pack);

  const reasons: string[] = [];
  const tips: string[] = [];
  let verdict: CompatibilityVerdict = 'smooth';

  // 1. Check RAM hard limit
  if (maxSafeAllocGb < pack.ramMinGb) {
    verdict = 'incompatible';
    reasons.push(
      lang === 'hi'
        ? `इस पैक को कम से कम ${pack.ramMinGb} GB अलग से (Allocated) RAM चाहिए, जबकि ${specs.ramGb} GB सिस्टम में अधिकतम ${maxSafeAllocGb} GB ही सुरक्षित रूप से दी जा सकती है।`
        : `Requires at least ${pack.ramMinGb} GB allocated RAM, while a ${specs.ramGb} GB system can safely allocate up to ${maxSafeAllocGb} GB without freezing.`
    );
  } else if (maxSafeAllocGb < pack.ramRecommendedGb) {
    verdict = 'playable';
    reasons.push(
      lang === 'hi'
        ? `न्यूनतम ${pack.ramMinGb} GB RAM पूरी होती है, पर सुझावित ${pack.ramRecommendedGb} GB से कम है।`
        : `Meets minimum ${pack.ramMinGb} GB RAM, though below the ${pack.ramRecommendedGb} GB recommended target.`
    );
  }

  // 2. Check Free Storage Space
  if (specs.freeStorageGb < estimatedStorageGb) {
    verdict = 'incompatible';
    reasons.push(
      lang === 'hi'
        ? `इंस्टॉल, Java और वर्ल्ड सेव के लिए ~${estimatedStorageGb} GB खाली जगह चाहिए (आपके पास < ${specs.freeStorageGb} GB चयनित है)।`
        : `Needs ~${estimatedStorageGb} GB free disk space for mods, Java runtime, and world saves.`
    );
  }

  // 3. Check CPU tier against mod count
  if (pack.totalMods >= 300 && cpuInfo.tierScore === 1) {
    if (verdict === 'smooth') verdict = 'playable';
    reasons.push(
      lang === 'hi'
        ? `${pack.totalMods}+ मॉड्स के लिए एंट्री-लेवल प्रोसेसर पर भारी चंक लोडिंग या TPS ड्रॉप हो सकता है।`
        : `${pack.totalMods}+ mods put heavy single-thread load on entry-level CPUs.`
    );
    tips.push(
      lang === 'hi'
        ? 'Render Distance और Simulation Distance को 6–8 chunks पर रखें।'
        : 'Set Render & Simulation Distance to 6–8 chunks for steady FPS.'
    );
  } else if (pack.totalMods >= 220 && cpuInfo.tierScore === 1) {
    if (verdict === 'smooth') verdict = 'playable';
    tips.push(
      lang === 'hi'
        ? 'बड़े बेस या बहुत से मॉब्स के पास FPS कम हो सकता है; Entity Culling ऑन रखें।'
        : 'Keep Render Distance at 8 chunks and enable Entity Culling.'
    );
  }

  // 4. Check SSD vs HDD
  if (specs.storageType === 'hdd') {
    if (pack.totalMods >= 200) {
      if (verdict === 'smooth') verdict = 'playable';
      reasons.push(
        lang === 'hi'
          ? 'HDD होने के कारण इस पैक को शुरू होने में 5–10 मिनट और चंक सेव करते समय हल्का लैग आ सकता है।'
          : 'On an HDD, launching 200+ mods takes 5–10 minutes and chunk saving may stutter.'
      );
    } else {
      tips.push(
        lang === 'hi'
          ? 'HDD पर पहला लोड धीमा होगा, पर गेम शुरू होने के बाद आराम से चलेगा।'
          : 'Initial startup is slower on HDD, though gameplay stays steady once loaded.'
      );
    }
  }

  // 5. GPU / Shaders advice
  if (specs.gpu === 'integrated') {
    if (pack.genre === 'performance') {
      tips.push(
        lang === 'hi'
          ? 'Integrated GPU पर Sodium के साथ 60+ FPS आसानी से मिलेगा (शेडर्स बंद रखें)।'
          : 'Expect smooth 60+ FPS on integrated graphics with shaders turned off.'
      );
    } else {
      tips.push(
        lang === 'hi'
          ? 'Integrated GPU पर Shaders बंद (OFF) रखें ताकि FPS स्मूथ रहे।'
          : 'Keep Shaders turned OFF on integrated graphics for smooth frame rates.'
      );
    }
  } else {
    tips.push(
      lang === 'hi'
        ? 'Dedicated GPU के साथ आप Iris/Oculus पर Complementary Shaders चला सकते हैं।'
        : 'Your dedicated GPU can handle Complementary Shaders via Iris/Oculus.'
    );
  }

  const recommendedAllocationGb = Math.min(
    pack.ramRecommendedGb,
    Math.max(pack.ramMinGb, Math.floor(maxSafeAllocGb))
  );

  if (verdict === 'smooth' && reasons.length === 0) {
    reasons.push(
      lang === 'hi'
        ? `आपका ${specs.ramGb} GB RAM और ${specs.storageType.toUpperCase()} सेटअप इस पैक की सभी आवश्यकताओं को आसानी से पूरा करता है।`
        : `Your ${specs.ramGb} GB RAM and ${specs.storageType.toUpperCase()} configuration comfortably meets every requirement.`
    );
  }

  return {
    pack,
    verdict,
    recommendedAllocationGb,
    estimatedStorageGb,
    reasons,
    tips,
  };
}
