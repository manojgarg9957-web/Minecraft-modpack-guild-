import { PublicServerEntry } from '../types/modpack';

export const PUBLIC_SERVERS_BY_PACK: Record<string, PublicServerEntry[]> = {
  rlcraft: [
    {
      name: 'CraftersLand RLCraft',
      ip: 'rl.craftersland.net',
      region: 'US / EU',
      note: {
        en: 'Match RLCraft v2.9.3 on Minecraft 1.12.2 before joining.',
        hi: 'जॉइन करने से पहले Minecraft 1.12.2 पर RLCraft v2.9.3 वर्ज़न मैच करें।',
      },
    },
    {
      name: 'MineWonderLand RLCraft',
      ip: 'rlcraft.minewonderland.com',
      region: 'Global',
      note: {
        en: 'Active survival & claim protection; verify exact pack build on lobby.',
        hi: 'क्लेम प्रोटेक्शन के साथ सक्रिय पब्लिक सर्वाइवल सर्वर।',
      },
    },
  ],
  atm9: [
    {
      name: 'MineWonderLand ATM9',
      ip: 'atm9.minewonderland.com',
      region: 'Global',
      note: {
        en: 'Dedicated All the Mods 9 (1.20.1) cluster with chunk claim tools.',
        hi: 'All the Mods 9 (1.20.1) के लिए समर्पित पब्लिक सर्वर।',
      },
    },
    {
      name: 'ModdedMC Network ATM9',
      ip: 'atm9.moddedmc.net',
      region: 'NA / EU',
      note: {
        en: 'High-TPS community server running official ATM9 releases.',
        hi: 'आधिकारिक ATM9 रिलीज़ पर चलने वाला कम्युनिटी सर्वर।',
      },
    },
  ],
  atm10: [
    {
      name: 'TSL Gaming ATM10',
      ip: 'atm10.tslgaming.com',
      region: 'Global',
      note: {
        en: 'NeoForge 1.21.1 public cluster; update to the latest ATM10 release.',
        hi: 'NeoForge 1.21.1 पब्लिक क्लस्टर; लेटेस्ट ATM10 वर्ज़न रखें।',
      },
    },
    {
      name: 'Sprocket ATM10',
      ip: 'atm10.sprocket-audio.co.uk:20999',
      region: 'EU',
      note: {
        en: 'Includes custom port :20999; check version sync on connect.',
        hi: 'कस्टम पोर्ट :20999 शामिल है; कनेक्ट करने से पहले वर्ज़न जांचें।',
      },
    },
  ],
  'better-mc': [
    {
      name: 'BetterMC Official Network',
      ip: 'bettermc.org',
      region: 'NA / EU',
      note: {
        en: 'Official Better MC [FORGE] BMC4 hub on Minecraft 1.20.1.',
        hi: 'Minecraft 1.20.1 पर आधिकारिक Better MC [FORGE] BMC4 हब।',
      },
    },
  ],
  'skyfactory-4': [
    {
      name: 'MineWonderLand SkyFactory 4',
      ip: 'skyfactory4.minewonderland.com',
      region: 'Global',
      note: {
        en: 'Public SkyFactory 4 islands with Prestige & banned-item protections.',
        hi: 'पब्लिक SkyFactory 4 आइलैंड्स व टीम सपोर्ट के साथ।',
      },
    },
    {
      name: 'BacoNetworks SkyFactory 4',
      ip: 'play.baconetworks.com',
      region: 'NA',
      note: {
        en: 'Hub network hosting dedicated SkyFactory 4 nodes.',
        hi: 'SkyFactory 4 नोड्स होस्ट करने वाला मल्टी-सर्वर नेटवर्क।',
      },
    },
  ],
  'ftb-stoneblock-3': [
    {
      name: 'CraftersLand StoneBlock 3',
      ip: 'sb3.craftersland.net',
      region: 'Global',
      note: {
        en: 'Install FTB StoneBlock 3 via FTB App or Prism before joining.',
        hi: 'FTB App या Prism से FTB StoneBlock 3 इंस्टॉल करके जुड़ें।',
      },
    },
    {
      name: 'MineWonderLand StoneBlock 3',
      ip: 'stoneblock3.minewonderland.com',
      region: 'Global',
      note: {
        en: 'Cave survival islands with player shops and chunk loaders.',
        hi: 'प्लेयर शॉप्स और चंक लोडर के साथ गुफा सर्वाइवल सर्वर।',
      },
    },
  ],
  'enigmatica-9-expert': [
    {
      name: 'MineWonderLand Enigmatica 9',
      ip: 'enigmatica9.minewonderland.net',
      region: 'Global',
      note: {
        en: 'Confirm whether node is running standard E9 or E9E pack version.',
        hi: 'कनेक्ट करने से पहले E9 / E9E वर्ज़न मिलान की पुष्टि करें।',
      },
    },
  ],
  'create-astral': [
    {
      name: 'Craft Down Under (CDU)',
      ip: 'ca.playcdu.co',
      region: 'US / EU / AU',
      note: {
        en: 'Multi-region public Create: Astral network on Fabric 1.18.2.',
        hi: 'Fabric 1.18.2 पर मल्टी-रीजन पब्लिक Create: Astral सर्वर।',
      },
    },
  ],
  'sevtech-ages': [
    {
      name: 'MineWonderLand SevTech: Ages',
      ip: 'sevtech.minewonderland.net',
      region: 'Global',
      note: {
        en: 'Runs SevTech: Ages v3.2.3 on Minecraft 1.12.2.',
        hi: 'Minecraft 1.12.2 पर SevTech: Ages v3.2.3 वर्ज़न चलता है।',
      },
    },
  ],
  'prominence-2': [
    {
      name: 'Apollo Network Prominence II',
      ip: 'prom2.apollonetwork.org',
      region: 'Global',
      note: {
        en: 'Dedicated Fabric RPG node for Prominence II: Hasturian Era.',
        hi: 'Prominence II: Hasturian Era के लिए समर्पित Fabric RPG नोड।',
      },
    },
    {
      name: 'Hack The Planet Prominence II',
      ip: 'prom2.hacktheplanet.now',
      region: 'NA',
      note: {
        en: 'Active PvE boss progression & guild server.',
        hi: 'सक्रिय PvE बॉस प्रोग्रेशन और गिल्ड सर्वर।',
      },
    },
    {
      name: 'SilverKeep Prominence II',
      ip: 'Prominence2.SilverKeepMC.com:25561',
      region: 'Global',
      note: {
        en: 'Includes port :25561; keep your Fabric client updated.',
        hi: 'पोर्ट :25561 सहित; अपना Fabric क्लाइंट अपडेट रखें।',
      },
    },
  ],
  gtnh: [
    {
      name: 'Official GTNH Delta',
      ip: 'delta.gtnewhorizons.com',
      region: 'Official',
      note: {
        en: 'Official GTNH 1.7.10 long-term server; check GTNH Discord for latest build.',
        hi: 'आधिकारिक GTNH 1.7.10 लॉन्ग-टर्म सर्वर; लेटेस्ट बिल्ड इस्तेमाल करें।',
      },
    },
    {
      name: 'Official GTNH Epsilon',
      ip: 'epsilon.gtnewhorizons.com',
      region: 'Official',
      note: {
        en: 'Secondary official GregTech: New Horizons community shard.',
        hi: 'दूसरा आधिकारिक GregTech: New Horizons कम्युनिटी सर्वर।',
      },
    },
    {
      name: 'Stone Legion GTNH',
      ip: 'mc.stonelegion.com',
      region: 'NA',
      note: {
        en: 'Long-running veteran GTNH multiplayer community.',
        hi: 'लंबे समय से चल रही अनुभवी GTNH मल्टीप्लेयर कम्युनिटी।',
      },
    },
  ],
  'cobblemon-official': [
    {
      name: 'Complex Gaming Cobblemon',
      ip: 'cobblemon.mc-complex.com',
      region: 'Global',
      note: {
        en: 'Large Cobblemon network with gyms, GTS trading, and tournaments.',
        hi: 'जिम, GTS ट्रेडिंग और टूर्नामेंट वाला बड़ा Cobblemon नेटवर्क।',
      },
    },
    {
      name: 'PokeHub Cobblemon',
      ip: 'mc.pokehub.org',
      region: 'Global',
      note: {
        en: 'Public Cobblemon survival realms with player towns.',
        hi: 'प्लेयर टाउन्स के साथ पब्लिक Cobblemon सर्वाइवल सर्वर।',
      },
    },
    {
      name: 'Poke Legends Cobblemon',
      ip: 'mc.poke-legends.com',
      region: 'Global',
      note: {
        en: 'Community Cobblemon server supporting 1.20.1 Fabric.',
        hi: '1.20.1 Fabric सपोर्ट करने वाला कम्युनिटी Cobblemon सर्वर।',
      },
    },
  ],
  'vault-hunters-3': [
    {
      name: 'EchoSMP Vault Hunters',
      ip: 'vh.echosmp.com',
      region: 'Global',
      note: {
        en: 'Public Vault Hunters 3rd Edition server on Minecraft 1.18.2.',
        hi: 'Minecraft 1.18.2 पर पब्लिक Vault Hunters 3rd Edition सर्वर।',
      },
    },
  ],
  'pixelmon-modpack': [
    {
      name: 'Silvermons Pixelmon',
      ip: 'play.silvermons.com',
      region: 'Global',
      note: {
        en: 'Runs The Pixelmon Modpack (1.16.5 Forge) with player gyms & events.',
        hi: '1.16.5 Forge Pixelmon पैक के लिए प्लेयर जिम और इवेंट्स।',
      },
    },
    {
      name: 'Blaze Gaming Pixelmon',
      ip: 'menu.mc-blaze.com',
      region: 'Global',
      note: {
        en: 'Multi-realm Pixelmon network with custom quests.',
        hi: 'कस्टम क्वेस्ट्स वाला मल्टी-रेल्म Pixelmon नेटवर्क।',
      },
    },
  ],
  'fabulously-optimized': [
    {
      name: 'Hypixel Network (Vanilla Compatible)',
      ip: 'play.hypixel.net',
      region: 'Global',
      note: {
        en: 'Fabulously Optimized is client-side only and works on any vanilla server.',
        hi: 'यह केवल क्लाइंट-साइड FPS पैक है — किसी भी वनीला सर्वर पर चलता है।',
      },
    },
    {
      name: 'Wynncraft MMORPG (Vanilla Compatible)',
      ip: 'play.wynncraft.com',
      region: 'Global',
      note: {
        en: 'Great high-FPS test server using Sodium + Iris shaders.',
        hi: 'Sodium और Iris शेडर्स के साथ स्मूथ MMORPG अनुभव।',
      },
    },
  ],
  'mc-eternal': [
    {
      name: 'CraftersLand MC Eternal',
      ip: 'eternal.craftersland.net',
      region: 'Global',
      note: {
        en: 'Match MC Eternal 1.12.2 version in CurseForge before connecting.',
        hi: 'कनेक्ट करने से पहले CurseForge में MC Eternal 1.12.2 वर्ज़न मिलाएं।',
      },
    },
  ],
  'rad-2': [
    {
      name: 'Craft Down Under (CDU) RAD 2',
      ip: 'r2.playcdu.co',
      region: 'US / EU / AU',
      note: {
        en: 'Public Roguelike Adventures and Dungeons 2 cluster (1.16.5).',
        hi: 'पब्लिक RAD 2 (1.16.5) मल्टी-रीजन क्लस्टर।',
      },
    },
  ],
  'fear-nightfall': [
    {
      name: 'Fear Nightfall Community SMP',
      ip: '199.115.73.20:25565',
      region: 'NA',
      note: {
        en: 'Community horror survival node; verify current whitelist/version status.',
        hi: 'कम्युनिटी हॉरर सर्वाइवल नोड; जुड़ने से पहले वर्ज़न जांचें।',
      },
    },
  ],
  'medieval-mc-mmc4': [
    {
      name: 'Craft Down Under (CDU) MMC',
      ip: 'mcf.playcdu.co',
      region: 'US / EU / AU',
      note: {
        en: 'Check CDU network hub if switching between MMC Fabric & Forge nodes.',
        hi: 'MMC Fabric और Forge नोड्स के लिए CDU नेटवर्क पर वर्ज़न जांचें।',
      },
    },
  ],
  'crazy-craft-updated': [
    {
      name: 'TorchGC Crazy Craft (US)',
      ip: 'mc.torchgc.com',
      region: 'US',
      note: {
        en: 'Public Crazy Craft Updated (1.16.5) US node.',
        hi: 'पब्लिक Crazy Craft Updated (1.16.5) US नोड।',
      },
    },
    {
      name: 'TorchGC Crazy Craft (EU)',
      ip: 'eu.torchgc.com',
      region: 'EU',
      note: {
        en: 'European mirror for Crazy Craft Updated.',
        hi: 'Crazy Craft Updated के लिए यूरोपीय सर्वर।',
      },
    },
  ],
  'ciscos-fantasy-rpg': [
    {
      name: 'Hack The Planet Cisco RPG',
      ip: 'ciscos-ultimate.hacktheplanet.now',
      region: 'Global',
      note: {
        en: 'Public 1.19.2 Forge RPG server for Cisco’s Fantasy Medieval RPG.',
        hi: 'Cisco’s Fantasy Medieval RPG (1.19.2 Forge) पब्लिक सर्वर।',
      },
    },
    {
      name: "Cisco's Odyssey Public Node",
      ip: '209.102.250.233:25565',
      region: 'NA',
      note: {
        en: 'Direct IP for 1.19.2 Forge Ultimate edition.',
        hi: '1.19.2 Forge Ultimate एडिशन के लिए डायरेक्ट IP।',
      },
    },
  ],
  deceasedcraft: [
    {
      name: "b3ck's DeceasedCraft Server",
      ip: 'mc.b3ck.com',
      region: 'Global',
      note: {
        en: 'Zombie apocalypse survival server for DeceasedCraft (1.18.2).',
        hi: 'DeceasedCraft (1.18.2) ज़ॉम्बी सर्वाइवल मल्टीप्लेयर सर्वर।',
      },
    },
    {
      name: 'RuneVeil DeceasedCraft',
      ip: '135.148.52.143:25567',
      region: 'NA',
      note: {
        en: 'Direct IP with port :25567.',
        hi: 'पोर्ट :25567 के साथ डायरेक्ट सर्वर IP।',
      },
    },
  ],
  'project-ozone-3': [
    {
      name: 'CraftersLand Project Ozone 3',
      ip: 'po3.craftersland.net',
      region: 'Global',
      note: {
        en: 'Classic 1.12.2 skyblock server with Titan/Kappa mode options.',
        hi: '1.12.2 क्लासिक स्काईब्लॉक सर्वर।',
      },
    },
    {
      name: 'MineWonderLand PO3 Normal',
      ip: 'ozone3-n.minewonderland.net',
      region: 'Global',
      note: {
        en: 'Project Ozone 3 Normal difficulty public island server.',
        hi: 'Project Ozone 3 नॉर्मल मोड पब्लिक आइलैंड सर्वर।',
      },
    },
  ],
  'steampunk-lps': [
    {
      name: 'ModdedMC Steampunk [LPS]',
      ip: 'steampunk.moddedmc.net',
      region: 'Global',
      note: {
        en: 'Public Create + Airships 1.19.2 server.',
        hi: 'पब्लिक Create व एयरशिप्स 1.19.2 सर्वर।',
      },
    },
    {
      name: 'SilverKeep Steampunk [LPS]',
      ip: 'SteamPunk.SilverKeepMC.com:25560',
      region: 'Global',
      note: {
        en: 'Includes custom port :25560 (1.19.2 Forge).',
        hi: 'कस्टम पोर्ट :25560 सहित (1.19.2 Forge)।',
      },
    },
  ],
};

export function getPublicServersForPack(packId: string): PublicServerEntry[] {
  return PUBLIC_SERVERS_BY_PACK[packId] ?? [];
}
