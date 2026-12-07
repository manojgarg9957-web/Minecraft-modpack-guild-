import { BilingualText } from '../types/modpack';

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'see-installed-mods',
    question: {
      en: 'How can I see every mod installed inside a CurseForge or Modrinth modpack?',
      hi: 'मैं किसी CurseForge या Modrinth मॉडपैक में डाले गए सभी मॉड्स की सूची कैसे देख सकता हूँ?',
    },
    answer: {
      en: 'Click any modpack in our catalog to open its Core Mods table and Complete Installed Mods Roster. If a pack is not in our curated list, switch to the CurseForge & Live tab to search thousands of packs live and extract the full mod list directly from CurseForge manifests or Modrinth .mrpack archives.',
      hi: 'हमारे कैटलॉग में किसी भी मॉडपैक पर क्लिक करके आप उसके कोर मॉड्स और पूरे इंस्टॉल्ड मॉड्स रोस्टर को देख सकते हैं। यदि कोई पैक यहाँ नहीं है, तो CurseForge & Live टैब में जाकर सीधे लाइव डेटाबेस से किसी भी वर्ज़न के सभी मॉड्स की सूची निकाल सकते हैं।',
    },
  },
  {
    id: 'ram-requirements',
    question: {
      en: 'How much RAM do I need to run Minecraft Java modpacks smoothly?',
      hi: 'Minecraft Java मॉडपैक्स को बिना लैग के चलाने के लिए कितनी RAM चाहिए?',
    },
    answer: {
      en: 'Lightweight Vanilla+ and optimization packs like Fabulously Optimized run well with 2–4 GB allocated RAM (8 GB total system RAM). Medium-to-large packs (150–300 mods) like Better MC or SkyFactory 4 need 6–8 GB allocated on a 12–16 GB PC, while mega packs like All the Mods 9 or ATM10 perform best with 8–10 GB allocated on a 16 GB+ system. Always leave at least 3–4 GB free for Windows/macOS.',
      hi: 'हल्के Vanilla+ और FPS पैक्स (जैसे Fabulously Optimized) 2–4 GB एलोकेटेड RAM में चलते हैं। मध्यम-बड़े पैक्स (Better MC, SkyFactory 4) के लिए 6–8 GB और 350+ मॉड्स वाले मेगा पैक्स (ATM9, ATM10) के लिए 16 GB+ सिस्टम पर 8–10 GB एलोकेटेड RAM सबसे बेहतर रहती है। ऑपरेटिंग सिस्टम के लिए हमेशा 3–4 GB RAM खाली छोड़ें।',
    },
  },
  {
    id: 'forge-neoforge-fabric',
    question: {
      en: 'What is the difference between Forge, NeoForge, and Fabric modpacks?',
      hi: 'Forge, NeoForge और Fabric मॉड लोडर्स में क्या अंतर है?',
    },
    answer: {
      en: 'Forge (1.7.10–1.20.1) powers classic massive tech and RPG packs like RLCraft, GTNH, and ATM9. NeoForge (1.20.4–1.21.1+) is the modern successor to Forge used by newer packs such as All the Mods 10. Fabric is lightweight and fast-loading, powering FPS packs like Fabulously Optimized as well as RPG and tech packs like Prominence II and All of Fabric 7. Mods built for one loader generally do not run on another without compatibility layers.',
      hi: 'Forge (1.7.10–1.20.1) RLCraft और ATM9 जैसे क्लासिक बड़े पैक्स चलाता है। NeoForge (1.21.1+) आधुनिक पैक्स जैसे ATM10 का नया मुख्य लोडर है। Fabric बहुत तेज़ और हल्का है, जिसका उपयोग Fabulously Optimized, Prominence II और All of Fabric 7 में होता है। एक लोडर के मॉड सीधे दूसरे लोडर पर नहीं चलते।',
    },
  },
  {
    id: 'pc-compatibility-checker',
    question: {
      en: 'How does the CraftAtlas PC Compatibility Checker evaluate my computer?',
      hi: 'CraftAtlas का PC कम्पैटिबिलिटी चेकर मेरे कंप्यूटर की जांच कैसे करता है?',
    },
    answer: {
      en: 'Click "Check PC Compatibility" in the toolbar or hero section and select your system RAM, Intel/AMD/Apple processor tier, SSD vs HDD drive, free disk space, and GPU. You can also auto-fill browser hardware hints. CraftAtlas calculates safe JVM memory allocation and grades every modpack as Smooth on Your PC, Playable with Tweaks, or Too Heavy—100% locally in your browser without uploading your specs.',
      hi: '"Check My PC" बटन पर क्लिक करके अपनी RAM, Intel/AMD प्रोसेसर, SSD/HDD, खाली स्टोरेज और GPU चुनें (या ऑटो-डिटेक्ट हिंट्स का उपयोग करें)। यह टूल पूरी तरह आपके ब्राउज़र के भीतर ही गणना करके बताता है कि कौन-सा पैक आराम से चलेगा और किसे कितनी JVM RAM देनी चाहिए।',
    },
  },
  {
    id: 'ssd-vs-hdd',
    question: {
      en: 'Why does having an SSD vs HDD matter for heavy Minecraft modpacks?',
      hi: 'बड़े Minecraft मॉडपैक्स के लिए HDD के मुकाबले SSD क्यों ज़रूरी है?',
    },
    answer: {
      en: 'Large modpacks load 250–450+ mod JAR files, thousands of textures, and region chunk files simultaneously. On a mechanical HDD, launching ATM9 or DawnCraft can take 5–10 minutes and cause micro-stutters while generating or saving new chunks. Moving your launcher instance folder to an NVMe or SATA SSD typically cuts startup time to 45–90 seconds.',
      hi: 'बड़े मॉडपैक्स एक साथ 250–450+ मॉड फ़ाइलें और हजारों टेक्सचर लोड करते हैं। HDD पर गेम स्टार्ट होने में 5–10 मिनट लग सकते हैं और नए चंक सेव करते समय हल्का अटकाव (stutter) आ सकता है, जबकि SSD पर लोडिंग समय घटकर 45–90 सेकंड रह जाता है।',
    },
  },
  {
    id: 'beginner-low-end-packs',
    question: {
      en: 'Which Minecraft modpacks are best for beginners or 8 GB RAM laptops?',
      hi: 'शुरुआती खिलाड़ियों या 8 GB RAM वाले लैपटॉप के लिए कौन-से मॉडपैक्स सबसे अच्छे हैं?',
    },
    answer: {
      en: 'For maximum FPS on 4–8 GB laptops, start with Fabulously Optimized. If you want content with guided quests on 8 GB RAM, try SkyFactory 4, Better MC [FORGE] BMC4, or Cobblemon. Use our PC Compatibility filter ("Compatible with My PC") to automatically hide packs that exceed your hardware limits.',
      hi: '4–8 GB RAM वाले लैपटॉप पर बेहतरीन FPS के लिए Fabulously Optimized से शुरुआत करें। यदि आप 8 GB RAM में भरपूर एडवेंचर या स्काईब्लॉक चाहते हैं, तो SkyFactory 4, Better MC (BMC4) या Cobblemon आज़माएं और "मेरे PC पर चलने वाले" फ़िल्टर का उपयोग करें।',
    },
  },
  {
    id: 'compare-modpacks',
    question: {
      en: 'Can I compare two modpacks side-by-side before choosing one?',
      hi: 'क्या मैं चुनने से पहले दो मॉडपैक्स की सीधी तुलना कर सकता हूँ?',
    },
    answer: {
      en: 'Yes. Open the Compare Packs tab from the top navigation to pick any two curated modpacks. CraftAtlas displays their Java versions, loaders, total mod counts, RAM targets, shared mods present in both packs, and unique mods exclusive to each pack.',
      hi: 'हाँ। ऊपर दिए गए "तुलना करें (Compare Packs)" टैब में जाकर आप किन्हीं भी दो मॉडपैक्स को चुन सकते हैं और देख सकते हैं कि दोनों में कौन से मॉड कॉमन हैं तथा प्रत्येक पैक में कौन से खास मॉड अलग हैं।',
    },
  },
  {
    id: 'safe-downloads',
    question: {
      en: 'Does CraftAtlas host mod files or replace official launchers?',
      hi: 'क्या CraftAtlas सीधे मॉड फ़ाइलें होस्ट करता है?',
    },
    answer: {
      en: 'No. CraftAtlas is an informational reference encyclopedia and live manifest inspector. We do not host or redistribute .jar files. Every pack links out to official CurseForge or Modrinth pages so you can install safely via the CurseForge App, Modrinth App, or Prism Launcher.',
      hi: 'नहीं। CraftAtlas केवल एक जानकारीपूर्ण विश्वकोश और मॉड-लिस्ट इंस्पेक्टर है। हम कोई `.jar` फ़ाइल होस्ट नहीं करते और हमेशा आधिकारिक CurseForge या Modrinth पेज का लिंक देते हैं ताकि आप सुरक्षित रूप से इंस्टॉल कर सकें।',
    },
  },
];
