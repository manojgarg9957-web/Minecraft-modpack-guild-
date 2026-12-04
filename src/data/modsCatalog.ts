import { ModEntry } from '../types/modpack';

export const MODS_CATALOG: ModEntry[] = [
  // TECH & AUTOMATION
  {
    id: 'create',
    name: 'Create',
    author: 'simibubi',
    category: 'tech',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'घूमने वाले गियर्स, वाटरव्हील, कन्वेयर बेल्ट, ट्रेन और मैकेनिकल आर्म्स के ज़रिए विज़ुअल ऑटोमेशन और इंजीनियरिंग जोड़ता है।',
      en: 'Adds kinetic rotational engineering using cogwheels, waterwheels, conveyor belts, trains, and mechanical arms.',
    },
    keyFeatures: {
      hi: ['घूमने वाली मशीनें व स्ट्रेस यूनिट्स (SU)', 'ऑटोमेटिक ट्रेन नेटवर्क व फैक्ट्री बेल्ट', 'स्कीमैटिकैनन से बिल्डिंग प्रिंटिंग'],
      en: ['Rotational kinetics & Stress Units (SU)', 'Working automated trains & belts', 'Schematicannon blueprint builder'],
    },
    whyIncluded: {
      hi: 'बिना बोरिंग केबलों के सुंदर, लाइव चलती हुई फैक्ट्रियां और ट्रेनें बनाने के लिए।',
      en: 'Powers early-to-mid game kinetic factories, ore processing, and train logistics.',
    },
  },
  {
    id: 'mekanism',
    name: 'Mekanism',
    author: 'bradyaidanc',
    category: 'tech',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'हाई-टेक इंडस्ट्री मॉड जिसमें 5x ओर प्रोसेसिंग, फ्यूजन रिएक्टर, जेटपैक, Mekasuit और डिजिटल माइनर शामिल हैं।',
      en: 'High-tech industrial suite featuring up to 5x ore processing, fusion reactors, Digital Miner, and Mekasuit armor.',
    },
    keyFeatures: {
      hi: ['5x तक ओर मल्टीप्लिकेशन चेन', 'फ्यूजन व फिशन रिएक्टर ऊर्जा', 'Meka-Tool और पूर्ण इम्युनिटी Mekasuit'],
      en: ['5x ore processing chemical chain', 'Fission & Fusion reactor power', 'Meka-Tool & modular Mekasuit'],
    },
    whyIncluded: {
      hi: 'एंडगेम में भारी मात्रा में बिजली और दुर्लभ संसाधन प्रोसेस करने के लिए मुख्य इंजन।',
      en: 'Core endgame power generation and heavy resource processing backbone.',
    },
  },
  {
    id: 'thermal-expansion',
    name: 'Thermal Series (Expansion)',
    author: 'KingLemming',
    category: 'tech',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'Pulverizer, Redstone Furnace, Phytogenic Insulator और फ्लक्स कैपेसिटर जैसी भरोसेमंद RF मशीनों का क्लासिक संग्रह।',
      en: 'Classic Redstone Flux machinery suite with Pulverizers, Induction Smelters, and Phytogenic Insolators.',
    },
    keyFeatures: {
      hi: ['ऑटोमेटिक क्रॉप ग्रोथ (Phytogenic Insulator)', 'ऑगमेंट स्लॉट्स से मशीन अपग्रेड', 'Dynamo जनरेटर्स व फ्लक्स बैटरियां'],
      en: ['Automated crop chambers', 'Upgradeable machine augments', 'Dynamo power & Flux storage'],
    },
    whyIncluded: {
      hi: 'मिड-गेम में सरल, संतुलित और तेज़ ऑटोमेशन मशीनें प्रदान करता है।',
      en: 'Reliable mid-game RF processing, alloy smelting, and automated farming.',
    },
  },
  {
    id: 'industrial-foregoing',
    name: 'Industrial Foregoing',
    author: 'Buuz135',
    category: 'tech',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'Mob Crusher, Laser Drill (वॉइड माइनिंग), ऑटो-ब्रीडर और लेटेक्स/प्लास्टिक उत्पादन की आधुनिक मशीनें जोड़ता है।',
      en: 'Modern automation for mob farming, Laser Drill void ore mining, tree harvesting, and plastic crafting.',
    },
    keyFeatures: {
      hi: ['Mob Duplicator व Mob Crusher', 'Laser Drill से अनंत ओर्स', 'Plant Gatherer व Sower ऑटो-फार्म'],
      en: ['Mob Duplicator & Essence farming', 'Void Laser Drill ore generation', 'Automated planting & harvesting'],
    },
    whyIncluded: {
      hi: 'एसेंस आधारित मॉब फार्म और ऑटोमेटिक रिसोर्स माइनिंग के लिए।',
      en: 'Essential for automated mob farms, pink slime, and void laser mining.',
    },
  },
  {
    id: 'immersive-engineering',
    name: 'Immersive Engineering',
    author: 'BluSunrize',
    category: 'tech',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'रेट्रो-इंडस्ट्रियल मल्टीब्लॉक मशीनें, लटकते बिजली के तार, बायोडीज़ल जनरेटर और गार्डन क्लोच प्रदान करता है।',
      en: 'Retro-industrial multiblock machines, hanging power lines, biodiesel engines, and the Garden Cloche.',
    },
    keyFeatures: {
      hi: ['Crusher व Arc Furnace मल्टीब्लॉक्स', 'लटकते HV/MV/LV वायर पोल्स', 'Garden Cloche कॉम्पैक्ट फार्म'],
      en: ['Large multiblock Crusher & Arc Furnace', 'Realistic hanging wire networks', 'Garden Cloche compact crop grower'],
    },
    whyIncluded: {
      hi: 'शुरुआती स्टील निर्माण और रियलिस्टिक इंडस्ट्रियल बेस बनाने के लिए।',
      en: 'Bridges early iron age to heavy steel and realistic electrical distribution.',
    },
  },
  {
    id: 'gregtech-ceu',
    name: 'GregTech CEu / GregTech',
    author: 'GregoriusT / KilaBash',
    category: 'tech',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'अत्यंत गहरी केमिस्ट्री, वोल्टेज टियर (LV से UHV तक), ओर्स वेन्स और जटिल इंडस्ट्रियल प्रोसेसिंग चेन वाला मॉड।',
      en: 'Deep chemical engineering and tiered voltage progression (LV through UHV) with realistic ore veins.',
    },
    keyFeatures: {
      hi: ['हज़ारों रासायनिक व धातु मिश्रण रेसिपीज़', 'वोल्टेज टियर व ट्रांसफॉर्मर सिस्टम', 'बड़े मल्टीब्लॉक क्लीनरूम व ब्लास्ट फर्नेस'],
      en: ['Deep chemical & metallurgical lines', 'Tiered voltage machinery (LV–UHV)', 'Cleanrooms & Electric Blast Furnaces'],
    },
    whyIncluded: {
      hi: 'सबसे लंबी और चुनौतीपूर्ण इंजीनियरिंग प्रोग्रेशन (GregStar / Stargate) देने के लिए।',
      en: 'Defines hardcore multi-hundred-hour industrial engineering progression.',
    },
  },
  {
    id: 'ad-astra',
    name: 'Ad Astra',
    author: 'AlexNijjar',
    category: 'tech',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'रॉकेट बनाकर चांद, मंगल, शुक्र, बुध और Glacio जैसे ग्रहों पर जाने, स्पेस सूट और ऑक्सीजन सिस्टम बनाने का मॉड।',
      en: 'Build rockets, space suits, and oxygen seals to explore the Moon, Mars, Venus, Mercury, and Glacio.',
    },
    keyFeatures: {
      hi: ['टियर 1 से टियर 4 तक रॉकेट्स', 'ऑक्सीजन लोडर व स्पेस स्टेशन', 'Desh, Ostrum और Calorite ओर्स'],
      en: ['Tier 1–4 spacecraft & launchpads', 'Oxygen distribution & space stations', 'Planetary ores & zero-gravity'],
    },
    whyIncluded: {
      hi: 'अंतरिक्ष यात्रा और दूसरे ग्रहों के दुर्लभ खनिज हासिल करने के लिए।',
      en: 'Unlocks space travel, orbital bases, and alien-planet progression ores.',
    },
  },
  {
    id: 'tech-reborn',
    name: 'Tech Reborn',
    author: 'modmuss50',
    category: 'tech',
    loaders: ['Fabric'],
    side: 'Both',
    summary: {
      hi: 'IndustrialCraft 2 की परंपरा पर आधारित Fabric का प्रमुख टेक मॉड, जिसमें Matter Fabricator और Fusion Reactor हैं।',
      en: 'Fabric tech powerhouse inspired by classic IC2/GregTech with Matter Fabricators and Fusion Reactors.',
    },
    keyFeatures: {
      hi: ['Industrial Grinder व Centrifuge', 'Quantum Suit आर्मर', 'Fusion Control Computer ऊर्जा'],
      en: ['Industrial Grinder & Blast Furnace', 'Quantum Suit armor & Nano Saber', 'High-output Fusion Reactors'],
    },
    whyIncluded: {
      hi: 'Fabric मॉडपैक्स में भारी बिजली और मशीनरी ऑटोमेशन देने के लिए।',
      en: 'Serves as the core industrial machinery pillar in Fabric modpacks.',
    },
  },
  {
    id: 'flux-networks',
    name: 'Flux Networks',
    author: 'SonarSonic',
    category: 'tech',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'बिना किसी तार के सभी डाइमेंशन्स में वायरलेस एनर्जी ट्रांसफर और वायरलेस इन्वेंटरी चार्जिंग देता है।',
      en: 'Zero-loss wireless energy transfer across dimensions plus wireless player inventory charging.',
    },
    keyFeatures: {
      hi: ['अनलिमिटेड RF/FE ट्रांसफर रेट', 'क्रॉस-डाइमेंशन एनर्जी नेटवर्क', 'इन्वेंटरी व जेटपैक वायरलेस चार्जिंग'],
      en: ['Unlimited wireless FE throughput', 'Cross-dimensional power sharing', 'Auto-charges armor & held tools'],
    },
    whyIncluded: {
      hi: 'पूरे बेस और अलग-अलग डाइमेंशन्स की मशीनों को तारों के जाल से मुक्त रखने के लिए।',
      en: 'Eliminates cable clutter by powering machines and gear wirelessly.',
    },
  },
  {
    id: 'powah',
    name: 'Powah!',
    author: 'owmii',
    category: 'tech',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'सरल और स्केलेबल रिएक्टर्स, सोलर पैनल, थर्मो जनरेटर्स और Player Transmitter जोड़ता है।',
      en: 'Clean, scalable power generation featuring multi-tier Reactors, Solar Panels, and Ender Cells.',
    },
    keyFeatures: {
      hi: ['Nitro टियर तक पावर अपग्रेड', 'सुरक्षित कॉम्पैक्ट Reactor मल्टीब्लॉक', 'लावा से चलने वाला Thermo Generator'],
      en: ['Starter to Nitro power tiers', 'Safe compact multiblock Reactors', 'Passive Thermo Generators'],
    },
    whyIncluded: {
      hi: 'शुरुआती से लेकर लेट-गेम तक साफ-सुथरी ऊर्जा उत्पादन प्रणाली देने के लिए।',
      en: 'Provides straightforward early-to-late game energy generation.',
    },
  },
  {
    id: 'extreme-reactors',
    name: 'Extreme Reactors',
    author: 'ZeroNoRyouki',
    category: 'tech',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'कस्टम साइज़ के यूरेनियम/येल्लोरियम रिएक्टर्स और स्टीम टर्बाइन बनाकर लाखों FE/tick बिजली पैदा करता है।',
      en: 'Customizable multiblock Uranium reactors and massive steam turbines producing millions of FE/tick.',
    },
    keyFeatures: {
      hi: ['कस्टम आकार के Reactor व Turbine', 'कूलैंट के रूप में पानी या लिक्विड मेटल', 'ऑटोमेटिक कंट्रोल रॉड्स'],
      en: ['Custom-sized reactors & turbines', 'Liquid & vapor coolant mechanics', 'Redstone-regulated fuel rods'],
    },
    whyIncluded: {
      hi: 'मिड से लेट-गेम में स्थिर और विशाल पावर बैकबोन के लिए।',
      en: 'Generates huge, steady power reserves for mega-bases.',
    },
  },
  {
    id: 'pneumaticcraft',
    name: 'PneumaticCraft: Repressurized',
    author: 'desht',
    category: 'tech',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'हवा के दबाव (Air Pressure), ड्रोन ऑटोमेशन, प्लास्टिक और प्रोग्रामेबल रोबोट्स पर आधारित अनोखा टेक मॉड।',
      en: 'Compressed air pressure tech featuring programmable drones, PCB etching, and pneumatic armor.',
    },
    keyFeatures: {
      hi: ['कस्टमाइज़ेबल लॉजिस्टिक ड्रोन्स', 'Pressure Chamber से क्राफ्टिंग', 'थर्मो न्यूमैटिक प्रोसेसिंग'],
      en: ['Programmable utility drones', 'Pressure Chamber compression', 'Pneumatic Armor with HUD upgrades'],
    },
    whyIncluded: {
      hi: 'एक्सपर्ट पैक्स में क्रिएटिव दबाव-आधारित क्राफ्टिंग और ड्रोन लॉजिस्टिक्स के लिए।',
      en: 'Adds unique thermodynamic and drone-based engineering challenges.',
    },
  },
  {
    id: 'galacticraft',
    name: 'Galacticraft / GalaxySpace',
    author: 'micdoodle8',
    category: 'tech',
    loaders: ['Forge'],
    side: 'Both',
    summary: {
      hi: 'क्लासिक स्पेस मॉड जो NASA वर्कबेंच, टियर वाले रॉकेट्स, मून डंजन्स और स्पेस स्टेशन जोड़ता है।',
      en: 'Classic space exploration mod adding the NASA Workbench, tiered rockets, Moon dungeons, and space stations.',
    },
    keyFeatures: {
      hi: ['मून, मार्स और एस्टेरॉयड्स', 'ऑक्सीजन सीलर व थर्मल पैडिंग', 'स्पेस बॉस डंजन्स'],
      en: ['Moon, Mars, and Asteroids', 'Oxygen sealers & thermal armor', 'Dungeon boss schematics'],
    },
    whyIncluded: {
      hi: '1.12.2 व 1.7.10 के प्रमुख प्रोग्रेशन पैक्स में एंडगेम अंतरिक्ष चरण के लिए।',
      en: 'Cornerstone endgame planetary progression in classic tech packs.',
    },
  },
  {
    id: 'nuclearcraft',
    name: 'NuclearCraft',
    author: 'turbodiesel4598',
    category: 'tech',
    loaders: ['Forge'],
    side: 'Both',
    summary: {
      hi: 'वास्तविक न्यूक्लियर फिजिक्स, आइसोटोप प्रोसेसिंग, रेडिएशन और कूलर डिज़ाइन वाले फिशन व फ्यूजन रिएक्टर्स।',
      en: 'Detailed nuclear physics mod with isotope fuels, fission reactor heat puzzles, and radiation mechanics.',
    },
    keyFeatures: {
      hi: ['कस्टम रिएक्टर कूलर प्लेसमेंट', 'विभिन्न यूरेनियम/थोरियम आइसोटोप्स', 'हाई-स्पीड पार्टिकल कोलाइडर'],
      en: ['Strategic reactor cooler layouts', 'Realistic nuclear fuel cycles', 'Salt-cooled & fusion reactors'],
    },
    whyIncluded: {
      hi: 'टेक व स्काईब्लॉक पैक्स में पज़ल-आधारित हाई-पावर जनरेशन के लिए।',
      en: 'Rewards careful engineering with massive power and endgame isotopes.',
    },
  },
  {
    id: 'ender-io',
    name: 'Ender IO',
    author: 'CrazyPants / SleepyTrousers',
    category: 'tech',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'एक ही ब्लॉक स्पेस में आइटम, फ्लूइड, एनर्जी और रेडस्टोन कंड्यूट्स चलाने वाली कॉम्पैक्ट वायरिंग और मशीनें।',
      en: 'Famous for multi-conduit bundles sharing a single block space alongside Alloy Smelters and Powered Spawners.',
    },
    keyFeatures: {
      hi: ['सिंगल-ब्लॉक स्पेस में 4 तरह की केबल्स', 'Alloy Smelter व SAG Mill', 'Powered Spawner व Dark Steel आर्मर'],
      en: ['Bundled item/fluid/energy conduits', 'SAG Mill & Alloy Smelter', 'Powered Spawners & Travel Anchors'],
    },
    whyIncluded: {
      hi: 'साफ-सुथरी और कॉम्पैक्ट केबल वायरिंग और कस्टम स्पॉनर्स के लिए।',
      en: 'Best-in-class compact conduit wiring and teleportation anchors.',
    },
  },
  {
    id: 'mystical-agriculture',
    name: 'Mystical Agriculture',
    author: 'BlakeBr0',
    category: 'farming',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'डायमंड, नेदराइट, आयरन, क्रिपर और अन्य संसाधनों के बीज उगाकर खेती से असीमित ओर्स और लूट प्राप्त करें।',
      en: 'Grow Resource Seeds for Diamonds, Netherite, Iron, and mob drops directly on farmland.',
    },
    keyFeatures: {
      hi: ['100+ प्रकार के रिसोर्स सीड्स', 'Inferium से Supremium तक अपग्रेड', 'क्रिएटिव फ्लाइट देने वाला Supremium आर्मर'],
      en: ['100+ crop types for ores & mob loot', 'Inferium to Insanium tier ladder', 'Flight-enabled Supremium armor'],
    },
    whyIncluded: {
      hi: 'माइनिंग के बजाय तेज़ खेती द्वारा बड़े पैमाने पर संसाधन उत्पादन के लिए।',
      en: 'Replaces repetitive mining with scalable automated resource crops.',
    },
  },

  // STORAGE & LOGISTICS
  {
    id: 'ae2',
    name: 'Applied Energistics 2 (AE2)',
    author: 'AlgorithmX2 / Technici4n',
    category: 'storage',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'डिजिटल ME नेटवर्क, हार्ड ड्राइव (Storage Cells) में लाखों आइटम स्टोरेज और एडवांस्ड ऑटो-क्राफ्टिंग सिस्टम।',
      en: 'Digital matter-energy storage storing millions of items on disks with pattern-based auto-crafting.',
    },
    keyFeatures: {
      hi: ['ME Controller व P2P चैनल नेटवर्क', 'Molecular Assembler ऑटो-क्राफ्टिंग', 'वायरलेस क्रॉस-डाइमेंशन टर्मिनल'],
      en: ['Channel-based ME networks', 'Automated multi-step pattern crafting', 'Spatial storage & wireless terminals'],
    },
    whyIncluded: {
      hi: 'सैकड़ों मॉड्स के हज़ारों आइटम्स को एक सर्च बार में स्टोर और ऑटो-क्राफ्ट करने के लिए।',
      en: 'Industry standard for endgame digital storage and recursive auto-crafting.',
    },
  },
  {
    id: 'refined-storage',
    name: 'Refined Storage',
    author: 'raoulvdberge',
    category: 'storage',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'बिना चैनल लिमिट के सरल डिजिटल आइटम व फ्लूइड स्टोरेज सिस्टम और आसान ऑटो-क्राफ्टिंग।',
      en: 'Streamlined digital item and fluid storage network without channel limits and intuitive auto-crafting.',
    },
    keyFeatures: {
      hi: ['64k आइटम व फ्लूइड स्टोरेज डिस्क', 'सरल Crafter ऑटो-क्राफ्टिंग', 'Exporters, Importers व External Storage'],
      en: ['64k item & fluid storage disks', 'Channel-free simple cabling', 'Pattern-based Crafter automation'],
    },
    whyIncluded: {
      hi: 'जो खिलाड़ी AE2 के चैनल्स के बिना तेज़ डिजिटल स्टोरेज चाहते हैं उनके लिए।',
      en: 'Accessible digital storage alternative for mid-game bases.',
    },
  },
  {
    id: 'sophisticated-backpacks',
    name: 'Sophisticated Backpacks',
    author: 'P3pp3rF1y',
    category: 'storage',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'अपग्रेडेबल बैकपैक जिनमें मैग्नेट, ऑटो-फीडिंग, क्राफ्टिंग टेबल, स्मेल्टिंग और बड़े स्टैक अपग्रेड लगते हैं।',
      en: 'Upgradeable backpacks featuring magnet pickup, auto-feeding, portable smelting, and stack multipliers.',
    },
    keyFeatures: {
      hi: ['Iron से Netherite तक स्टोरेज स्लॉट्स', 'बैकपैक के अंदर स्टैक अपग्रेड्स', 'मैग्नेट, टूल स्वैपर व ज्यूकबॉक्स अपग्रेड'],
      en: ['Leather to Netherite capacity tiers', 'Stack size multiplier upgrades', 'Built-in crafting, furnace & magnet'],
    },
    whyIncluded: {
      hi: 'एक्सप्लोरेशन और डंजन लूट के दौरान इन्वेंटरी भरने की समस्या खत्म करता है।',
      en: 'Essential mobile inventory solution for dungeon crawling and exploration.',
    },
  },
  {
    id: 'compact-machines',
    name: 'Compact Machines',
    author: 'Davenonymous',
    category: 'storage',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'एक छोटे 1x1 ब्लॉक के अंदर पूरा कमरा (13x13x13 तक) बनाकर अपनी फैक्ट्री को साफ और लैग-फ्री रखें।',
      en: 'Build entire rooms and factories inside a single 1x1 block via pocket dimensions.',
    },
    keyFeatures: {
      hi: ['Tiny से Maximum (13x13) तक साइज़', 'बाहर और अंदर के बीच Tunnel कनेक्शन', 'बेस में जगह और FPS की बचत'],
      en: ['Pocket rooms up to 13x13x13', 'Side tunnels for items, fluids & power', 'Reduces visual lag in base'],
    },
    whyIncluded: {
      hi: 'स्काईब्लॉक और टेक पैक्स में जटिल मशीन सेटअप को 1 ब्लॉक में समेटने के लिए।',
      en: 'Keeps complex machinery tidy inside single-block pocket dimensions.',
    },
  },

  // MAGIC & ARCANE
  {
    id: 'botania',
    name: 'Botania',
    author: 'Vazkii',
    category: 'magic',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'जादुई फूलों से Mana ऊर्जा बनाकर ऑटोमेशन, शक्तिशाली ट्रिंकेट्स, Terra Blade और Gaia Guardian बॉस फाइट देता है।',
      en: 'Botanical tech-magic mod using Mana-generating flowers, Terra Steel gear, and the Gaia Guardian boss.',
    },
    keyFeatures: {
      hi: ['Endoflame व Kekimurus जैसे Mana फूल', 'Alfheim पोर्टल और Elven ट्रेड', 'Ring of Odin, Soujourner Sash व Terra Shatterer'],
      en: ['Mana-generating floral automation', 'Elven Alfheim trade portal', 'Iconic mobility baubles & Gaia boss'],
    },
    whyIncluded: {
      hi: 'प्रकृति-थीम वाले मैजिक ऑटोमेशन और क्रिएटिव बाउबल्स के लिए।',
      en: 'Blends natural aesthetics with clever redstone-driven automation.',
    },
  },
  {
    id: 'ars-nouveau',
    name: 'Ars Nouveau',
    author: 'baileyholl2',
    category: 'magic',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'अपनी खुद की कस्टम Spell बनाओ — टेलीपोर्ट, हीलिंग, माइनिंग लेज़र या विस्फोट, साथ ही प्यारे Starbuncle हेल्पर क्रिएचर्स।',
      en: 'Craft custom modular spells for mining, flight, combat, and healing alongside helpful Starbuncle familiars.',
    },
    keyFeatures: {
      hi: ['कस्टम Glyph कॉम्बिनेशन Spellbook', 'Starbuncle, Drygmy व Whirlisprig ऑटोमेशन', 'Source ऊर्जा और Ritual Braziers'],
      en: ['Modular custom spell crafting', 'Magical creature item & mob automation', 'Source jars & ritual magic'],
    },
    whyIncluded: {
      hi: 'खिलाड़ियों को लचीला जादू, उड़ान और बिना मशीन के ऑटोमेशन देता है।',
      en: 'Offers creative custom spells and charming magical automation.',
    },
  },
  {
    id: 'thaumcraft',
    name: 'Thaumcraft',
    author: 'Azanor',
    category: 'magic',
    loaders: ['Forge'],
    side: 'Both',
    summary: {
      hi: 'Thaumonomicon रिसर्च, Essentia एल्केमी, Golem वर्कर और Warp/Eldritch डाइमेंशन वाला महान क्लासिक मैजिक मॉड।',
      en: 'Legendary research-driven arcane mod featuring Essentia alchemy, Golem workers, and Eldritch lore.',
    },
    keyFeatures: {
      hi: ['Thaumometer से चीज़ें स्कैन करना', 'Infusion Altar पर जादुई उपकरण बनाना', 'Golem ऑटोमेशन व Arcane Infusion'],
      en: ['Aspect scanning & research minigame', 'Runic Infusion Altar crafting', 'Customizable Golem servants'],
    },
    whyIncluded: {
      hi: 'क्लासिक 1.7.10 व 1.12.2 पैक्स में रहस्यमयी जादू और प्रोग्रेशन की आत्मा।',
      en: 'Iconic atmospheric magic progression in GTNH and classic Forge packs.',
    },
  },
  {
    id: 'astral-sorcery',
    name: 'Astral Sorcery',
    author: 'HellFirePvP',
    category: 'magic',
    loaders: ['Forge'],
    side: 'Both',
    summary: {
      hi: 'आसमान के तारों और नक्षत्रों (Constellations) की रोशनी से Starlight ऊर्जा इकट्ठा करके पर्क ट्री और शक्तियां पाएं।',
      en: 'Harness starlight and constellations for powerful player perk trees, rituals, and luminous altars.',
    },
    keyFeatures: {
      hi: ['टेलीस्कोप से नक्षत्रों की खोज', 'Player Attunement पर्क ट्री', 'Starmetal व Crystal टूल्स'],
      en: ['Telescope constellation discovery', 'RPG-like player perk constellation tree', 'Starlight rituals & mineral conversion'],
    },
    whyIncluded: {
      hi: 'रात के आकाश से जुड़े सुंदर स्ट्रक्चर और स्थायी खिलाड़ी अपग्रेड्स देता है।',
      en: 'Rewards stargazing with potent permanent player buffs and rituals.',
    },
  },
  {
    id: 'blood-magic',
    name: 'Blood Magic',
    author: 'WayofTime',
    category: 'magic',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'Life Essence (LP), Blood Altar, Living Armor और Demon Will पर आधारित गहरा अनुष्ठानिक जादू मॉड।',
      en: 'Ritualistic arcane art powered by Life Essence, Blood Altars, Sentient weapons, and Living Armor.',
    },
    keyFeatures: {
      hi: ['टियर 1 से टियर 6 Blood Altar', 'इवॉल्व होने वाला Living Armor', 'मेटियोर समन करने वाले Rituals'],
      en: ['Tier 1–6 Blood Altar structures', 'Adaptive Living Armor upgrades', 'Meteor summoning & ore rituals'],
    },
    whyIncluded: {
      hi: 'एक्सपर्ट व प्रोग्रेशन पैक्स में रिस्क-रिवॉर्ड मैजिक और मेटियोर माइनिंग के लिए।',
      en: 'Classic progression mod offering adaptive armor and ritual meteor mining.',
    },
  },
  {
    id: 'irons-spells',
    name: "Iron's Spells 'n Spellbooks",
    author: 'iron431',
    category: 'magic',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'आधुनिक RPG स्टाइल स्पेलकास्टिंग जिसमें फायर, आइस, लाइटनिंग और ब्लड मैजिक, विज़ार्ड टावर्स और बॉस शामिल हैं।',
      en: 'Modern RPG spellcasting featuring Fire, Ice, Lightning, and Eldritch schools with wizard towers and bosses.',
    },
    keyFeatures: {
      hi: ['50+ एनिमेटेड कॉम्बैट स्पेल्स', 'Dead King बॉस व Arcane संरचनाएं', 'मैज आर्मर सेट और स्पेल स्क्रॉल'],
      en: ['50+ animated RPG combat spells', 'Dead King boss & Evoker forts', 'Craftable Spellbooks & Wizard robes'],
    },
    whyIncluded: {
      hi: '1.20.1 के RPG और किचन-सिंक पैक्स में सबसे रोमांचक मैजिक कॉम्बैट जोड़ता है।',
      en: 'Brings fluid RPG spell combat and magic loot dungeons to modern packs.',
    },
  },
  {
    id: 'occultism',
    name: 'Occultism',
    author: 'kli_kli',
    category: 'magic',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'चॉक से पेंटाग्राम बनाकर जिन्न व स्पिरिट्स को बुलाएं जो माइनिंग, स्मेल्टिंग और मैजिकल स्टोरेज संभालते हैं।',
      en: 'Draw chalk circles to summon spirits and djinni that mine ores, crush ingots, and manage dimensional storage.',
    },
    keyFeatures: {
      hi: ['Dimensional Storage Actuator', 'Otherworld वृक्ष व Iesnium ओर', '6x तक ओर क्रशिंग स्पिरिट्स'],
      en: ['Dimensional item storage matrix', 'Automated spirit miners & crushers', 'Summoned flying/helper familiars'],
    },
    whyIncluded: {
      hi: 'मैजिक-फोकस्ड स्टोरेज और शुरुआती ओर मल्टीप्लिकेशन का बेहतरीन साधन।',
      en: 'Offers magical dimensional storage and early spirit ore crushers.',
    },
  },

  // ADVENTURE, DUNGEONS & DIMENSIONS
  {
    id: 'twilight-forest',
    name: 'The Twilight Forest',
    author: 'Benimatic',
    category: 'adventure',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'एक पूरा नया रहस्यमयी डाइमेंशन जिसमें Naga, Lich, Hydra, Ur-Ghast और Snow Queen जैसे स्टेज-बाय-स्टेज बॉस हैं।',
      en: 'Classic progression dimension filled with dense twilight woods, mazes, and iconic bosses like the Naga, Lich, and Hydra.',
    },
    keyFeatures: {
      hi: ['8+ बॉस डंजन्स व ट्रॉफी प्रोग्रेशन', 'Uncrafting Table व Unbreakable आइटम्स', 'Aurora Palace व Dark Tower'],
      en: ['Structured multi-boss progression', 'Uncrafting Table & Naga armor', 'Massive Twilight Lich & Hydra arenas'],
    },
    whyIncluded: {
      hi: 'एडवेंचर और प्रोग्रेशन पैक्स में मध्य-गेम बॉस फाइट्स और एक्सप्लोरेशन के लिए।',
      en: 'Beloved mid-game boss dimension across Forge and Fabric modpacks.',
    },
  },
  {
    id: 'aether',
    name: 'The Aether',
    author: 'The Aether Team',
    category: 'adventure',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'ग्लोस्टोन व पानी से पोर्टल बनाकर स्वर्गीय उड़ते द्वीपों की दुनिया में जाएं, Moa पक्षी पालें और Valkyrie क्वीन से लड़ें।',
      en: 'Build the iconic Glowstone portal to reach sky islands with flying pigs, Moa mounts, and Bronze/Silver/Gold dungeons.',
    },
    keyFeatures: {
      hi: ['तीन अलग बॉस डंजन्स (Slider, Valkyrie, Sun Spirit)', 'Gravitite, Zanite व Valkyrie उपकरण', 'Moa ब्रीडिंग व फ्लाइंग माउंट्स'],
      en: ['Three tiered sky dungeons', 'Gravitite anti-gravity tools', 'Tameable Moa gliding mounts'],
    },
    whyIncluded: {
      hi: 'ओवरवर्ल्ड से ऊपर उड़ती हुई शांत लेकिन चुनौतीपूर्ण दुनिया जोड़ता है।',
      en: 'Adds a beloved classic sky dimension with unique gear and bosses.',
    },
  },
  {
    id: 'deeper-and-darker',
    name: 'Deeper and Darker',
    author: 'KyaniteMods',
    category: 'adventure',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'Ancient City के बड़े पोर्टल को खोलकर "The Otherside" नाम का डरावना Sculk डाइमेंशन एक्सप्लोर करें।',
      en: 'Activates the Ancient City portal leading to The Otherside, a dangerous sculk-filled dimension beyond the Warden.',
    },
    keyFeatures: {
      hi: ['Warden हार्ट से पोर्टल एक्टिवेशन', 'Warden आर्मर और टूल्स', 'Shattered व Shriek Worm नए मॉब्स'],
      en: ['Ancient City portal unlocked by Warden', 'High-tier Warden armor & tools', 'Echoing Forest & Blooming Caverns'],
    },
    whyIncluded: {
      hi: 'नेदराइट के बाद एक नया हाई-रिस्क डाइमेंशन और बेहतर गियर देता है।',
      en: 'Expands Deep Dark lore into a full post-Netherite endgame dimension.',
    },
  },
  {
    id: 'cataclysm',
    name: "L_Ender's Cataclysm",
    author: 'mcl_ender',
    category: 'mobs',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'Minecraft के सबसे शानदार एनिमेटेड और कठिन बॉसेस जैसे Ignis, Netherite Monstrosity, Leviathan और Harbinger जोड़ता है।',
      en: 'Adds breathtaking, multi-phase bosses including Ignis, Leviathan, The Harbinger, and Ancient Remnant.',
    },
    keyFeatures: {
      hi: ['कस्टम एनिमेशन वाले 7+ मेगा बॉस', 'Ignis से मिलने वाला Ignitium आर्मर', 'विशाल भूमिगत एरीना स्ट्रक्चर्स'],
      en: ['Multi-phase cinematic boss fights', 'Ignitium & Cursium endgame armor', 'Dedicated boss temples & fortresses'],
    },
    whyIncluded: {
      hi: 'RPG और एक्शन पैक्स में असली एक्शन-गेम जैसा बॉस चैलेंज प्रदान करने के लिए।',
      en: 'Delivers high-stakes Soulslike boss encounters and legendary weapons.',
    },
  },
  {
    id: 'ice-and-fire',
    name: 'Ice and Fire: Dragons',
    author: 'sbom_xela',
    category: 'mobs',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'खतरनाक Fire, Ice और Lightning ड्रैगन्स, हिप्पोग्रिफ, सायरन, साइक्लोप्स और ड्रैगन स्टील हथियार जोड़ता है।',
      en: 'Introduces Fire, Ice, and Lightning dragons alongside Hippogryphs, Sea Serpents, Gorgons, and Dragonsteel gear.',
    },
    keyFeatures: {
      hi: ['अंडों से पालतू ड्रैगन बड़ा करना और उड़ना', 'टियर 1 से टियर 5 तक विशाल ड्रैगन गुफाएं', 'Dragonbone व Dragonsteel हथियार'],
      en: ['Hatch, raise, and ride tame dragons', 'Tier 5 subterranean dragon dens', 'Dragonbone & Dragonsteel weaponry'],
    },
    whyIncluded: {
      hi: 'RLCraft और फैंटेसी पैक्स का सबसे बड़ा आकर्षण — असली ड्रैगन्स का डर और रोमांच।',
      en: 'Iconic dragon hunting, taming, and mythological beast encounters.',
    },
  },
  {
    id: 'alexs-mobs',
    name: "Alex's Mobs",
    author: 'sbom_xela',
    category: 'mobs',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: '85+ रियल व फैंटेसी जानवर जैसे ग्रिजली बियर, गोरिल्ला, व्हेल, वॉर्प मॉस्किटो और Void Worm बॉस जोड़ता है।',
      en: 'Adds 85+ detailed real-world and fantastical creatures with unique drops, behaviors, and an Animal Dictionary.',
    },
    keyFeatures: {
      hi: ['हर बायोम के लिए अनोखे जीव', 'Crocodile व Kangaroo जैसे पालतू/उपयोगी जीव', 'Void Worm End बॉस'],
      en: ['85+ biome-specific animals & monsters', 'Unique utility drops & craftable charms', 'End-dimension Void Worm boss'],
    },
    whyIncluded: {
      hi: 'दुनिया को जीवंत बनाने और एक्सप्लोरेशन के दौरान नए आइटम्स देने के लिए।',
      en: 'Makes every biome feel alive with distinct wildlife and rewards.',
    },
  },
  {
    id: 'lycanites-mobs',
    name: 'Lycanites Mobs',
    author: 'Lycanite',
    category: 'mobs',
    loaders: ['Forge'],
    side: 'Both',
    summary: {
      hi: '100+ भयानक राक्षस, रैंडम इवेंट्स (Blood Moon / Eruption), कस्टम बॉस डंजन्स और क्रिएचर पार्ट्स से बने हथियार।',
      en: 'Over 100 monstrous creatures, elemental events, Shadow Labyrinth dungeons, and modular creature-part equipment.',
    },
    keyFeatures: {
      hi: ['हर हरकत पर स्पॉन होने वाले खतरनाक राक्षस', 'Rahovart, Asmodeus और Amalgalich बॉसेस', 'Soulstone से राक्षसों को पालतू बनाना'],
      en: ['Deadly elemental & chaos monsters', 'Mega bosses Rahovart & Amalgalich', 'Soulbind pets and flying mounts'],
    },
    whyIncluded: {
      hi: 'RLCraft को उसका कुख्यात "कहीं भी सुरक्षित नहीं" वाला हार्डकोर अनुभव देता है।',
      en: 'Defines RLCraft’s relentless danger and chaotic survival events.',
    },
  },
  {
    id: 'betweenlands',
    name: 'The Betweenlands',
    author: 'AngryPixel',
    category: 'adventure',
    loaders: ['Forge'],
    side: 'Both',
    summary: {
      hi: 'एक अँधेरी दलदली दुनिया जहाँ सामान्य टूल्स कमजोर हो जाते हैं, भोजन सड़ता है, और हर्बलोजी व डंजन्स भरे हैं।',
      en: 'Atmosphere-heavy swamp dimension with custom decay, food spoilage, unique tools, and towering Sludgeon dungeons.',
    },
    keyFeatures: {
      hi: ['अलग मेटलर्जी व रूनिक सिस्टम', 'Sludgeon व Wight Fortress डंजन्स', 'पूरी तरह कस्टम साउंडट्रैक व मौसम'],
      en: ['Standalone survival rules & metals', 'Massive Sludgeon dungeon', 'Rich alchemical herblore system'],
    },
    whyIncluded: {
      hi: 'SevTech: Ages में एक यादगार मध्ययुगीन सर्वाइवल चरण जोड़ने के लिए।',
      en: 'Serves as a pivotal mid-game survival milestone in SevTech: Ages.',
    },
  },

  // EQUIPMENT, COMBAT & HARDCORE SURVIVAL
  {
    id: 'epic-fight',
    name: 'Epic Fight',
    author: 'yesman',
    category: 'equipment',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'Minecraft की साधारण क्लिक फाइटिंग को डार्क-सोल्स जैसे डॉज रोल, स्टैमिना, कॉम्बो और हेवी वेपन एनिमेशन में बदलता है।',
      en: 'Transforms combat into Soulslike third-person animations with dodge rolls, parries, weapon skills, and combos.',
    },
    keyFeatures: {
      hi: ['स्टैमिना आधारित डॉज व पैरी सिस्टम', 'हर हथियार के अलग कॉम्बो व स्पेशल अटैक', 'कस्टम थर्ड-पर्सन फाइटिंग एनिमेशन'],
      en: ['Dodge rolling & guard parrying', 'Unique weapon movesets & ultimates', 'Fluid third-person combat camera'],
    },
    whyIncluded: {
      hi: 'Dawncraft जैसे एक्शन RPG पैक्स की मुख्य कॉम्बैट प्रणाली।',
      en: 'Forms the core Soulslike melee combat engine of Dawncraft.',
    },
  },
  {
    id: 'better-combat',
    name: 'Better Combat',
    author: 'daedelus_dev',
    category: 'equipment',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'क्लीन स्विंग एनिमेशन, डुअल-वील्डिंग (दोनों हाथ में हथियार) और वाइड स्वीप अटैक देता है।',
      en: 'Adds fluid weapon swing animations, true dual-wielding, and accurate weapon reach hitboxes.',
    },
    keyFeatures: {
      hi: ['दोनों हाथों में एक साथ तलवारें चलाना', 'हल्के व स्मूथ स्विंग एनिमेशन', 'हथियार की लंबाई के अनुसार असली रेंज'],
      en: ['True off-hand dual-wield combos', 'Lightweight vanilla-friendly animations', 'Accurate weapon reach collision'],
    },
    whyIncluded: {
      hi: 'Prominence II और आधुनिक RPG पैक्स में तेज व स्मूथ कॉम्बैट के लिए।',
      en: 'Upgrades melee combat fluidity across Fabric and Forge RPG packs.',
    },
  },
  {
    id: 'tinkers-construct',
    name: "Tinkers' Construct",
    author: 'mDiyo / KnightMiner',
    category: 'equipment',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'Smeltery में धातुएं पिघलाकर अलग-अलग हिस्सों से कस्टम तलवार, हैमर (3x3 माइनिंग) और लंबर एक्स बनाएं।',
      en: 'Melt ores in a Smeltery to forge modular tools like 3x3 Hammers, Broadswords, and Cleavers with modifiers.',
    },
    keyFeatures: {
      hi: ['ओर डबलिंग करने वाली Smeltery', '3x3 एरिया तोड़ने वाले Hammer व Excavator', 'Redstone, Quartz व Moss मॉडिफायर्स'],
      en: ['Multi-block Smeltery ore doubling', '3x3 Hammers & Excavators', 'Customizable tool parts & traits'],
    },
    whyIncluded: {
      hi: 'शुरुआती ओर डबलिंग और बिना टूटे (Unbreakable) कस्टम टूल्स बनाने के लिए।',
      en: 'Beloved modular tool smithing and early smeltery progression.',
    },
  },
  {
    id: 'apotheosis',
    name: 'Apotheosis',
    author: 'Shadows_of_Fire',
    category: 'equipment',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'बॉस मॉब्स, कलर-कोडेड रैरिटी लूट (Mythic तक), जेम सॉकेट्स और लेवल 100 तक एन्चैंटमेंट टेबल अपग्रेड जोड़ता है।',
      en: 'Overhauls enchanting up to level 100+, adds Diablo-style rarity gear, gem sockets, and spawner modifiers.',
    },
    keyFeatures: {
      hi: ['Mythic गियर और जेम सॉकेटिंग', 'एडवांस्ड बुकशेल्फ एन्चैंटमेंट सिस्टम', 'मॉडिफाई किए जा सकने वाले Mob Spawners'],
      en: ['Mythic affixes & socketed gems', 'Eterna/Quanta/Arcana enchanting', 'Silk-touch & overclocked spawners'],
    },
    whyIncluded: {
      hi: 'ATM9 जैसे पैक्स में लेट-गेम आर्मर को अत्यधिक शक्तिशाली बनाने के लिए।',
      en: 'Elevates enchanting, mob spawners, and RPG loot customization.',
    },
  },
  {
    id: 'tough-as-nails',
    name: 'Tough As Nails',
    author: 'TheAdubbz',
    category: 'equipment',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'प्यास (Thirst), शरीर का तापमान (गर्मी/सर्दी) और मौसम के हिसाब से सर्वाइवल चुनौती जोड़ता है।',
      en: 'Introduces body temperature management (hyperthermia/hypothermia) and a thirst hydration meter.',
    },
    keyFeatures: {
      hi: ['गंदे पानी को प्यूरीफाई करने की ज़रूरत', 'गर्मियों व सर्दियों से बचने के लिए खास आर्मर', 'कैंपफायर व हीटिंग कॉइल'],
      en: ['Thirst bar & water purification', 'Seasonal temperature survival', 'Wool/Jelled slime thermal armor'],
    },
    whyIncluded: {
      hi: 'RLCraft में भूख के साथ-साथ प्यास और तापमान का असली सर्वाइवल दबाव बनाता है।',
      en: 'Makes weather and water sources critical survival factors in RLCraft.',
    },
  },
  {
    id: 'first-aid',
    name: 'First Aid',
    author: 'ichttt',
    category: 'equipment',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'साधारण दिलों (Hearts) की जगह सिर, धड़, हाथ और पैरों की अलग-अलग हेल्थ कर देता है — हेडशॉट से तुरंत मौत संभव।',
      en: 'Replaces the vanilla health bar with localized limb health (head, torso, arms, legs) requiring bandages.',
    },
    keyFeatures: {
      hi: ['सिर या छाती पर 0 हेल्थ होने पर मौत', 'पैरों में चोट लगने पर स्लोनेस', 'Bandage, Plaster व Morphine से इलाज'],
      en: ['Critical head/body lethality', 'Locational debuffs on damaged limbs', 'Healing via bandages & morphine'],
    },
    whyIncluded: {
      hi: 'RLCraft में फाइटिंग को बेहद तनावपूर्ण और सावधानी भरा बनाता है।',
      en: 'Turns every skeleton arrow into a lethal headshot threat in RLCraft.',
    },
  },
  {
    id: 'spartan-weaponry',
    name: 'Spartan Weaponry',
    author: 'ObliviousSpartan',
    category: 'equipment',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'भाले (Spear), हैलबर्ड, कटाना, लॉन्गबो, बूमरैंग और थ्रोइंग डैगर्स जैसे 20+ मध्ययुगीन हथियार जोड़ता है।',
      en: 'Adds over 20 medieval weapon types including Halberds, Spears, Katanas, Longbows, and Throwing Knives.',
    },
    keyFeatures: {
      hi: ['लंबी रेंज वाले Pike व Halberd', 'बूमरैंग व जैवेलिन रेंज्ड हथियार', 'मोडेड धातुओं (Dragonbone आदि) के वेरिएंट्स'],
      en: ['Extended-reach spears & halberds', 'Boomerangs, javelins & crossbows', 'Supports modded alloys & dragonbone'],
    },
    whyIncluded: {
      hi: 'केवल तलवार व कुल्हाड़ी से आगे बढ़कर रणनीतिक हथियार चुनने की आज़ादी देता है।',
      en: 'Expands melee and ranged combat archetypes beyond standard swords.',
    },
  },
  {
    id: 'simply-swords',
    name: 'Simply Swords',
    author: 'Sweenus',
    category: 'equipment',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'संतुलित और सुंदर हथियार जैसे Katana, Claymore, Twinblade, Glaive और अनोखी रूनिक यूनिक तलवारें जोड़ता है।',
      en: 'Adds sleek weapon classes (Glaives, Claymores, Twinblades) plus rare legendary runic unique weapons.',
    },
    keyFeatures: {
      hi: ['10+ संतुलित हथियार श्रेणियां', 'डंजन लूट से मिलने वाली यूनिक तलवारें', 'Better Combat के साथ पूर्ण तालमेल'],
      en: ['10+ balanced weapon archetypes', 'Rare legendary runic drop weapons', 'Built-in Better Combat integration'],
    },
    whyIncluded: {
      hi: 'Prominence II और Fabric RPG पैक्स में लूट-हंटिंग को मजेदार बनाता है।',
      en: 'Makes dungeon loot exciting with unique legendary blades.',
    },
  },

  // WORLDGEN, BIOMES & CREATURES
  {
    id: 'biomes-o-plenty',
    name: "Biomes O' Plenty",
    author: 'Forstride',
    category: 'worldgen',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'ओवरवर्ल्ड और नेदर में 50+ सुंदर नए बायोम्स, नए पेड़, फूल और रंग-बिरंगे पत्थर जोड़ता है।',
      en: 'Expands the Overworld and Nether with 50+ richly detailed biomes, new wood types, and flora.',
    },
    keyFeatures: {
      hi: ['Cherry Blossom, Mystic Grove व Redwood बायोम', 'नए नेदर बायोम्स व पौधे', 'बिल्डिंग के लिए दर्जनों नए वुड व स्टोन ब्लॉक्स'],
      en: ['50+ Overworld & Nether biomes', 'Unique wood sets & decorative flora', 'Seamless TerraBlender integration'],
    },
    whyIncluded: {
      hi: 'दुनिया की खोज को कभी न खत्म होने वाली विविधता देता है।',
      en: 'Provides massive biome variety across overworld exploration.',
    },
  },
  {
    id: 'terralith',
    name: 'Terralith',
    author: 'Starmute',
    category: 'worldgen',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'बिना कोई नया ब्लॉक जोड़े वनीला ब्लॉक्स से ही 95+ अविश्वसनीय पहाड़, कैन्यन, क्रैटर और बायोम्स तैयार करता है।',
      en: 'Generates 95+ breathtaking mountains, canyons, volcanic craters, and biomes using purely vanilla blocks.',
    },
    keyFeatures: {
      hi: ['विशाल यथार्थवादी पहाड़ व घाटियां', '100% वनीला ब्लॉक्स — कोई फालतू क्लटर नहीं', 'नए भूमिगत केव बायोम्स'],
      en: ['Dramatic realistic peaks & valleys', 'Zero extra block clutter', 'Custom cave generation'],
    },
    whyIncluded: {
      hi: 'बिल्डिंग और शेडर्स के लिए सबसे खूबसूरत प्राकृतिक दृश्य तैयार करता है।',
      en: 'Creates awe-inspiring terrain vistas ideal for exploration and shaders.',
    },
  },
  {
    id: 'better-end-nether',
    name: 'BetterEnd & BetterNether',
    author: 'Quiqueck',
    category: 'worldgen',
    loaders: ['Fabric', 'Forge'],
    side: 'Both',
    summary: {
      hi: 'खाली End और Nether को रंग-बिरंगे बायोम्स, चमकते जंगलों, नए ओर्स, फर्नीचर और बॉस अरीना से भर देता है।',
      en: 'Completely transforms The End and The Nether with glowing forests, new alloys, rituals, and vertical cities.',
    },
    keyFeatures: {
      hi: ['20+ नए End बायोम्स व आकाश द्वीप', 'Terminite व Aeternium गियर टियर्स', 'विस्तृत Nether बायोम्स व पौधे'],
      en: ['20+ lush End & Nether biomes', 'Aeternium & Cincinnasite gear', 'Infusion pedestal crafting'],
    },
    whyIncluded: {
      hi: 'एंडर ड्रैगन के बाद भी End डाइमेंशन को घूमने लायक बनाता है।',
      en: 'Turns barren End islands into vibrant exploration zones.',
    },
  },
  {
    id: 'yungs-better',
    name: "YUNG's Better Structures Suite",
    author: 'YUNGNICKYOUNG',
    category: 'adventure',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'वनीला Dungeons, Strongholds, Mineshafts, Nether Fortresses और Desert Temples को विशाल, पज़ल-युक्त डंजन्स में बदलता है।',
      en: 'Reimagines vanilla Strongholds, Mineshafts, Dungeons, and Temples into sprawling, atmospheric structures.',
    },
    keyFeatures: {
      hi: ['विशाल लाइब्रेरी व जेल वाले Strongholds', 'बायोम के अनुसार अलग Mineshafts', 'गुप्त कमरों वाले Desert Temples'],
      en: ['Massive multi-wing Strongholds', 'Biome-themed Mineshafts', 'Trap-filled Desert & Jungle Temples'],
    },
    whyIncluded: {
      hi: 'हर वनीला स्ट्रक्चर को दोबारा खोजने लायक रोमांचक अनुभव बनाता है।',
      en: 'Modernizes vanilla structures with better loot and architecture.',
    },
  },
  {
    id: 'when-dungeons-arise',
    name: 'When Dungeons Arise',
    author: 'Aureljz',
    category: 'adventure',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'दुनिया में विशाल उड़ते एयरशिप्स, टॉवरिंग फोर्ट्स, अंडरग्राउंड पैलेस और चैलेंजिंग मॉब डंजन्स जोड़ता है।',
      en: 'Spawns colossal procedural dungeons including sky airships, Foundry castles, and sprawling underground keeps.',
    },
    keyFeatures: {
      hi: ['आसमान में तैरते विशाल Airships', 'हाई-रिवॉर्ड लेकिन कठिन मॉब स्पॉनर कमरे', 'अद्भुत आर्किटेक्चर वाले 20+ डंजन्स'],
      en: ['Skyborne Airships & Thornborn Towers', 'Escalating combat gauntlets & loot', '20+ landmark mega-dungeons'],
    },
    whyIncluded: {
      hi: 'एक्सप्लोरेशन पैक्स में बड़े लैंडमार्क और हाई-रिस्क कॉम्बैट टेस्ट देता है।',
      en: 'Provides breathtaking dungeon landmarks for geared adventurers.',
    },
  },
  {
    id: 'cobblemon',
    name: 'Cobblemon',
    author: 'Cobblemon Team',
    category: 'mobs',
    loaders: ['Fabric', 'Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'ब्लॉकी Minecraft स्टाइल में 700+ पोकेमॉन पकड़ें, ट्रेन करें, मल्टीप्लेयर बैटल करें और जर्नी पर निकलें।',
      en: 'Open-source creature collector mod blending 700+ voxel-styled Pokémon natively into Minecraft survival.',
    },
    keyFeatures: {
      hi: ['Poké Balls, Apricorns और Healer मशीन्स', 'टर्न्ड-आधारित रियल बैटल सिस्टम', 'Minecraft आर्ट स्टाइल से मेल खाते मॉडल्स'],
      en: ['Apricorn crafting & Healing Machines', 'Competitive turn-based battle engine', 'Authentic blocky voxel creature models'],
    },
    whyIncluded: {
      hi: 'Cobblemon Official पैक का मुख्य आधार — सर्वाइवल और क्रिएचर कलेक्शन का संगम।',
      en: 'Core mod powering the Cobblemon creature-collecting adventure.',
    },
  },
  {
    id: 'pixelmon',
    name: 'Pixelmon Reforged',
    author: 'Pixelmon Team',
    category: 'mobs',
    loaders: ['Forge'],
    side: 'Both',
    summary: {
      hi: 'क्लासिक पोकेमॉन मॉड जिसमें 900+ क्रिएचर्स, Gym लीडर्स, Ultra Space डाइमेंशन और मेगा इवोल्यूशन शामिल हैं।',
      en: 'Long-running Pokémon mod adding 900+ creatures, Poké Marts, NPC Gyms, Mega Evolution, and Ultra Space.',
    },
    keyFeatures: {
      hi: ['NPC जिम बैज व लेजेंडरी स्पॉन्स', 'Ultra Space व Drowned World डाइमेंशन', 'ब्रीडिंग, फ़ॉसिल व Dynamax सिस्टम'],
      en: ['NPC Gym Leaders & Legendary spawns', 'Ultra Space dimension', 'Fossil revival, breeding & Dynamax'],
    },
    whyIncluded: {
      hi: 'Pixelmon Modpack का दिल — पूरे पोकेमॉन RPG अनुभव के लिए।',
      en: 'Central gameplay mod of the Pixelmon Modpack.',
    },
  },

  // SKYBLOCK & PROGRESSION SPECIALISTS
  {
    id: 'ex-nihilo',
    name: 'Ex Nihilo / Sky Orchards',
    author: 'Erasmus_Crowley / Darkhax',
    category: 'farming',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'पेड़ों, छननियों (Sieves) और हैमर की मदद से खाली हवा में मिट्टी, पत्थर और हर तरह के ओर्स बनाने का स्काईब्लॉक सिस्टम।',
      en: 'Turn saplings, gravel, and dust into iron, gold, and diamonds via Sieves or Resource Trees in empty sky worlds.',
    },
    keyFeatures: {
      hi: ['पत्थर को पीसकर डस्ट व ग्रैवल बनाना', 'लकड़ी की बैरल में क्ले व लावा बनाना', 'Sky Orchards से सीधे ओर वाले पेड़ उगाना'],
      en: ['Hammer & Sieve resource sifting', 'Wooden barrels for clay & lava', 'Sky Orchards mineral-growing trees'],
    },
    whyIncluded: {
      hi: 'बिना ज़मीन वाले Skyblock में शून्य से पूरी सभ्यता खड़ी करने की बुनियाद।',
      en: 'Makes resource generation possible in void Skyblock worlds.',
    },
  },
  {
    id: 'bonsai-trees',
    name: 'Bonsai Trees',
    author: 'Davenonymous',
    category: 'farming',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'एक छोटे गमले (Hopping Bonsai Pot) के अंदर पेड़ उगाकर बिना कुल्हाड़ी चलाए ऑटोमेटिक लकड़ी, पत्ते और सेब प्राप्त करें।',
      en: 'Grow miniature trees inside a single Hopping Bonsai Pot that automatically outputs wood and drops into chests.',
    },
    keyFeatures: {
      hi: ['1-ब्लॉक में पूरा ट्री फार्म', 'Hopping Pot से सीधा चेस्ट में कलेक्शन', 'Sky Orchards के पेड़ों का पूर्ण सपोर्ट'],
      en: ['Single-block lag-free tree farm', 'Auto-exports drops to chests below', 'Compatible with modded resource trees'],
    },
    whyIncluded: {
      hi: 'SkyFactory 4 में सभी रिसोर्स पेड़ों को बिना लैग के ऑटोमेट करने के लिए।',
      en: 'Signature compact automation engine of SkyFactory 4.',
    },
  },
  {
    id: 'the-vault',
    name: 'The Vault (Vault Hunters)',
    author: 'iskall85 & Team',
    category: 'adventure',
    loaders: ['Forge'],
    side: 'Both',
    summary: {
      hi: 'अल्टर क्रिस्टल बनाकर समयबद्ध प्रक्रियात्मक डंजन्स (Vaults) में जाएं, दुर्लभ लूट लाएं और मॉड्स अनलॉक करने के लिए स्किल पॉइंट्स खर्च करें।',
      en: 'Craft Vault Crystals to enter timed procedural dungeons, fight custom bosses, and unlock tech/magic mods via Research.',
    },
    keyFeatures: {
      hi: ['25 मिनट के हाई-रिस्क लूट रन', 'स्किल ट्री, टैलेंट्स व मॉड अनलॉक रिसर्च', 'टियर वाले Vault Gear और Relics'],
      en: ['Timed procedural Vault dungeon runs', 'Research points unlock other mods', 'Custom rolled Vault armor & idols'],
    },
    whyIncluded: {
      hi: 'Vault Hunters पैक का मुख्य गेम लूप — हर मॉड को खेलकर अनलॉक करना पड़ता है।',
      en: 'Drives the entire dungeon-loot and mod-unlock loop of Vault Hunters.',
    },
  },
  {
    id: 'totemic',
    name: 'Totemic',
    author: 'ljfa',
    category: 'magic',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'बांसुरी, ड्रम और टोटेम पोल्स पर संगीत बजाकर शुरुआती पत्थर-युग में बफ़्स और रिचुअल्स सक्रिय करें।',
      en: 'Perform rhythmic music ceremonies around carved Totem Poles using flutes and drums to invoke spirits.',
    },
    keyFeatures: {
      hi: ['संगीत से चलने वाले Totem Ceremonies', 'बाइसन व ईगल स्पिरिट समनिंग', 'स्थायी बफ़ देने वाले Totem Poles'],
      en: ['Instrument-driven ritual ceremonies', 'Buffalo Dance & Eagle rituals', 'Area-of-effect Totem Pole buffs'],
    },
    whyIncluded: {
      hi: 'SevTech: Ages के पहले युग (Stone Age) की मुख्य प्रगति प्रणाली।',
      en: 'Defines Age 0 tribal progression in SevTech: Ages.',
    },
  },
  {
    id: 'farmers-delight',
    name: "Farmer's Delight",
    author: 'vectorwing',
    category: 'farming',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'कुकिंग पॉट, कटिंग बोर्ड, चाकू, नई फसलें (टमाटर, प्याज, चावल) और शानदार बफ़्स वाले स्वादिष्ट भोजन जोड़ता है।',
      en: 'Cozy culinary and farming expansion adding Cooking Pots, Cutting Boards, rice, tomatoes, and hearty meals.',
    },
    keyFeatures: {
      hi: ['Rich Soil से तेज़ फसल वृद्धि', 'Comfort व Nourishment बफ़ देने वाले पकवान', 'चाकू व कटिंग बोर्ड प्रोसेसिंग'],
      en: ['Rich Soil boosts crop growth', 'Hearty meals grant Comfort & Nourishment', 'Cutting Board culinary prep'],
    },
    whyIncluded: {
      hi: 'लगभग हर आधुनिक मॉडपैक में खेती और भोजन को उपयोगी व सुंदर बनाता है।',
      en: 'Standard cozy farming & cooking expansion across modern packs.',
    },
  },

  // PERFORMANCE, SHADERS & QOL
  {
    id: 'sodium-embeddium',
    name: 'Sodium / Embeddium',
    author: 'jellysquid3 / Asek3',
    category: 'performance',
    loaders: ['Fabric', 'Forge', 'NeoForge'],
    side: 'Client',
    summary: {
      hi: 'Minecraft के रेंडरिंग इंजन को पूरी तरह नया लिखकर FPS को 2x से 5x तक बढ़ा देता है और लैग स्पाइक्स खत्म करता है।',
      en: 'Rewrites Minecraft’s chunk rendering pipeline, boosting FPS by 2x–5x and smoothing frame-time stutters.',
    },
    keyFeatures: {
      hi: ['OpenGL आधुनिक रेंडरिंग ऑप्टिमाइजेशन', 'स्मूथ चंक लोडिंग व कम स्टटर', 'बेहतर वीडियो सेटिंग्स मेनू'],
      en: ['Modern OpenGL rendering pipeline', 'Dramatic FPS & frame-pacing gains', 'Clean multi-tab video settings'],
    },
    whyIncluded: {
      hi: 'बड़े से बड़े 400+ मॉड्स वाले पैक को सामान्य PC पर स्मूथ चलाने के लिए ज़रूरी।',
      en: 'Critical client performance mod keeping heavy modpacks playable.',
    },
  },
  {
    id: 'iris-oculus',
    name: 'Iris Shaders / Oculus',
    author: 'coderbot / Asek3',
    category: 'performance',
    loaders: ['Fabric', 'Forge', 'NeoForge'],
    side: 'Client',
    summary: {
      hi: 'Sodium/Embeddium के साथ मिलकर Complementary या BSL जैसे शेडर्स को हाई FPS पर चलाने की सुविधा देता है।',
      en: 'Enables modern shader packs like Complementary and BSL at high framerates alongside Sodium/Embeddium.',
    },
    keyFeatures: {
      hi: ['रियल-टाइम में शेडर्स ऑन/ऑफ करना', 'OptiFine की तुलना में बेहतर मॉड कम्पैटिबिलिटी', 'PBR और छाया रेंडरिंग सपोर्ट'],
      en: ['Hot-swappable shader packs', 'High mod compatibility without glitches', 'Full PBR & shadow pipeline'],
    },
    whyIncluded: {
      hi: 'मॉडेड Minecraft में बिना क्रैश हुए सुंदर लाइटिंग और पानी के रिफ्लेक्शन के लिए।',
      en: 'Allows players to run shaders smoothly inside heavy modpacks.',
    },
  },
  {
    id: 'lithium-ferritecore',
    name: 'Lithium / FerriteCore',
    author: 'jellysquid3 / malte0811',
    category: 'performance',
    loaders: ['Fabric', 'Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'सर्वर टिक टाइम कम करता है और मॉडेड Minecraft की RAM खपत को 30–50% तक बचाता है।',
      en: 'Optimizes game physics, AI ticks, and slashes modded memory (RAM) usage by 30–50%.',
    },
    keyFeatures: {
      hi: ['RAM उपयोग में भारी कमी (FerriteCore)', 'तेज़ मॉब AI व ब्लॉक टिक (Lithium)', 'वनीला मैकेनिक्स में कोई बदलाव नहीं'],
      en: ['Cuts RAM footprint dramatically', 'Speeds up tick & AI loops', 'Zero changes to vanilla behavior'],
    },
    whyIncluded: {
      hi: 'कम RAM वाले सिस्टम पर बड़े मॉडपैक्स को क्रैश होने से बचाता है।',
      en: 'Prevents out-of-memory crashes and keeps TPS at a steady 20.',
    },
  },
  {
    id: 'jei-rei-emi',
    name: 'JEI / REI / EMI',
    author: 'mezz / shedaniel / Emi',
    category: 'qol',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'हर मॉडेड आइटम की क्राफ्टिंग रेसिपी, स्मेल्टिंग, मशीन उपयोग और बायोम स्पॉन देखने का अनिवार्य रेसिपी गाइड।',
      en: 'Indispensable recipe viewer displaying crafting, machine recipes, fluids, and item uses in-game.',
    },
    keyFeatures: {
      hi: ['सर्च बार से कोई भी आइटम व रेसिपी खोजना', '1-क्लिक में क्राफ्टिंग ग्रिड भरना', 'बुकमार्क लिस्ट व कैलकुलेटर'],
      en: ['Instant item & recipe lookup', 'One-click crafting grid transfer', 'Recipe trees & pinned bookmarks'],
    },
    whyIncluded: {
      hi: 'बिना इसके सैकड़ों मॉड्स की हजारों नई रेसिपीज़ याद रखना असंभव है।',
      en: 'Absolute must-have UI guide for navigating thousands of modded recipes.',
    },
  },
  {
    id: 'jade-wthit',
    name: 'Jade / WTHIT / TOP',
    author: 'Snownee / badasintended',
    category: 'qol',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'जिस ब्लॉक या मॉब पर आप देख रहे हैं, स्क्रीन के ऊपर उसकी हेल्थ, माइनिंग टूल लेवल, ऊर्जा और फसल प्रगति दिखाता है।',
      en: 'Clean HUD tooltip showing block names, harvest tool tier, machine energy, and mob health on crosshair hover.',
    },
    keyFeatures: {
      hi: ['कस्टमाइज़ेबल टॉप-सेंटर HUD', 'चेस्ट के अंदर के आइटम व मशीन RF दिखाना', 'क्रॉप ग्रोथ प्रतिशत दिखाना'],
      en: ['Shows machine energy & fluid levels', 'Displays harvest tool & tier needed', 'Crop growth & bee hive counters'],
    },
    whyIncluded: {
      hi: 'हर नए मॉड के ब्लॉक और मशीन को तुरंत पहचानने में मदद करता है।',
      en: 'Helps players instantly identify unfamiliar modded blocks and machines.',
    },
  },
  {
    id: 'waystones',
    name: 'Waystones',
    author: 'BlayTheNinth',
    category: 'qol',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'गांवों और अपने बेस में टेलीपोर्ट पत्थर (Waystones) लगाएं ताकि लंबी यात्राओं के बीच तुरंत ट्रैवल किया जा सके।',
      en: 'Place or discover stone Waystones across villages and dimensions for fast XP-based teleportation.',
    },
    keyFeatures: {
      hi: ['गांवों में प्राकृतिक रूप से जनरेट होते हैं', 'Warp Stone व Warp Scroll से कहीं से टेलीपोर्ट', 'मल्टीप्लेयर शेयरिंग सपोर्ट'],
      en: ['Generates naturally in villages', 'Portable Warp Stones & Scrolls', 'Cross-dimensional fast travel'],
    },
    whyIncluded: {
      hi: 'बड़े एक्सप्लोरेशन मैप्स में दोस्तों के बेस और दूर के बायोम्स तक आसानी से पहुंचने के लिए।',
      en: 'Makes vast modded worlds convenient to traverse with friends.',
    },
  },
  {
    id: 'journeymap-xaeros',
    name: "Xaero's Minimap / JourneyMap",
    author: 'xaero96 / techbrew',
    category: 'qol',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Client',
    summary: {
      hi: 'स्क्रीन के कोने में लाइव मिनीमैप, फुल-स्क्रीन वर्ल्ड मैप, वेपॉइंट्स और डेथ-पॉइंट मार्कर देता है।',
      en: 'Real-time minimap, fullscreen explored world map, custom waypoints, and automatic death location markers.',
    },
    keyFeatures: {
      hi: ['अंडरग्राउंड केव मैप मोड', 'रंगीन वेपॉइंट्स व डेथ कॉर्डिनेट्स', 'नज़दीकी मॉब्स व खिलाड़ियों के आइकन'],
      en: ['Cave mapping & surface elevation', 'Unlimited waypoints & death markers', 'Nearby mob & player radar'],
    },
    whyIncluded: {
      hi: 'डंजन्स और नए डाइमेंशन्स में खोने से बचाता है और डेथ लूट वापस दिलाता है।',
      en: 'Prevents getting lost in huge worlds and marks death locations.',
    },
  },
  {
    id: 'ftb-quests',
    name: 'FTB Quests & Chunks',
    author: 'FTB Team',
    category: 'qol',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'गाइडेड प्रोग्रेशन क्वेस्ट बुक, रिवॉर्ड बैग्स, टीम पार्टी सिस्टम और क्रिपर-प्रूफ चंक क्लेमिंग देता है।',
      en: 'Structured questbook progression tree with rewards, team sharing, and explosion-safe chunk claiming.',
    },
    keyFeatures: {
      hi: ['स्टेप-बाय-स्टेप चैप्टर क्वेस्ट बुक', 'FTB Chunks से बेस प्रोटेक्शन व चंक लोडिंग', 'टीम के साथ क्वेस्ट प्रोग्रेस शेयरिंग'],
      en: ['Guided multi-chapter quest trees', 'Chunk claiming & force-loading map', 'Co-op team progression sync'],
    },
    whyIncluded: {
      hi: 'नए खिलाड़ियों को बताता है कि 400 मॉड्स के बीच शुरुआत कहाँ से करनी है।',
      en: 'Guides players step-by-step through complex modpack progression.',
    },
  },
  {
    id: 'mod-menu',
    name: 'Mod Menu & Continuity',
    author: 'Prospector / PepperCode1',
    category: 'qol',
    loaders: ['Fabric'],
    side: 'Client',
    summary: {
      hi: 'Fabric में सभी इंस्टॉल मॉड्स की सर्च करने योग्य लिस्ट, कॉन्फ़िग स्क्रीन और कनेक्टेड ग्लास टेक्सचर देता है।',
      en: 'Adds a clean searchable mod list with in-game configs on Fabric alongside OptiFine-style connected textures.',
    },
    keyFeatures: {
      hi: ['इन-गेम मॉड कॉन्फ़िगरेशन एक्सेस', 'बॉर्डरलेस कनेक्टेड ग्लास (Continuity)', 'तेज़ सर्च और लाइब्रेरी फ़िल्टर'],
      en: ['In-game mod configuration UI', 'Seamless connected glass textures', 'Quick dependency & library filter'],
    },
    whyIncluded: {
      hi: 'Fabulously Optimized और Fabric पैक्स में OptiFine के सभी विज़ुअल और मैनेजमेंट फीचर्स लाता है।',
      en: 'Replaces OptiFine features cleanly in Fabric optimization packs.',
    },
  },
  {
    id: 'goblin-traders',
    name: 'Goblin Traders',
    author: 'MrCrayfish',
    category: 'mobs',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'भूमिगत गुफाओं और नेदर में नन्हे गोब्लिन व्यापारी जोड़ता है जो सेब के बदले दुर्लभ एन्चैंटेड आइटम्स बेचते हैं।',
      en: 'Adds underground and Nether goblin merchants offering rare over-enchanted books and gear for apples/emeralds.',
    },
    keyFeatures: {
      hi: ['ओवर-लेवल एन्चैंटमेंट बुक्स (जैसे Sharpness VI)', 'गुफाओं में रैंडम एनकाउंटर्स', 'नेदर वैरिएंट खास पोशन्स के साथ'],
      en: ['Trades over-leveled enchantment books', 'Spawns inside caves & Nether', 'Unique potions & rare tools'],
    },
    whyIncluded: {
      hi: 'माइनिंग करते समय रोमांचक सरप्राइज और शक्तिशाली शुरुआती ट्रेड देता है।',
      en: 'Rewards cave exploration with quirky traders and rare enchants.',
    },
  },
  {
    id: 'paragliders',
    name: 'Paragliders',
    author: 'Tictim',
    category: 'equipment',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'Zelda: Breath of the Wild जैसा स्टैमिना व्हील, ग्लाइडर और Goddess Statues से अतिरिक्त दिल/स्टैमिना अपग्रेड।',
      en: 'Adds Breath of the Wild style gliding, a stamina wheel, and Goddess Statues to trade Spirit Orbs for hearts.',
    },
    keyFeatures: {
      hi: ['ऊंची पहाड़ियों से सेफ ग्लाइडिंग', 'Spirit Orbs से मैक्स हेल्थ व स्टैमिना बढ़ाना', 'आग के ऊपर अपड्राफ्ट फ्लाइट'],
      en: ['Smooth gliding off mountain cliffs', 'Upgrade max hearts via Spirit Orbs', 'Thermal updraft soaring over campfires'],
    },
    whyIncluded: {
      hi: 'Dawncraft में पहाड़ी दुनिया पार करने और कैरेक्टर को मज़बूत करने का मुख्य तरीका।',
      en: 'Essential traversal and heart-container progression in Dawncraft.',
    },
  },
  {
    id: 'simple-voice-chat',
    name: 'Simple Voice Chat',
    author: 'henkelmax',
    category: 'qol',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'मल्टीप्लेयर सर्वर पर दूरी के अनुसार असली 3D प्रॉक्सिमिटी वॉइस चैट और ग्रुप चैट सुविधा जोड़ता है।',
      en: 'Adds proximity 3D spatial voice chat, group channels, and acoustic cave echo inside multiplayer worlds.',
    },
    keyFeatures: {
      hi: ['पास आने पर आवाज़ तेज़, दूर जाने पर धीमी', 'पुश-टू-टॉक और माइक्रोफोन नॉइज़ सप्रेशन', 'प्राइवेट ग्रुप वॉइस रूम्स'],
      en: ['Distance-attenuated proximity voice', 'Push-to-talk & noise suppression', 'Private team voice groups'],
    },
    whyIncluded: {
      hi: 'दोस्तों के साथ RPG या Survival SMP खेलने का अनुभव दोगुना मजेदार बनाता है।',
      en: 'Elevates co-op SMP immersion with built-in spatial voice.',
    },
  },
  {
    id: 'draconic-evolution',
    name: 'Draconic Evolution',
    author: 'brandon3055',
    category: 'tech',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'अंतिम एंडगेम पावर कोर (खरबों RF), Chaos Guardian बॉस, और लगभग अजेय Draconic आर्मर व स्टाफ जोड़ता है।',
      en: 'Ultra-endgame energy storage spheres, the Chaos Guardian boss, and near-invincible Draconic armor.',
    },
    keyFeatures: {
      hi: ['Trillions RF क्षमता वाला Energy Core', 'Chaos Dragon एंड-आइलैंड बॉस', 'कस्टम अपग्रेड मॉड्यूल वाला Staff of Power'],
      en: ['Multi-trillion RF Energy Core orb', 'Deadly Chaos Guardian End boss', 'Draconic Staff of Power & flight'],
    },
    whyIncluded: {
      hi: 'ATM9 व स्काईब्लॉक के अंतिम चरण में सबसे कठिन बॉस और अनंत एनर्जी स्टोरेज देता है।',
      en: 'Provides ultimate endgame power storage and the Chaos Guardian test.',
    },
  },
  {
    id: 'forestry',
    name: 'Forestry & Gendustry',
    author: 'SirSengir',
    category: 'farming',
    loaders: ['Forge'],
    side: 'Both',
    summary: {
      hi: 'मधुमक्खी पालन (Bee Breeding), पेड़ क्रॉस-ब्रीडिंग और बटरफ्लाई जेनेटिक्स से दुर्लभ मेटल्स व ईंधन तैयार करें।',
      en: 'Deep bee, tree, and butterfly genetics breeding mod producing honey, biofuel, and rare mineral combs.',
    },
    keyFeatures: {
      hi: ['सैकड़ों प्रजातियों की मधुमक्खियों की ब्रीडिंग', 'बायोमास व इथेनॉल ऊर्जा उत्पादन', 'ऑटोमेटेड मल्टीफार्म्स'],
      en: ['Mendelian genetics bee breeding', 'Mineral & fuel-producing combs', 'Automated Forestry Multifarms'],
    },
    whyIncluded: {
      hi: 'GTNH जैसे क्लासिक प्रोग्रेशन पैक्स में पेसिव संसाधन बनाने का मुख्य माध्यम।',
      en: 'Classic genetics-based resource production in GTNH and older packs.',
    },
  },
  {
    id: 'nature-aura',
    name: "Nature's Aura",
    author: 'Ellpeck',
    category: 'magic',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'पर्यावरण के प्राकृतिक Aura को संतुलित रखते हुए पेड़-पौधों की मदद से जादुई रिचुअल्स और क्रॉप्स ऑटोमेट करें।',
      en: 'Manipulate environmental Aura around chunks to craft botanical relics, summon animals, and automate farms.',
    },
    keyFeatures: {
      hi: ['ज्यादा Aura निकालने पर पर्यावरण पर असर', 'Tree of Life व Natural Altar', 'ऑटोमेटिक आइटम कलेक्शन व स्मेल्टिंग'],
      en: ['Ecological Aura balance mechanics', 'Natural Altar transmutation', 'Aura-powered crop & mob boosters'],
    },
    whyIncluded: {
      hi: 'Enigmatica 9 Expert में शुरुआती मैजिक-टेक क्राफ्टिंग गेट अनलॉक करने के लिए।',
      en: 'Core ecological magic gateway in Enigmatica 9: Expert.',
    },
  },
  {
    id: 'chipped',
    name: 'Chipped',
    author: 'Grimbop',
    category: 'qol',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: '2,000+ नए बिल्डिंग ब्लॉक्स — हर वनीला लकड़ी, पत्थर, कांच और टेराकोटा के दर्जनों खूबसूरत डिज़ाइन वेरिएंट्स।',
      en: 'Adds 2,000+ decorative building variants for wood, stone, glass, lanterns, and wool via specialized benches.',
    },
    keyFeatures: {
      hi: ['6 अलग कारीगर वर्कबेंच', 'फैक्ट्री, मध्ययुगीन और आधुनिक टेक्सचर्स', 'कनेक्टेड ग्लास व सजावटी लैंटर्न'],
      en: ['6 specialized crafting tables', 'Medieval, industrial & cozy textures', 'Massive palette without world clutter'],
    },
    whyIncluded: {
      hi: 'बिल्डर्स को अपने बेस, ट्रेन स्टेशन और महलों को प्रोफेशनल लुक देने के लिए।',
      en: 'Essential builder palette expansion in Create and Vanilla+ packs.',
    },
  },
  {
    id: 'dynamic-trees',
    name: 'Dynamic Trees',
    author: 'ferreusveritas',
    category: 'worldgen',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'चौकोर ब्लॉकी पेड़ों को असली पतली शाखाओं वाले पेड़ों में बदलता है जो समय के साथ उगते हैं और एक बार में कटकर गिरते हैं।',
      en: 'Replaces blocky trees with naturally branching trees that grow over time and fell cleanly at the root.',
    },
    keyFeatures: {
      hi: ['आधार से काटने पर पूरा पेड़ गिरता है', 'यथार्थवादी जंगल कैनोपी और शाखाएं', 'जंगल में प्राकृतिक रूप से नए पौधे उगना'],
      en: ['One-chop realistic tree felling', 'Organic tapered trunks & branches', 'Natural forest spread over time'],
    },
    whyIncluded: {
      hi: 'RLCraft और नेचर पैक्स में जंगलों को बेहद जीवंत व यथार्थवादी बनाता है।',
      en: 'Gives RLCraft forests dramatic natural silhouettes and falling timber.',
    },
  },
  {
    id: 'mythic-metals',
    name: 'Mythic Metals',
    author: 'Noaaan',
    category: 'equipment',
    loaders: ['Fabric', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'Adamantite, Mythril, Orichalcum और Celestium जैसे 25+ फैंटेसी ओर्स और अद्वितीय पावर वाले आर्मर सेट जोड़ता है।',
      en: 'Introduces 25+ fantasy ores like Adamantite, Mythril, and Celestium with distinct armor bonuses and tools.',
    },
    keyFeatures: {
      hi: ['नेदराइट से ऊपर के कई मेटल टियर्स', 'ऑलॉय फोर्ज (Alloy Forge) क्राफ्टिंग', 'हर सेट की स्पेशल पासिव क्षमता'],
      en: ['Multi-tier post-Netherite ores', 'Alloy Forge smelting system', 'Unique armor abilities & shields'],
    },
    whyIncluded: {
      hi: 'Prominence II जैसे Fabric RPG पैक्स में माइनिंग और गियर प्रोग्रेशन को गहरा बनाता है।',
      en: 'Supplies the fantasy ore progression ladder in Prominence II.',
    },
  },
  {
    id: 'mowzies-mobs',
    name: "Mowzie's Mobs",
    author: 'bobmowzie',
    category: 'mobs',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'Ferrous Wroughtnaut, Frostmaw और Umvuthi जैसे मूवी-क्वालिटी एनिमेशन वाले बॉस और कस्टम मैजिक मास्क जोड़ता है।',
      en: 'Adds fluidly animated boss creatures like the Ferrous Wroughtnaut, Frostmaw, and Umvuthi with unique weapon drops.',
    },
    keyFeatures: {
      hi: ['अविश्वसनीय बॉस अटैक एनिमेशन', 'Ice Crystal और Axe of a Thousand Metals', 'बायोम-विशिष्ट मिनी-बॉसेस'],
      en: ['Cinematic custom boss animations', 'Axe of a Thousand Metals & Ice Crystal', 'Biome-specific elite encounters'],
    },
    whyIncluded: {
      hi: 'Medieval MC, RAD 2 और Cisco’s RPG जैसे CurseForge पैक्स का प्रमुख आकर्षण।',
      en: 'Signature boss encounter mod across top CurseForge RPG modpacks.',
    },
  },
  {
    id: 'tacz-guns',
    name: 'Timeless and Classics Zero (TaCZ)',
    author: 'TartaricAcid',
    category: 'equipment',
    loaders: ['Forge', 'NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'उच्च-गुणवत्ता वाले 3D एनिमेटेड आधुनिक आग्नेयास्त्र (राइफल, स्कोप, रीलोड और अटैचमेंट बेंच) जोड़ता है।',
      en: 'High-detail 3D animated firearms mod with realistic reloads, scopes, suppressors, and a Gunsmith Table.',
    },
    keyFeatures: {
      hi: ['Gunsmith Table से कस्टम गन व गोलियां बनाना', 'रेड-डॉट स्कोप, लेज़र व साइलेंसर अटैचमेंट', 'कस्टम गनपैक सपोर्ट'],
      en: ['Gunsmith Table crafting & ammo assembly', 'Modular optics, grips & suppressors', 'Crisp first-person reload animations'],
    },
    whyIncluded: {
      hi: 'DeceasedCraft और आधुनिक सर्वाइवल पैक्स में ज़ॉम्बी से लड़ने का मुख्य हथियार सिस्टम।',
      en: 'Core firearms engine driving DeceasedCraft zombie survival.',
    },
  },
  {
    id: 'valkyrien-skies',
    name: 'Valkyrien Skies / Eureka! Ships',
    author: 'Triode',
    category: 'tech',
    loaders: ['Forge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'अपने बनाए हुए ब्लॉकी जहाजों और एयरशिप्स को असली फिजिक्स के साथ हवा में उड़ाएं और समुद्र में चलाएं।',
      en: 'Full rigid-body block physics allowing custom-built wooden ships and steampunk airships to actually sail and fly.',
    },
    keyFeatures: {
      hi: ['उड़ने वाले एयरशिप व चलने वाले समुद्री जहाज', 'Create के साथ चलती हुई मशीनें', 'जहाज पर चेस्ट, बेड व तोपें लगाना'],
      en: ['Walkable flying airships & sailing vessels', 'Works with Create contraptions aboard', 'Live onboard chests, beds & cannons'],
    },
    whyIncluded: {
      hi: 'Steampunk [LPS] और एयरशिप एडवेंचर पैक्स की मुख्य पहचान।',
      en: 'Powers working airships and sky vessels in Steampunk [LPS].',
    },
  },
  {
    id: 'cave-dweller',
    name: 'Cave Dweller / From The Fog',
    author: 'Gargin / LunarEclipse',
    category: 'mobs',
    loaders: ['Forge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'गुफाओं में आपका पीछा करने वाले बुद्धिमान हॉरर मॉब्स और Herobrine के डरावने एनकाउंटर्स जोड़ता है।',
      en: 'Intelligent horror stalker AI that watches from cave shadows, mimics sounds, and ambushes unprepared players.',
    },
    keyFeatures: {
      hi: ['अँधेरी गुफाओं में पीछा करने वाला AI', 'डरावनी आवाज़ें और टॉर्च बुझाने की घटनाएं', 'Herobrine आधारित मनोवैज्ञानिक डर'],
      en: ['Adaptive cave-stalking monster AI', 'Psychological sound & lighting scares', 'Configurable Herobrine & Dweller spawns'],
    },
    whyIncluded: {
      hi: 'Fear Nightfall और CurseForge के टॉप हॉरर मॉडपैक्स की रीढ़।',
      en: 'Core horror engine behind CurseForge’s Fear Nightfall.',
    },
  },
  {
    id: 'projecte',
    name: 'ProjectE',
    author: 'sinKillerJ',
    category: 'magic',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'Equivalent Exchange 2 पर आधारित एल्केमी मॉड — EMC ऊर्जा में बदलकर किसी भी ब्लॉक/आइटम से दूसरा आइटम बनाएं।',
      en: 'Classic alchemy transmutation mod converting items into EMC via the Transmutation Table and Philosopher’s Stone.',
    },
    keyFeatures: {
      hi: ['Transmutation Table से अनंत कॉपी बनाना', 'Dark Matter व Red Matter गियर', 'Energy Condenser ऑटो-निर्माण'],
      en: ['Transmutation Table & Tablet', 'Dark Matter & Red Matter tools', 'Energy Condenser automated replication'],
    },
    whyIncluded: {
      hi: 'Project Ozone 3, StoneBlock 3 और Crazy Craft में तेजी से संसाधन बढ़ाने के लिए।',
      en: 'Beloved transmutation engine in Project Ozone 3 and StoneBlock 3.',
    },
  },
  {
    id: 'silent-gear',
    name: 'Silent Gear',
    author: 'SilentChaos512',
    category: 'equipment',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'बिना Smeltery के ब्लूप्रिंट और मिश्रित धातुओं से अपग्रेडेबल तलवार, पिकैक्स और आर्मर बनाने का आधुनिक मॉड।',
      en: 'Data-driven modular tools and armor crafted from blueprints, graded materials, and alloyed metals.',
    },
    keyFeatures: {
      hi: ['ग्रेडिंग व स्टारलाइट चार्जिंग अपग्रेड', 'Allthemodium और अन्य मॉडेड धातुओं का सपोर्ट', 'मरम्मत किट से बिना खोए रिपेयर'],
      en: ['Material grading & starlight charging', 'Supports modded super-alloys', 'Repair kits & interchangeable tool tips'],
    },
    whyIncluded: {
      hi: 'ATM9, ATM10 और Valhelsia में कस्टम हाई-डैमेज गियर बनाने के लिए।',
      en: 'Go-to modular tool & weapon builder in ATM and Valhelsia packs.',
    },
  },
  {
    id: 'minecolonies',
    name: 'MineColonies',
    author: 'Raycoms',
    category: 'adventure',
    loaders: ['Forge', 'NeoForge'],
    side: 'Both',
    summary: {
      hi: 'अपना खुद का जीवंत गांव/शहर बसाएं जिसमें NPC बिल्डर, किसान, गार्ड्स, माइनर और ब्लैकस्मिथ आपके लिए काम करते हैं।',
      en: 'Interactive town-building mod where NPC builders, guards, farmers, and miners construct and run a full colony.',
    },
    keyFeatures: {
      hi: ['30+ अलग-अलग बिल्डिंग स्टाइल्स', 'NPC नागरिकों के लिए घर, फार्म व बेकरी', 'रेडर्स से शहर की रक्षा करने वाले नाइट्स व आर्चर्स'],
      en: ['30+ architectural colony themes', 'Automated NPC builders, couriers & miners', 'Colony raids & knight defenses'],
    },
    whyIncluded: {
      hi: 'ATM10, Steampunk और MC Eternal में अकेले खेलते हुए भी जीवंत शहर बनाने के लिए।',
      en: 'Lets solo and SMP players grow a living, automated NPC city.',
    },
  },
  {
    id: 'modern-industrialization',
    name: 'Modern Industrialization',
    author: 'Technici4n',
    category: 'tech',
    loaders: ['NeoForge', 'Fabric'],
    side: 'Both',
    summary: {
      hi: 'स्टीम मशीनों से शुरू होकर इलेक्ट्रिक, पेट्रोकेमिकल और न्यूक्लियर फ्यूजन तक चलने वाला आधुनिक GregTech-प्रेरित मॉड।',
      en: 'Streamlined industrial factory mod scaling from bronze steam boilers to oil refining and nuclear fusion.',
    },
    keyFeatures: {
      hi: ['लैग-फ्री ओवरक्लॉकिंग ऑटोमेशन', 'ओवरलैपिंग पाइप बंडल्स (एक ब्लॉक में)', 'न्यूक्लियर फिशन व फ्यूजन रिएक्टर'],
      en: ['Lag-friendly machine overclocking', 'Compact multi-pipe block routing', 'Full petrochemical & nuclear lines'],
    },
    whyIncluded: {
      hi: 'All of Fabric 7 और ATM10 (1.21.1) के प्रमुख औद्योगिक ऑटोमेशन मॉड्स में से एक।',
      en: 'Flagship industrial tech backbone of All of Fabric 7 and ATM10.',
    },
  },
];
