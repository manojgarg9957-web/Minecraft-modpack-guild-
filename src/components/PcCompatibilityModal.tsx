import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  HardDrive,
  Laptop,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { MODPACKS_CATALOG } from '../data/modpacksCatalog';
import { Lang, ModpackEntry } from '../types/modpack';
import {
  CPU_OPTIONS,
  CpuTier,
  evaluatePackForPc,
  GpuType,
  PackCompatibilityResult,
  PcSpecs,
  StorageType,
} from '../utils/pcCompatibility';

interface PcCompatibilityModalProps {
  isOpen: boolean;
  lang: Lang;
  savedSpecs: PcSpecs | null;
  onSaveSpecs: (specs: PcSpecs) => void;
  onClearSpecs: () => void;
  onClose: () => void;
  onSelectPack: (packId: string) => void;
}

const DEFAULT_SPECS: PcSpecs = {
  ramGb: 8,
  cpu: 'intel-i5-mid',
  storageType: 'ssd',
  freeStorageGb: 25,
  gpu: 'integrated',
};

function detectBrowserHints(): {
  ramGb?: PcSpecs['ramGb'];
  cores?: number;
  gpuText?: string;
  suggestedGpu?: GpuType;
} {
  const hints: {
    ramGb?: PcSpecs['ramGb'];
    cores?: number;
    gpuText?: string;
    suggestedGpu?: GpuType;
  } = {};

  const nav = navigator as Navigator & { deviceMemory?: number };
  if (typeof nav.deviceMemory === 'number') {
    if (nav.deviceMemory <= 4) hints.ramGb = 4;
    else if (nav.deviceMemory <= 8) hints.ramGb = 8;
    else if (nav.deviceMemory <= 12) hints.ramGb = 12;
    else hints.ramGb = 16;
  }

  if (typeof navigator.hardwareConcurrency === 'number') {
    hints.cores = navigator.hardwareConcurrency;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (gl && 'getExtension' in gl) {
      const webgl = gl as WebGLRenderingContext;
      const ext = webgl.getExtension('WEBGL_debug_renderer_info');
      if (ext) {
        const renderer = String(
          webgl.getParameter(ext.UNMASKED_RENDERER_WEBGL) ?? ''
        );
        if (renderer) {
          hints.gpuText = renderer;
          if (/rtx|gtx|radeon rx|arc a|geforce/i.test(renderer)) {
            hints.suggestedGpu = 'dedicated';
          } else if (/uhd|iris|vega|apple/i.test(renderer)) {
            hints.suggestedGpu = 'integrated';
          }
        }
      }
    }
  } catch {
    // Ignore WebGL restrictions
  }

  return hints;
}

export const PcCompatibilityModal: React.FC<PcCompatibilityModalProps> = ({
  isOpen,
  lang,
  savedSpecs,
  onSaveSpecs,
  onClearSpecs,
  onClose,
  onSelectPack,
}) => {
  const [specs, setSpecs] = useState<PcSpecs>(savedSpecs ?? DEFAULT_SPECS);
  const [detectedNote, setDetectedNote] = useState<string>('');
  const [hasEvaluated, setHasEvaluated] = useState<boolean>(
    Boolean(savedSpecs)
  );

  useEffect(() => {
    if (savedSpecs) {
      setSpecs(savedSpecs);
      setHasEvaluated(true);
    }
  }, [savedSpecs]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    return MODPACKS_CATALOG.map((pack: ModpackEntry) =>
      evaluatePackForPc(pack, specs, lang)
    );
  }, [specs, lang]);

  const smoothPacks = results.filter((r) => r.verdict === 'smooth');
  const playablePacks = results.filter((r) => r.verdict === 'playable');
  const heavyPacks = results.filter((r) => r.verdict === 'incompatible');

  if (!isOpen) return null;

  const handleAutoDetect = () => {
    const hints = detectBrowserHints();
    setSpecs((prev) => ({
      ...prev,
      ramGb: hints.ramGb ?? prev.ramGb,
      gpu: hints.suggestedGpu ?? prev.gpu,
    }));

    const parts: string[] = [];
    if (hints.ramGb) {
      parts.push(
        lang === 'hi'
          ? `ब्राउज़र RAM संकेत: ~${hints.ramGb} GB+`
          : `Browser RAM hint: ~${hints.ramGb} GB+`
      );
    }
    if (hints.cores) {
      parts.push(
        lang === 'hi'
          ? `${hints.cores} CPU थ्रेड्स`
          : `${hints.cores} logical CPU threads`
      );
    }
    if (hints.gpuText) {
      parts.push(hints.gpuText);
    }

    setDetectedNote(
      parts.length > 0
        ? parts.join(' · ') +
            (lang === 'hi'
              ? ' — कृपया अपना सटीक Intel/AMD प्रोसेसर और SSD/HDD चुनें।'
              : ' — Please confirm your exact CPU model, free storage, and SSD/HDD below.')
        : lang === 'hi'
        ? 'ब्राउज़र सुरक्षा के कारण हार्डवेयर जानकारी सीमित है; कृपया नीचे विकल्प चुनें।'
        : 'Browser privacy limits hardware access; please select your exact specs below.'
    );
  };

  const handleRunCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setHasEvaluated(true);
    onSaveSpecs(specs);
  };

  const renderResultGroup = (
    title: string,
    items: PackCompatibilityResult[],
    tone: 'emerald' | 'amber' | 'rose'
  ) => {
    if (items.length === 0) return null;
    const Icon =
      tone === 'emerald'
        ? CheckCircle2
        : tone === 'amber'
        ? AlertTriangle
        : XCircle;
    const iconColor =
      tone === 'emerald'
        ? 'text-emerald-500'
        : tone === 'amber'
        ? 'text-amber-500'
        : 'text-rose-500';

    return (
      <div className="space-y-3">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
          <Icon className={`h-4 w-4 ${iconColor}`} />
          <span>
            {title} ({items.length})
          </span>
        </h3>
        <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {items.map((item) => (
            <div
              key={item.pack.id}
              className="flex flex-col justify-between gap-3 p-3.5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectPack(item.pack.id);
                    }}
                    className="cursor-pointer text-left font-semibold text-slate-900 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
                  >
                    {item.pack.name}
                  </button>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {item.pack.mcVersion} · {item.pack.totalMods}+ Mods
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.reasons[0]} {item.tips[0] ?? ''}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  <div>
                    {lang === 'hi' ? 'JVM RAM:' : 'Allocate:'}{' '}
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {item.recommendedAllocationGb} GB
                    </span>
                  </div>
                  <div>
                    {lang === 'hi' ? 'स्टोरेज:' : 'Disk:'}{' '}
                    {item.estimatedStorageGb} GB
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectPack(item.pack.id);
                  }}
                  className="cursor-pointer rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  {lang === 'hi' ? 'मॉड्स देखें' : 'Inspect'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pc-checker-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#111722]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <Laptop className="h-3.5 w-3.5" />
              <span>
                {lang === 'hi'
                  ? 'PC व लैपटॉप हार्डवेयर जांच'
                  : 'PC & Laptop Hardware Compatibility Checker'}
              </span>
            </p>
            <h2
              id="pc-checker-title"
              className="font-display mt-1 text-2xl font-bold text-slate-900 dark:text-white"
            >
              {lang === 'hi'
                ? 'जानें आपके कंप्यूटर में कौन-कौन से मॉडपैक्स चल सकते हैं'
                : 'Check Which Modpacks Run Smoothly on Your PC'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Auto-detect browser specs button */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#0B0F15]">
          <div className="text-xs text-slate-600 dark:text-slate-300">
            {detectedNote ||
              (lang === 'hi'
                ? 'आप ब्राउज़र से उपलब्ध शुरुआती हार्डवेयर जानकारी अपने-आप भर सकते हैं या नीचे खुद चुन सकते हैं।'
                : 'Auto-fill basic RAM/GPU hints from your browser or select your exact specs below.')}
          </div>
          <button
            type="button"
            onClick={handleAutoDetect}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            <span>
              {lang === 'hi' ? 'कंप्यूटर ऑटो-डिटेक्ट करें' : 'Auto-Detect Hints'}
            </span>
          </button>
        </div>

        {/* Hardware Form */}
        <form onSubmit={handleRunCheck} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* RAM */}
            <div>
              <label
                htmlFor="pc-ram"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {lang === 'hi' ? 'कंप्यूटर / लैपटॉप की RAM' : 'System RAM'}
              </label>
              <select
                id="pc-ram"
                value={specs.ramGb}
                onChange={(e) =>
                  setSpecs((p) => ({
                    ...p,
                    ramGb: Number(e.target.value) as PcSpecs['ramGb'],
                  }))
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
              >
                <option value={4}>4 GB RAM</option>
                <option value={8}>8 GB RAM</option>
                <option value={12}>12 GB RAM</option>
                <option value={16}>16 GB RAM</option>
                <option value={32}>32 GB+ RAM</option>
              </select>
            </div>

            {/* CPU */}
            <div>
              <label
                htmlFor="pc-cpu"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                <Cpu className="h-3.5 w-3.5 text-slate-400" />
                <span>
                  {lang === 'hi'
                    ? 'प्रोसेसर (Intel / AMD / Apple)'
                    : 'Processor (Intel / AMD / Apple)'}
                </span>
              </label>
              <select
                id="pc-cpu"
                value={specs.cpu}
                onChange={(e) =>
                  setSpecs((p) => ({ ...p, cpu: e.target.value as CpuTier }))
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
              >
                {CPU_OPTIONS.map((cpu) => (
                  <option key={cpu.id} value={cpu.id}>
                    {cpu.label[lang]}
                  </option>
                ))}
              </select>
            </div>

            {/* Storage Type SSD vs HDD */}
            <div>
              <label
                htmlFor="pc-storage-type"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                <HardDrive className="h-3.5 w-3.5 text-slate-400" />
                <span>
                  {lang === 'hi'
                    ? 'स्टोरेज प्रकार (SSD है या HDD)'
                    : 'Storage Drive Type (SSD vs HDD)'}
                </span>
              </label>
              <select
                id="pc-storage-type"
                value={specs.storageType}
                onChange={(e) =>
                  setSpecs((p) => ({
                    ...p,
                    storageType: e.target.value as StorageType,
                  }))
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
              >
                <option value="ssd">
                  {lang === 'hi'
                    ? 'SSD (NVMe / SATA — तेज़ लोडिंग)'
                    : 'SSD (NVMe / SATA — Fast Load)'}
                </option>
                <option value="hdd">
                  {lang === 'hi'
                    ? 'HDD (हार्ड डिस्क — धीमी लोडिंग)'
                    : 'HDD (Hard Disk Drive — Slower Load)'}
                </option>
              </select>
            </div>

            {/* Available Free Space */}
            <div>
              <label
                htmlFor="pc-free-space"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {lang === 'hi'
                  ? 'खाली स्टोरेज कितनी है?'
                  : 'Available Free Disk Space'}
              </label>
              <select
                id="pc-free-space"
                value={specs.freeStorageGb}
                onChange={(e) =>
                  setSpecs((p) => ({
                    ...p,
                    freeStorageGb: Number(
                      e.target.value
                    ) as PcSpecs['freeStorageGb'],
                  }))
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
              >
                <option value={4}>
                  {lang === 'hi' ? '5 GB से कम (बहुत कम)' : 'Under 5 GB'}
                </option>
                <option value={10}>5 – 15 GB</option>
                <option value={25}>15 – 40 GB</option>
                <option value={60}>40 GB+</option>
              </select>
            </div>
          </div>

          {/* Graphics (GPU) */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex-1">
              <label
                htmlFor="pc-gpu"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {lang === 'hi'
                  ? 'ग्राफिक्स कार्ड (GPU / Shaders के लिए)'
                  : 'Graphics Card (GPU / Shaders)'}
              </label>
              <select
                id="pc-gpu"
                value={specs.gpu}
                onChange={(e) =>
                  setSpecs((p) => ({ ...p, gpu: e.target.value as GpuType }))
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
              >
                <option value="integrated">
                  {lang === 'hi'
                    ? 'Integrated Graphics (Intel UHD / Iris Xe / Ryzen Vega)'
                    : 'Integrated Graphics (Intel UHD / Iris Xe / Vega)'}
                </option>
                <option value="dedicated">
                  {lang === 'hi'
                    ? 'Dedicated GPU (NVIDIA GTX/RTX या AMD Radeon RX)'
                    : 'Dedicated GPU (NVIDIA GTX/RTX or AMD Radeon RX)'}
                </option>
              </select>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {savedSpecs && (
                <button
                  type="button"
                  onClick={() => {
                    onClearSpecs();
                    setHasEvaluated(false);
                  }}
                  className="cursor-pointer rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {lang === 'hi' ? 'रीसेट' : 'Clear'}
                </button>
              )}
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap"
              >
                {lang === 'hi'
                  ? 'मॉडपैक्स चेक करें'
                  : 'Check Compatible Modpacks'}
              </button>
            </div>
          </div>
        </form>

        {/* Results */}
        {hasEvaluated && (
          <div className="mt-7 space-y-6 border-t border-slate-200 pt-6 dark:border-slate-800">
            {renderResultGroup(
              lang === 'hi'
                ? 'आपके PC पर आराम से चलने वाले मॉडपैक्स'
                : 'Runs Smoothly on Your PC',
              smoothPacks,
              'emerald'
            )}
            {renderResultGroup(
              lang === 'hi'
                ? 'हल्की सेटिंग्स के साथ चलने योग्य (Playable with Tweaks)'
                : 'Playable with Tweaks',
              playablePacks,
              'amber'
            )}
            {renderResultGroup(
              lang === 'hi'
                ? 'आपके PC के लिए बहुत भारी (RAM/स्टोरेज अपग्रेड आवश्यक)'
                : 'Too Heavy for Current Specs',
              heavyPacks,
              'rose'
            )}
          </div>
        )}
      </div>
    </div>
  );
};
