import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Globe } from 'lucide-react';
import { Lang, PublicServerEntry } from '../types/modpack';

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below if iframe permissions block navigator.clipboard
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const CopyIpButton: React.FC<{
  ip: string;
  lang: Lang;
  compact?: boolean;
}> = ({ ip, lang, compact = false }) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const ok = await copyTextSafe(ip);
    if (ok) {
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={
        lang === 'hi' ? `${ip} सर्वर IP कॉपी करें` : `Copy server IP ${ip}`
      }
      aria-live="polite"
      className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border font-semibold transition-colors whitespace-nowrap shrink-0 ${
        compact ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-xs'
      } ${
        copied
          ? 'border-emerald-500 bg-emerald-600 text-white'
          : 'border-slate-300 bg-slate-50 text-slate-800 hover:border-emerald-500/70 hover:bg-emerald-500/10 hover:text-emerald-700 dark:border-slate-700 dark:bg-[#0B0F15] dark:text-slate-100 dark:hover:border-emerald-500/60 dark:hover:text-emerald-300'
      }`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 shrink-0" />
          <span>{lang === 'hi' ? 'कॉपी हो गया' : 'Copied'}</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 shrink-0" />
          <span>{lang === 'hi' ? 'IP कॉपी करें' : 'Copy IP'}</span>
        </>
      )}
    </button>
  );
};

export const PublicServerSection: React.FC<{
  packName: string;
  mcVersion: string;
  servers: PublicServerEntry[];
  lang: Lang;
}> = ({ packName, mcVersion, servers, lang }) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111722]">
      <div className="flex flex-col gap-2 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
            <Globe className="h-5 w-5 text-emerald-500 shrink-0" />
            <span>
              {lang === 'hi'
                ? 'पब्लिक मल्टीप्लेयर सर्वर IPs'
                : 'Public Multiplayer Server IPs'}
            </span>
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {lang === 'hi'
              ? `${packName} (${mcVersion}) जॉइन करने के लिए Minecraft Java → Multiplayer → Add Server में IP पेस्ट करें।`
              : `Paste any address below into Minecraft Java → Multiplayer → Add Server after installing ${packName} (${mcVersion}).`}
          </p>
        </div>

        {servers.length > 0 && (
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0">
            {servers.length}{' '}
            {lang === 'hi'
              ? servers.length === 1
                ? 'पब्लिक सर्वर'
                : 'पब्लिक सर्वर्स'
              : servers.length === 1
              ? 'Public Server'
              : 'Public Servers'}
          </span>
        )}
      </div>

      {servers.length === 0 ? (
        <div className="pt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {lang === 'hi'
            ? `${packName} के लिए स्थायी पब्लिक सर्वर अक्सर बदलते रहते हैं। सक्रिय कम्युनिटी सर्वर IPs के लिए पैक के आधिकारिक Discord पर देखें या दोस्तों के साथ को-ऑप खेलें।`
            : `Static public servers for ${packName} rotate frequently because most groups play via co-op or seasonal SMPs. Check the official pack Discord server list for active seasonal IPs.`}
        </div>
      ) : (
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {servers.map((server) => (
            <div
              key={server.ip}
              className="flex flex-col gap-3 py-4 first:pt-4 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {server.name}
                  </span>
                  <span className="text-xs text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {server.region}
                  </span>
                </div>
                {server.note && (
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {server.note[lang]}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap shrink-0">
                <code className="select-all font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {server.ip}
                </code>
                <CopyIpButton ip={server.ip} lang={lang} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
