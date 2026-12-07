import { ModCategory, ModEntry } from "../types/modpack";

export interface ModMediaRecord {
  iconUrl?: string;
  galleryUrls: string[];
}

export interface ModVisualAsset {
  url: string;
  fallbackUrl: string;
  kind: "gallery" | "icon" | "showcase";
}

export const CATEGORY_SHOWCASE_IMAGES: Record<ModCategory, string> = {
  "tech": "/src/assets/images/pack_tech_automation_1796386059538.jpg",
  "magic": "/src/assets/images/pack_magic_arcane_1796386060015.jpg",
  "adventure": "/src/assets/images/pack_rpg_dragons_1796386059983.jpg",
  "storage": "/src/assets/images/mod_storage_network_1796656558388.jpg",
  "worldgen": "/src/assets/images/pack_exploration_biomes_1796386060952.jpg",
  "mobs": "/src/assets/images/mod_mobs_creatures_1796656558170.jpg",
  "farming": "/src/assets/images/mod_farming_harvest_1796656558614.jpg",
  "performance": "/src/assets/images/mod_performance_shaders_1796656559157.jpg",
  "qol": "/src/assets/images/mod_qol_cartography_1796656559438.jpg",
  "equipment": "/src/assets/images/mod_equipment_forge_1796656566845.jpg"
};

export const CATEGORY_SECONDARY_IMAGES: Record<ModCategory, string> = {
  "tech": "/src/assets/images/mod_storage_network_1796656558388.jpg",
  "magic": "/src/assets/images/mod_mobs_creatures_1796656558170.jpg",
  "adventure": "/src/assets/images/mod_equipment_forge_1796656566845.jpg",
  "storage": "/src/assets/images/pack_tech_automation_1796386059538.jpg",
  "worldgen": "/src/assets/images/pack_skyblock_islands_1796386060612.jpg",
  "mobs": "/src/assets/images/pack_rpg_dragons_1796386059983.jpg",
  "farming": "/src/assets/images/pack_skyblock_islands_1796386060612.jpg",
  "performance": "/src/assets/images/pack_exploration_biomes_1796386060952.jpg",
  "qol": "/src/assets/images/mod_storage_network_1796656558388.jpg",
  "equipment": "/src/assets/images/pack_rpg_dragons_1796386059983.jpg"
};

export const MOD_CUSTOM_SHOWCASE: Partial<Record<string, string>> = {
  "ex-nihilo": "/src/assets/images/pack_skyblock_islands_1796386060612.jpg",
  "bonsai-trees": "/src/assets/images/pack_skyblock_islands_1796386060612.jpg",
  "the-vault": "/src/assets/images/pack_rpg_dragons_1796386059983.jpg",
  "twilight-forest": "/src/assets/images/pack_exploration_biomes_1796386060952.jpg",
  "betweenlands": "/src/assets/images/pack_exploration_biomes_1796386060952.jpg",
  "botania": "/src/assets/images/mod_farming_harvest_1796656558614.jpg",
  "forestry": "/src/assets/images/mod_farming_harvest_1796656558614.jpg",
  "dynamic-trees": "/src/assets/images/mod_farming_harvest_1796656558614.jpg",
  "nature-aura": "/src/assets/images/mod_farming_harvest_1796656558614.jpg"
};

export const MOD_MEDIA_MAP: Record<string, ModMediaRecord> = {
  "create": {
    "iconUrl": "https://cdn.modrinth.com/data/LNytGWDc/61d716699bcf1ec42ed4926a9e1c7311be6087e2_96.webp",
    "galleryUrls": []
  },
  "mekanism": {
    "iconUrl": "https://cdn.modrinth.com/data/Ce6I4WUE/ea185eb1300a64867f89101d4798e71a54ef6bed_96.webp",
    "galleryUrls": []
  },
  "thermal-expansion": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/416/889/256/256/637640074258974225.png",
    "galleryUrls": []
  },
  "industrial-foregoing": {
    "iconUrl": "https://cdn.modrinth.com/data/lWxpUd04/a49f4b8e396b3ad4537e02e1c5e95c4c5074f96c_96.webp",
    "galleryUrls": []
  },
  "immersive-engineering": {
    "iconUrl": "https://cdn.modrinth.com/data/tIm2nV03/icon.png",
    "galleryUrls": []
  },
  "gregtech-ceu": {
    "iconUrl": "https://cdn.modrinth.com/data/7tG215v7/b1920d915c87890d82debaef00944997df90d808.png",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/7tG215v7/images/dab88763809c6273b2947356c91ac82883d9392f.png"
    ]
  },
  "ad-astra": {
    "iconUrl": "https://cdn.modrinth.com/data/3ufwT9JF/2e903114b7d89b5e1adc7e15dcfd1ba7a1c59505_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/3ufwT9JF/images/608c0354187296edf5d6008282302cf44568068a_350.webp",
      "https://cdn.modrinth.com/data/3ufwT9JF/images/75c397fb852024a673bc594d7c21965d80d0a3ec_350.webp"
    ]
  },
  "tech-reborn": {
    "iconUrl": "https://cdn.modrinth.com/data/3eMENr4V/4361308b1855d6646a36a6447b9efa8bc2b4a7bf_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/3eMENr4V/images/76d5e05fcd61ff6f1de631ad931170b573dd91e6_350.webp",
      "https://cdn.modrinth.com/data/3eMENr4V/images/d15ba8f0c77144cc005c5e40680612d815a3f9d1_350.webp"
    ]
  },
  "flux-networks": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/46/154/256/256/636051356428336066.png",
    "galleryUrls": []
  },
  "powah": {
    "iconUrl": "https://cdn.modrinth.com/data/KZO4S4DO/2105466943534568c3a1a837df50fd4f5f2e3e14_96.webp",
    "galleryUrls": []
  },
  "extreme-reactors": {
    "iconUrl": "https://cdn.modrinth.com/data/idkvShUy/d1bd2df5321bafc1ab0b7a500109586e2ca8ba6e_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/idkvShUy/images/3ef5ed8a0b259a64a28943f5ea5d544d4217df0d_350.webp",
      "https://cdn.modrinth.com/data/idkvShUy/images/6aa0970c14143868a6ef150a13ed0f0a012726f1_350.webp"
    ]
  },
  "pneumaticcraft": {
    "iconUrl": "https://cdn.modrinth.com/data/ncAcdgk7/898bdd5a5051145c2190d029c16f352e0c7b8347.png",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/ncAcdgk7/images/3f578322ab6460bdfcc855d4f79cced85f3bd745_350.webp",
      "https://cdn.modrinth.com/data/ncAcdgk7/images/afe6e51833057ae47cc0e985a4219b6a83efb261.png"
    ]
  },
  "galacticraft": {
    "iconUrl": "https://cdn.modrinth.com/data/ZnmdXAk2/40ffd656020315cea8a7301ba8e5269016622b0d_96.webp",
    "galleryUrls": []
  },
  "nuclearcraft": {
    "iconUrl": "https://cdn.modrinth.com/data/Qvd8pl5G/1f49d895280ac6d606f215775e3844430f0f7f99_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/Qvd8pl5G/images/9cc939d13576840742dd3a3e013be48b2cd456ca_350.webp",
      "https://cdn.modrinth.com/data/Qvd8pl5G/images/a2217842537b25188fa41fe173936c8e7832358f_350.webp"
    ]
  },
  "ender-io": {
    "iconUrl": "https://cdn.modrinth.com/data/49ZofO4f/b2030ea8c59bccd592dfff537987c8d4a4d43dec.png",
    "galleryUrls": []
  },
  "mystical-agriculture": {
    "iconUrl": "https://cdn.modrinth.com/data/C95ReXie/2bddd50d346a470536319c9c1ae6c21f6a5b3e72_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/C95ReXie/images/905df0baa810e976e55a013eff7c9ddcec104328_350.webp",
      "https://cdn.modrinth.com/data/C95ReXie/images/fb871dcf1833558abfc56dc2b9f39bf57fe01572_350.webp"
    ]
  },
  "ae2": {
    "iconUrl": "https://cdn.modrinth.com/data/XxWD5pD3/60b001515abbf6ebf32bc2729b0ddd95d2793feb_96.webp",
    "galleryUrls": []
  },
  "refined-storage": {
    "iconUrl": "https://cdn.modrinth.com/data/KDvYkUg3/be094d898dbfe003baaa6e86098145eec8dbec9b_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/KDvYkUg3/images/a20081a3809d5582abbade3ffb360fb2ea2b429d_350.webp",
      "https://cdn.modrinth.com/data/KDvYkUg3/images/61c9476ee1c48d3e6182483d4c624bd2ac456bc7_350.webp"
    ]
  },
  "sophisticated-backpacks": {
    "iconUrl": "https://cdn.modrinth.com/data/TyCTlI4b/e31c7e2f8769d317339e25b2a8d1b40fbf312729_96.webp",
    "galleryUrls": []
  },
  "compact-machines": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/10/602/256/256/635460270800375500.png",
    "galleryUrls": []
  },
  "botania": {
    "iconUrl": "https://cdn.modrinth.com/data/pfjLUfGv/e40d77bf0245907048fb71b5a64ec3de10099ef1_96.webp",
    "galleryUrls": []
  },
  "ars-nouveau": {
    "iconUrl": "https://cdn.modrinth.com/data/TKB6INcv/7ccd369857b70b16e0fbd3f10e5278b0f75c7772_96.webp",
    "galleryUrls": []
  },
  "thaumcraft": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/9/951/256/256/635442866020755480.jpeg",
    "galleryUrls": []
  },
  "astral-sorcery": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/88/266/256/256/636222656989756330.png",
    "galleryUrls": []
  },
  "blood-magic": {
    "iconUrl": "https://cdn.modrinth.com/data/PbNc6qBY/4662cc0de2f217742fe0b257ed9398244d9e298a_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/PbNc6qBY/images/c5a100827f60c40c6c6f4bd9d95740dbcc53b3cd_350.webp",
      "https://cdn.modrinth.com/data/PbNc6qBY/images/8428730a1c1f96568064820ec49b331530968241_350.webp"
    ]
  },
  "irons-spells": {
    "iconUrl": "https://cdn.modrinth.com/data/s4OWxYQQ/6a1f5c6adb434a6c56c1975af6f4fbde3ba907ff.png",
    "galleryUrls": []
  },
  "occultism": {
    "iconUrl": "https://cdn.modrinth.com/data/sbJh4AZw/682613d6915cc19cee17a95b73f954ae6353a515_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/sbJh4AZw/images/a0e237a422ae8c34ecf353ed35dfa0628ad19e46_350.webp",
      "https://cdn.modrinth.com/data/sbJh4AZw/images/44a3d5ac7e0d3a5bb82310fef7ca9deaf0cbfcd1_350.webp"
    ]
  },
  "twilight-forest": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/14/212/256/256/635589178760357568.png",
    "galleryUrls": []
  },
  "aether": {
    "iconUrl": "https://cdn.modrinth.com/data/YhmgMVyu/f76fada67156fdeab0974f5f791f936be524d5d3_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/YhmgMVyu/images/6bcfa05c5228af0eaa3abb567cea8072720f2fc1_350.webp",
      "https://cdn.modrinth.com/data/YhmgMVyu/images/bb16f46563ca8c2a6c89b3b883c818a7dab4d3b1_350.webp"
    ]
  },
  "deeper-and-darker": {
    "iconUrl": "https://cdn.modrinth.com/data/fnAffV0n/be8023f374038c6bd8a52a0e5b2cbc4eb1a37746_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/fnAffV0n/images/e8113c1d857066d7d9955e4bb863f4b7fdff8387_350.webp",
      "https://cdn.modrinth.com/data/fnAffV0n/images/fe0d52b4bbe5daf128bf5c392f26856303e10db1_350.webp"
    ]
  },
  "cataclysm": {
    "iconUrl": "https://cdn.modrinth.com/data/46KJle7n/4de43b519c4b4ce09c5a3155e908da446dbf455a_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/46KJle7n/images/04cc6a87394c250a764687524c40f07013ece1de_350.webp",
      "https://cdn.modrinth.com/data/46KJle7n/images/63b87fce129fd28949028341562282d7233a86b2_350.webp"
    ]
  },
  "ice-and-fire": {
    "iconUrl": "https://cdn.modrinth.com/data/LVnvHVBp/b42825a026d1d58d97fd81ed4ef429ca86c838d5_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/LVnvHVBp/images/5cdf2b6c914c5c8b41ded4784ee6482008511ebb_350.webp",
      "https://cdn.modrinth.com/data/LVnvHVBp/images/38167ca3a038a750df34f767aa5c4977d7c9e775_350.webp"
    ]
  },
  "alexs-mobs": {
    "iconUrl": "https://cdn.modrinth.com/data/2cMuAZAp/fbe04602fb0fb336be05e7c40378156b49d50156_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/2cMuAZAp/images/5549e53d4639a7cae5cf4fa04f87a03c4ef299dc_350.webp",
      "https://cdn.modrinth.com/data/2cMuAZAp/images/0e8107d2528f683051477ac7359c943c8eae4c64_350.webp"
    ]
  },
  "lycanites-mobs": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/206/409/256/256/636957183817418256.png",
    "galleryUrls": []
  },
  "betweenlands": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/37/49/256/256/635946831519953877.png",
    "galleryUrls": []
  },
  "epic-fight": {
    "iconUrl": "https://cdn.modrinth.com/data/vu3NZ5Ma/5a7173ca96b8f4bd655b71ba54b599d19d6b9b7c_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/vu3NZ5Ma/images/59f2673b64d5444da1bb9fafbc462d82e52682b8.png",
      "https://cdn.modrinth.com/data/vu3NZ5Ma/images/40d00a97be02ccc4759b35d3b7ef490a6da190cd_350.webp"
    ]
  },
  "better-combat": {
    "iconUrl": "https://cdn.modrinth.com/data/5sy6g3kz/4d59a2a1ddd25f977b39c89e391edc4cdc7c71ba_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/5sy6g3kz/images/38efa008bc297aa49572761bed1eff2399a1b2dc.gif",
      "https://cdn.modrinth.com/data/5sy6g3kz/images/d05e3c914008be42cb89db190ae73f767ca97873.gif"
    ]
  },
  "tinkers-construct": {
    "iconUrl": "https://cdn.modrinth.com/data/rxIIYO6c/4c1b02748edd2def6a2427f494735641570c34ec_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/rxIIYO6c/images/7407f5a8b0df6fdc64036e188cd6a9efd0e25818.png",
      "https://cdn.modrinth.com/data/rxIIYO6c/images/9ff7c6d3d0fa84744d21036759ed59d027eb7d6b_350.webp"
    ]
  },
  "apotheosis": {
    "iconUrl": "https://cdn.modrinth.com/data/rqFWfVlz/28988b67466cf077778c12c7798fbbb0bad97e03_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/rqFWfVlz/images/db664026366182372928c5e24d366d79998a6366_350.webp"
    ]
  },
  "tough-as-nails": {
    "iconUrl": "https://cdn.modrinth.com/data/ge1sOdFH/fa385c1d5ed5638282faf31e8fc94884bd60d86e.png",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/ge1sOdFH/images/d4c40019a8452b9914536a9cc4d38d9bb0b2b104_350.webp",
      "https://cdn.modrinth.com/data/ge1sOdFH/images/16b5f2727c6a45af37183a9d69d10d13c6f1470a_350.webp"
    ]
  },
  "first-aid": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/116/454/256/256/636398519365467447.png",
    "galleryUrls": []
  },
  "spartan-weaponry": {
    "iconUrl": "https://cdn.modrinth.com/data/icU5P2Mk/f13551ab4b8e441a15214df5680bd0c953f8633c_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/icU5P2Mk/images/417137021edddfdb16b8b06248d1d3c21e97d20c_350.webp"
    ]
  },
  "simply-swords": {
    "iconUrl": "https://cdn.modrinth.com/data/bK3Ubu9p/9d244d5a3b7a3a15ffa749d941fb6c40445afcdd_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/bK3Ubu9p/images/161381ffe5ad814adebcbc14e5d8b75be334d825_350.webp",
      "https://cdn.modrinth.com/data/bK3Ubu9p/images/0cd2879cd81ba30ae95076b243a75d973c7e36d8_350.webp"
    ]
  },
  "biomes-o-plenty": {
    "iconUrl": "https://cdn.modrinth.com/data/HXF82T3G/ffb870e12c325b795d54833f8f899126553ef06f.png",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/HXF82T3G/images/0e0646c3b6c103b40e9028b132970f42751a5c57_350.webp",
      "https://cdn.modrinth.com/data/HXF82T3G/images/2debe9e0c38f3f302a60029883d8ce2121e375af_350.webp"
    ]
  },
  "terralith": {
    "iconUrl": "https://cdn.modrinth.com/data/8oi3bsk5/1959d924a1088944bbf07a06ba523726112d7e7a_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/8oi3bsk5/images/c4168f5d280c85e0e3d050bb8f3bc776fd0762d4_350.webp",
      "https://cdn.modrinth.com/data/8oi3bsk5/images/4957da7c3da1386fb12b76001a2321be7b2ff9bc_350.webp"
    ]
  },
  "better-end-nether": {
    "iconUrl": "https://cdn.modrinth.com/data/gc8OEnCC/3afe2f097e9deff31158da380647fdc47131756f_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/gc8OEnCC/images/9832581d72717730859c586c1ff80d35edabca4c_350.webp"
    ]
  },
  "yungs-better": {
    "iconUrl": "https://cdn.modrinth.com/data/o1C1Dkj5/9b54b2d932a5a5b6565c93814935c04902f3179b_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/o1C1Dkj5/images/45d0d4d902aac0cdda4db45f92a9470429f1fd8a_350.webp",
      "https://cdn.modrinth.com/data/o1C1Dkj5/images/4efef54c35e02be3df44598dfe3e6babf145ab25_350.webp"
    ]
  },
  "when-dungeons-arise": {
    "iconUrl": "https://cdn.modrinth.com/data/8DfbfASn/4240773f6aa5f8c69f44a5e2e0ff313f98ff3389_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/8DfbfASn/images/4a6a1a0cb9e107505b4c1a9a0c8dc506a426b27d_350.webp",
      "https://cdn.modrinth.com/data/8DfbfASn/images/49d30adf89cbbfff2c4bd41c8bc0d8ea96a9c6ab_350.webp"
    ]
  },
  "cobblemon": {
    "iconUrl": "https://cdn.modrinth.com/data/MdwFAVRL/abfca1654a2d09bab85cbffcc9869938c951ee0e_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/MdwFAVRL/images/43765359395bb8216a238d18c02a045106d7bad4_350.webp",
      "https://cdn.modrinth.com/data/MdwFAVRL/images/1867aa59320a9616e2bde500870c45c41247da3f_350.webp"
    ]
  },
  "pixelmon": {
    "iconUrl": "https://cdn.modrinth.com/data/59ZceYlU/e16493aab7b0a32a2c9920cb0d89ebe06c4b3726_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/59ZceYlU/images/ec971373adea4bf806ae407f5ad524f27cb49932_350.webp"
    ]
  },
  "ex-nihilo": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/346/120/256/256/637494562265031143.png",
    "galleryUrls": []
  },
  "bonsai-trees": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/124/469/256/256/636422679904417637.png",
    "galleryUrls": []
  },
  "the-vault": {
    "galleryUrls": []
  },
  "totemic": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/27/946/256/256/635818854892136177.png",
    "galleryUrls": []
  },
  "farmers-delight": {
    "iconUrl": "https://cdn.modrinth.com/data/R2OftAxM/8e7aa38ab94d94bb0a2894a218b69beb49002b34.png",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/R2OftAxM/images/cae99b4488deda3ba6c3ad25fabbddd0dff154fc_350.webp",
      "https://cdn.modrinth.com/data/R2OftAxM/images/ae533ae3e35b41e9063d3edba36b5b18ac6f0f25_350.webp"
    ]
  },
  "sodium-embeddium": {
    "iconUrl": "https://cdn.modrinth.com/data/AANobbMI/295862f4724dc3f78df3447ad6072b2dcd3ef0c9_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/AANobbMI/images/d84313e6f57dc9e7896961dbd2dfc2689d482758_350.webp",
      "https://cdn.modrinth.com/data/AANobbMI/images/6b0e58705156ba67a6d97a74b9f9ac05da69f502_350.webp"
    ]
  },
  "iris-oculus": {
    "iconUrl": "https://cdn.modrinth.com/data/YL57xq9U/18d0e7f076d3d6ed5bedd472b853909aac5da202_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/YL57xq9U/images/17f09a3d424d6e2005fcecc81838780a6847f8ce_350.webp",
      "https://cdn.modrinth.com/data/YL57xq9U/images/44245979cecbf237a3b26f375a0dc4f3a21dcf3d_350.webp"
    ]
  },
  "lithium-ferritecore": {
    "iconUrl": "https://cdn.modrinth.com/data/gvQqBUqZ/bcc8686c13af0143adf4285d741256af824f70b7_96.webp",
    "galleryUrls": []
  },
  "jei-rei-emi": {
    "iconUrl": "https://cdn.modrinth.com/data/u6dRKJwZ/4a3f18ac0d096c9f8e9176984c44be4e58f94c89_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/u6dRKJwZ/images/3eeba45a5139933d338cb1b3d93ba341693f9ed8_350.webp",
      "https://cdn.modrinth.com/data/u6dRKJwZ/images/7e845f89fbd1cece7cbec9474c193d500d34e5d9_350.webp"
    ]
  },
  "jade-wthit": {
    "iconUrl": "https://cdn.modrinth.com/data/nvQzSEkH/b04217bc2b7dc524c4d12f81ff42cc1cefb9b0fc_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/nvQzSEkH/images/4b47304960861088536652dfcc9dbf42ef59ce5e.png",
      "https://cdn.modrinth.com/data/nvQzSEkH/images/0bf8da81675d890d2bccba0ed0f51a0fabef5267.png"
    ]
  },
  "waystones": {
    "iconUrl": "https://cdn.modrinth.com/data/LOpKHB2A/d56c030a875582aff5bab477ddcfec317a1610f0_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/LOpKHB2A/images/6f91f54ef37b6b19c06685231d81f03d28601e6d_350.webp",
      "https://cdn.modrinth.com/data/LOpKHB2A/images/92710408f5a5af74912862a94e7fc30166f191ea_350.webp"
    ]
  },
  "journeymap-xaeros": {
    "iconUrl": "https://cdn.modrinth.com/data/1bokaNcj/354080f65407e49f486fcf9c4580e82c45ae63b8_96.webp",
    "galleryUrls": []
  },
  "ftb-quests": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/972/571/256/256/638474884805475097.png",
    "galleryUrls": []
  },
  "mod-menu": {
    "iconUrl": "https://cdn.modrinth.com/data/mOgUt4GM/5a20ed1450a0e1e79a1fe04e61bb4e5878bf1d20.png",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/mOgUt4GM/images/70fd54b0579f2de3ac45fa9650aca2ec8ff0882b_350.webp",
      "https://cdn.modrinth.com/data/mOgUt4GM/images/92397b510671ef89974665cfa6309c5da081b8f8_350.webp"
    ]
  },
  "goblin-traders": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/871/321/256/256/638288811545199466.png",
    "galleryUrls": []
  },
  "paragliders": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/144/153/256/256/636553981575772547.png",
    "galleryUrls": []
  },
  "simple-voice-chat": {
    "iconUrl": "https://cdn.modrinth.com/data/9eGKb6K1/icon.png",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/9eGKb6K1/images/b67e87100eb56b0095efdb80a14e43a7cce812da_350.webp",
      "https://cdn.modrinth.com/data/9eGKb6K1/images/972b1b3ddd3d7a3305b018ac73b960378a034b34_350.webp"
    ]
  },
  "draconic-evolution": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/9/890/256/256/635440874545018659.png",
    "galleryUrls": []
  },
  "forestry": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/5/961/256/256/635351438467975270.png",
    "galleryUrls": []
  },
  "nature-aura": {
    "iconUrl": "https://cdn.modrinth.com/data/4cJkN3aF/d2edf7ab7b8048f3a92df7a4963dc2ce3e3ad803.png",
    "galleryUrls": []
  },
  "chipped": {
    "iconUrl": "https://cdn.modrinth.com/data/BAscRYKm/4faa514b4824672a0877d026bcd5a94bc8aad985_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/BAscRYKm/images/0c00e1552db6d8d33ac5a0b86483b84486d82ee7_350.webp",
      "https://cdn.modrinth.com/data/BAscRYKm/images/e232bdc280c1468037cc8afdef3dc5d2fcd6caf5_350.webp"
    ]
  },
  "dynamic-trees": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/111/638/256/256/636389419656399314.png",
    "galleryUrls": []
  },
  "mythic-metals": {
    "iconUrl": "https://cdn.modrinth.com/data/bAWzYNRd/ca306871848f7a83f98d76153e6342e2be10cc16_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/bAWzYNRd/images/6f07b2ebc3de42ee0232cc9ca5f7200f4f1ecb09_350.webp",
      "https://cdn.modrinth.com/data/bAWzYNRd/images/c118985bdff1743ff06068fb352d07b840ce9bfd_350.webp"
    ]
  },
  "mowzies-mobs": {
    "iconUrl": "https://cdn.modrinth.com/data/BFbX9xcm/9a003725e2cf1cbe4e42807d394b87710b5c3e4d.png",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/BFbX9xcm/images/5e4627e428d87fa62555dc9b0860047ad182ae88_350.webp",
      "https://cdn.modrinth.com/data/BFbX9xcm/images/f6d1e65a49f485f27cb4db166930a50a9ece0699.png"
    ]
  },
  "tacz-guns": {
    "iconUrl": "https://cdn.modrinth.com/data/SzzJttH8/fd27766d2bb8390d284696b1dbd358f87e081439_96.webp",
    "galleryUrls": [
      "https://cdn.modrinth.com/data/SzzJttH8/images/8bc446ff5ef3e8df299aae384b0f45eb2f13138f_350.webp",
      "https://cdn.modrinth.com/data/SzzJttH8/images/eae5350e565300f46ded15a538f1a3aa09ab9192_350.webp"
    ]
  },
  "valkyrien-skies": {
    "iconUrl": "https://cdn.modrinth.com/data/V5ujR2yw/d156dee2ce00ca6ce07343bf8db374a05893f376.png",
    "galleryUrls": []
  },
  "cave-dweller": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/887/604/256/256/638325163547497229.png",
    "galleryUrls": []
  },
  "projecte": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/14/116/256/256/635585771940921304.png",
    "galleryUrls": []
  },
  "silent-gear": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/358/170/256/256/637518570685595613.png",
    "galleryUrls": []
  },
  "minecolonies": {
    "iconUrl": "https://media.forgecdn.net/avatars/thumbnails/41/680/256/256/635999200063962019.png",
    "galleryUrls": []
  },
  "modern-industrialization": {
    "iconUrl": "https://cdn.modrinth.com/data/Gov5Dboq/f0b1fd29af5f8d6f0ce7421106efc8323e29afae_96.webp",
    "galleryUrls": []
  }
};

export function getModVisualAssets(mod: ModEntry): {
  iconUrl: string | null;
  primaryVisual: ModVisualAsset;
  secondaryVisual: ModVisualAsset;
} {
  const media = MOD_MEDIA_MAP[mod.id] ?? { galleryUrls: [] };
  const primaryFallback =
    MOD_CUSTOM_SHOWCASE[mod.id] ?? CATEGORY_SHOWCASE_IMAGES[mod.category];
  const secondaryFallback =
    CATEGORY_SECONDARY_IMAGES[mod.category] === primaryFallback
      ? CATEGORY_SHOWCASE_IMAGES[mod.category]
      : CATEGORY_SECONDARY_IMAGES[mod.category];

  const iconUrl = media.iconUrl ?? null;
  const g0 = media.galleryUrls[0];
  const g1 = media.galleryUrls[1];

  if (g0 && g1) {
    return {
      iconUrl,
      primaryVisual: { url: g0, fallbackUrl: primaryFallback, kind: "gallery" },
      secondaryVisual: { url: g1, fallbackUrl: secondaryFallback, kind: "gallery" },
    };
  }

  if (g0) {
    return {
      iconUrl,
      primaryVisual: { url: g0, fallbackUrl: primaryFallback, kind: "gallery" },
      secondaryVisual: iconUrl
        ? { url: iconUrl, fallbackUrl: secondaryFallback, kind: "icon" }
        : { url: secondaryFallback, fallbackUrl: primaryFallback, kind: "showcase" },
    };
  }

  if (iconUrl) {
    return {
      iconUrl,
      primaryVisual: { url: primaryFallback, fallbackUrl: secondaryFallback, kind: "showcase" },
      secondaryVisual: { url: iconUrl, fallbackUrl: secondaryFallback, kind: "icon" },
    };
  }

  return {
    iconUrl: null,
    primaryVisual: { url: primaryFallback, fallbackUrl: secondaryFallback, kind: "showcase" },
    secondaryVisual: { url: secondaryFallback, fallbackUrl: primaryFallback, kind: "showcase" },
  };
}
