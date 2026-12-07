import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Mail, Send } from 'lucide-react';
import { Lang } from '../types/modpack';
import { FaqSection } from './FaqSection';

export type LegalSection = 'about' | 'faq' | 'contact' | 'privacy' | 'disclaimer';

interface LegalInfoViewProps {
  lang: Lang;
  section: LegalSection;
  onSelectSection: (section: LegalSection) => void;
  onBack: () => void;
}

const SECTION_LABELS: Record<LegalSection, { en: string; hi: string }> = {
  about: { en: 'About Us', hi: 'हमारे बारे में (About Us)' },
  faq: { en: 'FAQ', hi: 'सामान्य प्रश्न (FAQ)' },
  contact: { en: 'Contact Us', hi: 'संपर्क करें (Contact Us)' },
  privacy: { en: 'Privacy Policy', hi: 'गोपनीयता नीति (Privacy Policy)' },
  disclaimer: { en: 'Disclaimer', hi: 'अस्वीकरण (Disclaimer)' },
};

export const LegalInfoView: React.FC<LegalInfoViewProps> = ({
  lang,
  section,
  onSelectSection,
  onBack,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Modpack Request');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>
            {lang === 'hi'
              ? 'मॉडपैक्स पर वापस जाएं'
              : 'Back to Modpacks'}
          </span>
        </button>

        {/* Section Switcher */}
        <div
          role="tablist"
          aria-label="Site Information Sections"
          className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#111722]"
        >
          {(['about', 'faq', 'contact', 'privacy', 'disclaimer'] as LegalSection[]).map(
            (key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={section === key}
                onClick={() => {
                  onSelectSection(key);
                  setSubmitted(false);
                }}
                className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  section === key
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {SECTION_LABELS[key][lang]}
              </button>
            )
          )}
        </div>
      </div>

      {/* Main Content Container */}
      {section === 'faq' ? (
        <FaqSection
          lang={lang}
          id="legal-faq"
          onOpenContact={() => onSelectSection('contact')}
        />
      ) : (
        <article className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111722] sm:p-8">
        {section === 'about' && (
          <div className="max-w-3xl space-y-6">
            <div>
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                CraftAtlas · Minecraft Java Edition Encyclopedia
              </p>
              <h1
                style={{ textWrap: 'balance' }}
                className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
              >
                {lang === 'hi'
                  ? 'CraftAtlas के बारे में (About Us)'
                  : 'About CraftAtlas'}
              </h1>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              <p>
                {lang === 'hi'
                  ? 'CraftAtlas Minecraft Java Edition खिलाड़ियों के लिए बनाया गया एक विस्तृत और मुफ्त मॉडपैक विश्वकोश है। हमारा लक्ष्य खिलाड़ियों को यह समझने में मदद करना है कि किसी भी लोकप्रिय CurseForge, Modrinth या FTB मॉडपैक के अंदर कौन-कौन से मॉड्स डाले गए हैं, हर मॉड क्या काम करता है, और उसे चलाने के लिए कितनी RAM व प्रोसेसर की आवश्यकता होती है।'
                  : 'CraftAtlas is a dedicated encyclopedia built for Minecraft Java Edition players who want clear, accurate breakdowns of what sits inside popular modpacks before installing them.'}
              </p>
              <p>
                {lang === 'hi'
                  ? 'अक्सर खिलाड़ियों को बड़े मॉडपैक्स (जैसे All the Mods 10, RLCraft, DawnCraft, Better MC, GT New Horizons) में सैकड़ों मॉड्स की वजह से भ्रम होता है। हम हर पैक के लिए कोर मॉड्स की सूची, पूरा इंस्टॉल मॉड रोस्टर, प्रोग्रेशन गाइड और आपके कंप्यूटर के RAM/CPU/SSD के अनुसार PC कम्पैटिबिलिटी चेकर प्रदान करते हैं।'
                  : 'Instead of guessing through hundreds of `.jar` files, CraftAtlas organizes curated flagship packs across Forge, NeoForge, and Fabric with complete installed mod rosters, progression guides, side-by-side pack comparison, a local PC hardware compatibility checker, and a live CurseForge & Modrinth modpack explorer.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 dark:border-slate-800 sm:grid-cols-3">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {lang === 'hi' ? 'सटीक मॉड सूची' : 'Complete Mod Breakdowns'}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'hi'
                    ? 'टेक, मैजिक, RPG, स्काईब्लॉक और परफॉर्मेंस मॉड्स की स्पष्ट हिंदी व अंग्रेजी जानकारी।'
                    : 'Detailed feature summaries, client/server tags, and pack roles for individual Java mods.'}
                </p>
              </div>
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {lang === 'hi' ? 'PC हार्डवेयर जांच' : 'Hardware Fit Checks'}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'hi'
                    ? 'RAM, Intel/AMD CPU, SSD/HDD और स्टोरेज के आधार पर सही JVM RAM सुझाव।'
                    : 'Evaluate system RAM, CPU tier, SSD vs HDD, and free storage to find playable packs.'}
                </p>
              </div>
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {lang === 'hi' ? 'लाइव पैक एक्सप्लोरर' : 'Live Repository Access'}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'hi'
                    ? 'CurseForge और Modrinth डेटाबेस से सीधे किसी भी पैक के अंदर के सभी मॉड्स देखें।'
                    : 'Inspect real mod lists directly from live CurseForge manifests and Modrinth .mrpack archives.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {section === 'contact' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {lang === 'hi' ? 'सहायता और सुझाव' : 'Support & Suggestions'}
              </p>
              <h1
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
              >
                {lang === 'hi'
                  ? 'हमसे संपर्क करें (Contact Us)'
                  : 'Contact Us'}
              </h1>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'hi'
                  ? 'यदि आप किसी नए CurseForge या Modrinth मॉडपैक को जुड़वाना चाहते हैं, किसी मॉड की जानकारी में सुधार सुझाना चाहते हैं, या वेबसाइट से जुड़ा कोई प्रश्न पूछना चाहते हैं, तो कृपया फॉर्म भरें या सीधे ईमेल करें।'
                  : 'Have a modpack you want added to our curated encyclopedia, noticed an outdated Minecraft version, or have a general inquiry? Reach out using the form or email below.'}
              </p>

              <div className="space-y-3 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
                <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-200">
                  <Mail className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span className="font-mono text-xs sm:text-sm">
                    support@craftatlas.guide
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'hi'
                    ? 'सामान्य उत्तर समय: 24–48 कार्य घंटे।'
                    : 'Typical response window: 24–48 business hours.'}
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6 dark:border-slate-800 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              {submitted ? (
                <div className="space-y-4 py-8">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-5 w-5" />
                    <h2 className="font-display text-lg font-bold">
                      {lang === 'hi'
                        ? 'आपका संदेश प्राप्त हो गया है!'
                        : 'Message Recorded'}
                    </h2>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {lang === 'hi'
                      ? 'सुझाव और संपर्क के लिए धन्यवाद। आप चाहें तो नीचे से दूसरा संदेश भेज सकते हैं।'
                      : 'Thank you for reaching out to CraftAtlas. We review modpack requests and feedback regularly.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {lang === 'hi' ? 'नया संदेश लिखें' : 'Send Another Message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        {lang === 'hi' ? 'आपका नाम' : 'Your Name'}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === 'hi' ? 'पूरा नाम' : 'Alex / Steve'}
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        {lang === 'hi' ? 'ईमेल पता' : 'Email Address'}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {lang === 'hi' ? 'विषय' : 'Topic'}
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
                    >
                      <option value="Modpack Request">
                        {lang === 'hi'
                          ? 'नया मॉडपैक जुड़वाएं'
                          : 'Request a New Modpack'}
                      </option>
                      <option value="Data Correction">
                        {lang === 'hi'
                          ? 'मॉड सूची या RAM सुधार'
                          : 'Report Outdated Mod List / Specs'}
                      </option>
                      <option value="General Inquiry">
                        {lang === 'hi'
                          ? 'सामान्य प्रश्न / विज्ञापन'
                          : 'General Inquiry / Partnerships'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {lang === 'hi' ? 'संदेश' : 'Message'}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        lang === 'hi'
                          ? 'अपना सुझाव या प्रश्न यहाँ लिखें...'
                          : 'Write your modpack request, feedback, or question...'
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B0F15] dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {lang === 'hi' ? 'संदेश भेजें' : 'Send Message'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {section === 'privacy' && (
          <div className="max-w-3xl space-y-6">
            <div>
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Last Updated · December 2026
              </p>
              <h1
                style={{ textWrap: 'balance' }}
                className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
              >
                {lang === 'hi'
                  ? 'गोपनीयता नीति (Privacy Policy)'
                  : 'Privacy Policy'}
              </h1>
            </div>

            <div className="divide-y divide-slate-200 text-sm leading-relaxed text-slate-700 dark:divide-slate-800 dark:text-slate-300">
              <div className="pb-4 space-y-2">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {lang === 'hi'
                    ? '1. हम कौन-सी जानकारी एकत्र करते हैं'
                    : '1. Information We Collect'}
                </h2>
                <p>
                  {lang === 'hi'
                    ? 'CraftAtlas का उपयोग करने के लिए किसी अकाउंट या लॉगिन की आवश्यकता नहीं है। हमारी साइट पर "Check My PC" टूल आपके ब्राउज़र से मिलने वाले बुनियादी हार्डवेयर संकेतों (जैसे अनुमानित RAM व WebGL ग्राफिक्स नाम) की गणना पूरी तरह आपके डिवाइस के भीतर ही करता है—यह डेटा किसी बाहरी सर्वर पर सेव या अपलोड नहीं होता।'
                    : 'CraftAtlas does not require account registration and does not store personal user profiles on a backend database. Hardware checks performed in our PC Compatibility Checker run strictly locally inside your browser and are never transmitted to our servers.'}
                </p>
              </div>

              <div className="py-4 space-y-2">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {lang === 'hi'
                    ? '2. Google AdSense और कुकीज़ (Cookies)'
                    : '2. Google AdSense & Third-Party Advertising Cookies'}
                </h2>
                <p>
                  {lang === 'hi'
                    ? 'यह वेबसाइट विज्ञापन दिखाने के लिए Google AdSense का उपयोग कर सकती है। Google और उसके पार्टनर वेंडर आपकी इस वेबसाइट या अन्य वेबसाइटों पर पिछली विज़िट के आधार पर विज्ञापन दिखाने के लिए कुकीज़ (जैसे DoubleClick/Advertising cookies) का उपयोग कर सकते हैं। उपयोगकर्ता Google Ad Settings पर जाकर पर्सनलाइज्ड विज्ञापन से ऑप्ट-आउट कर सकते हैं।'
                    : 'We use Google AdSense to serve advertisements across the site. Third-party vendors, including Google, use cookies to serve ads based on a visitor’s prior visits to this website or other websites on the internet. Users may opt out of personalized advertising at any time by visiting Google Ads Settings (adssettings.google.com) or aboutads.info.'}
                </p>
              </div>

              <div className="py-4 space-y-2">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {lang === 'hi'
                    ? '3. थर्ड-पार्टी API व बाहरी लिंक'
                    : '3. Third-Party APIs & External Links'}
                </h2>
                <p>
                  {lang === 'hi'
                    ? 'CurseForge & Modrinth Live एक्सप्लोरर सीधे सार्वजनिक डेटा API (api.modpacks.ch और api.modrinth.com) से मॉडपैक्स की सूची लोड करता है। बाहरी CurseForge या Modrinth लिंक पर क्लिक करने पर उन संबंधित प्लेटफ़ॉर्म की अपनी गोपनीयता नीतियां लागू होंगी।'
                    : 'When you use the CurseForge & Modrinth Live explorer, your browser fetches public modpack metadata directly from api.modpacks.ch and api.modrinth.com. External links to CurseForge or Modrinth are governed by their respective privacy policies.'}
                </p>
              </div>

              <div className="pt-4 space-y-2">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {lang === 'hi'
                    ? '4. बच्चों की गोपनीयता और संपर्क'
                    : '4. Children’s Privacy & Consent'}
                </h2>
                <p>
                  {lang === 'hi'
                    ? 'हम जानबूझकर 13 वर्ष से कम आयु के बच्चों से कोई व्यक्तिगत पहचान डेटा एकत्र नहीं करते। यदि आपको गोपनीयता से जुड़ा कोई प्रश्न है, तो कृपया Contact Us पेज के माध्यम से संपर्क करें।'
                    : 'We do not knowingly collect personally identifiable information from children under 13. By using CraftAtlas, you agree to this Privacy Policy. For privacy inquiries, please reach out via our Contact Us page.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {section === 'disclaimer' && (
          <div className="max-w-3xl space-y-6">
            <div>
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Legal Notice & Non-Affiliation
              </p>
              <h1
                style={{ textWrap: 'balance' }}
                className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
              >
                {lang === 'hi'
                  ? 'अस्वीकरण (Disclaimer)'
                  : 'Disclaimer'}
              </h1>
            </div>

            <div className="divide-y divide-slate-200 text-sm leading-relaxed text-slate-700 dark:divide-slate-800 dark:text-slate-300">
              <div className="pb-4 space-y-2">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {lang === 'hi'
                    ? '1. गैर-संबद्धता (Not an Official Minecraft Product)'
                    : '1. No Official Affiliation'}
                </h2>
                <p>
                  {lang === 'hi'
                    ? 'CraftAtlas एक स्वतंत्र, प्रशंसक-निर्मित जानकारीपूर्ण वेबसाइट है। यह वेबसाइट Mojang AB, Microsoft Corporation, CurseForge (Overwolf), Modrinth, या Feed The Beast (FTB) से किसी भी प्रकार से संबद्ध, प्रायोजित या आधिकारिक रूप से समर्थित नहीं है। "Minecraft" Mojang AB का पंजीकृत ट्रेडमार्क है।'
                    : 'CraftAtlas is an independent informational resource and is NOT an official Minecraft product, nor is it approved by, associated with, or endorsed by Mojang AB, Microsoft Corporation, CurseForge (Overwolf), Modrinth, or Feed The Beast. Minecraft is a trademark of Mojang Synergies AB.'}
                </p>
              </div>

              <div className="py-4 space-y-2">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {lang === 'hi'
                    ? '2. मॉडपैक विवरण व हार्डवेयर अनुमान'
                    : '2. Accuracy of Mod Lists & Hardware Estimates'}
                </h2>
                <p>
                  {lang === 'hi'
                    ? 'मॉडपैक्स के अपडेट आने पर उनमें शामिल मॉड्स की संख्या, Java वर्ज़न और RAM आवश्यकताएं समय के साथ बदल सकती हैं। PC कम्पैटिबिलिटी चेकर द्वारा दिखाए गए परिणाम केवल अनुमानित मार्गदर्शन हैं और वास्तविक FPS आपके सिस्टम के बैकग्राउंड ऐप्स, कूलिंग व इन-गेम सेटिंग्स पर निर्भर करते हैं।'
                    : 'Modpack creators frequently update their projects; exact mod counts, Minecraft versions, and recommended RAM values may change between pack updates. Our PC Compatibility Checker provides advisory estimates only—actual frame rates depend on background processes, thermals, and in-game video settings.'}
                </p>
              </div>

              <div className="pt-4 space-y-2">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {lang === 'hi'
                    ? '3. सुरक्षित डाउनलोड चेतावनी'
                    : '3. Official Downloads & External Links'}
                </h2>
                <p>
                  {lang === 'hi'
                    ? 'CraftAtlas सीधे कोई `.jar` या मॉडपैक फ़ाइल होस्ट या वितरित नहीं करता। सभी उपयोगकर्ताओं को सलाह दी जाती है कि वे मॉडपैक्स केवल CurseForge, Modrinth या Prism Launcher जैसे आधिकारिक व सुरक्षित माध्यमों से ही डाउनलोड करें।'
                    : 'CraftAtlas does not host or redistribute modpack archives or `.jar` files. Always download modpacks directly from verified official platforms such as CurseForge, Modrinth, or trusted community launchers.'}
                </p>
              </div>
            </div>
          </div>
        )}
        </article>
      )}
    </section>
  );
};
