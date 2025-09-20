
export type Destination = {
  id: string;
  name: string;
  description: string;
  imageId: string;
};

export const destinations: Destination[] = [
  {
    id: 'pyramids-of-giza',
    name: 'Pyramids of Giza',
    description: 'Golden limestone pyramids rising against a wide desert sky with the Sphinx in the foreground and tourists or camels dotting the sand.',
    imageId: 'dest_pyramids_giza',
  },
  {
    id: 'victoria-falls',
    name: 'Victoria Falls',
    description: 'A curtain of mist and roaring white water plunging into a gorge, rainbow arcs visible on sunny days, framed by lush green riverbanks.',
    imageId: 'dest_victoria_falls',
  },
  {
    id: 'table-mountain',
    name: 'Table Mountain',
    description: 'Flat-topped silhouette seen from Cape Town, with cable cars or hikers on the plateau and the city/ocean below.',
    imageId: 'dest_table_mountain',
  },
  {
    id: 'serengeti-national-park',
    name: 'Serengeti National Park',
    description: 'A vast golden savanna populated by migrating wildebeest and zebras, with an acacia tree and a distant thunderhead.',
    imageId: 'dest_serengeti',
  },
  {
    id: 'mount-kilimanjaro',
    name: 'Mount Kilimanjaro',
    description: 'Snow-capped peak towering above cloud layer, often framed from the plains with foreground acacia or hikers at base camp.',
    imageId: 'dest_kilimanjaro',
  },
  {
    id: 'marrakech-medina',
    name: 'Marrakech Medina & Jemaa el-Fnaa',
    description: 'A bustling square of market stalls, colorful textiles, snake-charmers, and spice displays with historic ochre buildings behind.',
    imageId: 'dest_marrakech',
  },
  {
    id: 'omo-valley-villages',
    name: 'Omo Valley villages',
    description: 'Portrait-style shots of traditional thatched huts and people in vivid traditional dress with painted faces or adornments.',
    imageId: 'dest_omo_valley',
  },
  {
    id: 'djenne-mosque',
    name: 'Djenne Mosque',
    description: 'Massive sun-baked earthen mosque with buttresses and wooden scaffolding poles projecting from walls, set against a blue sky.',
    imageId: 'dest_djenne_mosque',
  },
  {
    id: 'bazaruto-archipelago',
    name: 'Bazaruto Archipelago',
    description: 'Turquoise shallow lagoons with white sandbanks, coral reefs visible under clear water and small fishing boats.',
    imageId: 'dest_bazaruto',
  },
  {
    id: 'whale-coast-hermanus',
    name: 'Whale Coast (Hermanus)',
    description: 'Shoreline cliffs with people watching southern right whales surfacing close to shore; flukes and water spouts visible.',
    imageId: 'dest_whale_coast',
  },
  {
    id: 'sidi-bou-said',
    name: 'Sidi Bou Said',
    description: 'Picturesque white and blue houses on a cliff above the Mediterranean, narrow alleys, bougainvillea-draped walls.',
    imageId: 'dest_sidi_bou_said',
  },
  {
    id: 'kidepo-valley-national-park',
    name: 'Kidepo Valley National Park',
    description: 'Remote savanna vistas dotted with wildlife and distant rocky outcrops under wide open skies.',
    imageId: 'dest_kidepo_valley',
  },
  {
    id: 'la-digue-anse-source-dargent',
    name: 'La Digue & Anse Source d’Argent',
    description: 'Granite boulder-framed white sand beach with crystal water and palm shadows; unique rounded rocks form a signature foreground.',
    imageId: 'dest_la_digue',
  },
  {
    id: 'mount-cameroon',
    name: 'Mount Cameroon',
    description: 'Volcanic peak rising above rainforest with clouds hugging slopes; trekkers or lava fields appear in some shots.',
    imageId: 'dest_mount_cameroon',
  },
  {
    id: 'blyde-river-canyon',
    name: 'Blyde River Canyon',
    description: 'Deep green canyon vistas with sheer cliffs and the river far below, viewpoints showing curving ridgelines and misty distance.',
    imageId: 'dest_blyde_river',
  },
  {
    id: 'eiffel-tower',
    name: 'Eiffel Tower',
    description: 'Iron lattice tower from below or across the Seine, often with the Champ de Mars lawns or sparkling lights at dusk.',
    imageId: 'dest_eiffel_tower',
  },
  {
    id: 'colosseum',
    name: 'Colosseum',
    description: 'Ancient oval stone amphitheater with dramatic arches and tourists in the foreground; golden-hour light accentuates texture.',
    imageId: 'dest_colosseum',
  },
  {
    id: 'santorini-oia',
    name: 'Santorini (Oia)',
    description: 'Whitewashed houses and blue domes cascading down cliffs with caldera and sunset over the Aegean Sea.',
    imageId: 'dest_santorini',
  },
  {
    id: 'sagrada-familia',
    name: 'Sagrada Família',
    description: 'Intricate spires of Gaudí’s basilica silhouetted against sky; close-ups show organic stonework and colorful stained glass interiors.',
    imageId: 'dest_sagrada_familia',
  },
  {
    id: 'stonehenge',
    name: 'Stonehenge',
    description: 'Ring of standing stones on grassy plain at sunrise or sunset with low sun casting long shadows and an expansive sky.',
    imageId: 'dest_stonehenge',
  },
  {
    id: 'great-wall-of-china',
    name: 'Great Wall of China',
    description: 'Long stone ramparts snaking over forested ridges, watchtowers punctuating the horizon with hikers on top.',
    imageId: 'dest_great_wall_china',
  },
  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    description: 'Symmetrical white marble mausoleum reflected in a long reflecting pool, framed by red sandstone gates and gardens.',
    imageId: 'dest_taj_mahal',
  },
  {
    id: 'angkor-wat',
    name: 'Angkor Wat',
    description: 'Temple towers mirrored in tranquil moat at sunrise, with lotus ponds and ancient stone carvings visible.',
    imageId: 'dest_angkor_wat',
  },
  {
    id: 'mount-fuji',
    name: 'Mount Fuji & Lake Kawaguchi',
    description: 'Iconic conical peak reflected in calm lake, with cherry blossoms or autumn foliage as seasonal foregrounds.',
    imageId: 'dest_mount_fuji',
  },
  {
    id: 'petra',
    name: 'Petra',
    description: 'Rose-red rock façade (Al-Khazneh) revealed in canyon opening with tourists standing below to show scale.',
    imageId: 'dest_petra',
  },
  {
    id: 'ha-long-bay',
    name: 'Ha Long Bay',
    description: 'Limestone karst islands rising from emerald water, with junk boats drifting between them and mist in the distance.',
    imageId: 'dest_ha_long_bay',
  },
  {
    id: 'burj-khalifa',
    name: 'Burj Khalifa',
    description: 'World\'s tallest spire piercing the sky, often photographed from below with surrounding modern skyline and fountain shows.',
    imageId: 'dest_burj_khalifa',
  },
  {
    id: 'grand-canyon',
    name: 'Grand Canyon',
    description: 'Immense red-rock chasm layered in geological strata, with dramatic cliffs, river ribbon far below, and a vast sky.',
    imageId: 'dest_grand_canyon',
  },
  {
    id: 'statue-of-liberty',
    name: 'Statue of Liberty & Ellis Island',
    description: 'Copper statue against the Manhattan skyline or close-ups framed by harbor water and ferry bustle.',
    imageId: 'dest_statue_liberty',
  },
  {
    id: 'machu-picchu',
    name: 'Machu Picchu',
    description: 'Ancient stone terraces and citadel perched on a ridge with cloud-wreathed peaks and terraces dropping into the valley.',
    imageId: 'dest_machu_picchu',
  },
  {
    id: 'christ-the-redeemer',
    name: 'Christ the Redeemer',
    description: 'Massive statue with outstretched arms atop Corcovado, city and bay spread below, often captured with dramatic clouds or sunset.',
    imageId: 'dest_christ_redeemer',
  },
  {
    id: 'sydney-opera-house',
    name: 'Sydney Opera House',
    description: 'Iconic shell-like roof sails photographed from the harbor with the Sydney Harbour Bridge as backdrop and ferries in the water.',
    imageId: 'dest_sydney_opera',
  },
  {
    id: 'great-barrier-reef',
    name: 'Great Barrier Reef',
    description: 'Aerial or underwater shots of coral gardens and colorful reef fish in clear, turquoise ocean water.',
    imageId: 'dest_great_barrier_reef',
  },
  {
    id: 'milford-sound',
    name: 'Milford Sound',
    description: 'Narrow fjord with sheer cliffs and waterfalls plunging into glassy dark water, often under brooding skies.',
    imageId: 'dest_milford_sound',
  },
  {
    id: 'bora-bora',
    name: 'Bora Bora',
    description: 'Overwater bungalows above a turquoise lagoon with a dramatic volcanic peak (Mount Otemanu) in the background.',
    imageId: 'dest_bora_bora',
  },
];
