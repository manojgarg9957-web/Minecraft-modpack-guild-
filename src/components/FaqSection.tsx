import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faqData';
import { Lang } from '../types/modpack';

interface FaqSectionProps {
  lang: Lang;
  id?: string;
  onOpenContact?: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  lang,
  id = 'home-faq',
  onOpenContact,
}) => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (itemId: string) => {
    setOpenId((prev) => (prev === itemId ? null : itemId));
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mt-14 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111722] sm:p-8"
    >
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-6 dark:border-slate-800 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            {lang === 'hi'
              ? 'अक्सर पूछे जाने वाले प्रश्न'
              : 'Frequently Asked Questions'}
          </p>
          <h2
            id={`${id}-heading`}
            style={{ textWrap: 'balance' }}
            className="font-display mt-1.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            {lang === 'hi'
              ? 'Minecraft मॉडपैक्स और CraftAtlas से जुड़े सवाल'
              : 'Common Questions About Minecraft Modpacks & CraftAtlas'}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            {lang === 'hi'
              ? 'RAM आवश्यकता, Forge बनाम Fabric, SSD स्पीड और हमारे लाइव CurseForge/Modrinth मॉड इंस्पेक्टर से जुड़े उत्तर।'
              : 'Everything you need to know about RAM allocation, mod loaders, hardware fit checks, and inspecting mods inside any Java pack.'}
          </p>
        </div>

        {onOpenContact && (
          <button
            type="button"
            onClick={onOpenContact}
            className="cursor-pointer self-start rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 md:self-auto whitespace-nowrap shrink-0"
          >
            {lang === 'hi' ? 'अपना सवाल पूछें' : 'Ask a Question'}
          </button>
        )}
      </div>

      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openId === item.id;
          const panelId = `${id}-panel-${item.id}`;
          const buttonId = `${id}-btn-${item.id}`;
          return (
            <div key={item.id} className="py-1">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:text-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:hover:text-emerald-400"
                >
                  <span className="flex items-baseline gap-3 text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
                    <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{item.question[lang]}</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform duration-150 shrink-0 ${
                      isOpen ? 'rotate-180 text-emerald-500' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="pb-4 pl-8 pr-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  {item.answer[lang]}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
