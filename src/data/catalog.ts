export type FlavourId = 'hot-shot' | 'creamy-storm' | 'cheese-blast';

export interface NutritionRow {
  label: string;
  per100g: string;
  per28g: string;
  indent?: boolean;
}

export interface FlavourSpec {
  id: FlavourId;
  name: string;
  subtitle: string;
  tagline: string;
  description: string;
  accentHex: string;
  accentSoftBg: string;
  accentBorder: string;
  spiceLevel: string;
  flavourProfile: string;
  packImage: string;
  bowlImage: string;
  showcaseImage: string;
  specSheetImage: string;
  ingredients: string;
  servingSize: string;
  servingsPerPack: string;
  energyHighlight28g: string;
  proteinHighlight100g: string;
  addedSugar: string;
  transFat: string;
  cholesterol: string;
  allergenNote: string;
  nutritionRows: NutritionRow[];
}

export const FLAVOURS: FlavourSpec[] = [
  {
    id: 'hot-shot',
    name: 'Hot Shot',
    subtitle: 'Fiery Peri Peri',
    tagline: 'Bold heat. Zero guilt.',
    description:
      'Roasted makhana tumbled in red chilli, garlic, cumin, dried mango, and warm whole spices for a sharp peri-peri kick that finishes clean and crunchy.',
    accentHex: '#E03A2D',
    accentSoftBg: 'rgba(224, 58, 45, 0.12)',
    accentBorder: 'rgba(224, 58, 45, 0.35)',
    spiceLevel: 'High Heat',
    flavourProfile: 'Smoky · Tangy · Peri Peri',
    packImage: '/assets/catalog/pack_hot_shot.jpg',
    bowlImage: '/assets/catalog/bowl_hot_shot.jpg',
    showcaseImage: '/assets/catalog/showcase_hot_shot.jpg',
    specSheetImage: '/assets/catalog/page_04.jpg',
    ingredients:
      "Roasted Makhana, Rice Bran Oil, Spices and Condiments (Red Chilli, Dried Garlic, Dried Onion, Cumin, Dried Mango, Coriander Seeds, Dried Ginger, Turmeric, Bishop's Weed, Black Pepper, Cinnamon, Fenugreek Seeds, Nutmeg, Mace), Iodised Salt, Sugar, Maltodextrin, Hydrolysed Vegetable Protein (Peanuts), Acidity Regulators (E330, E296), Colour (E160c), Flavour Enhancers (E627, E631), Flavouring.",
    servingSize: '28 g',
    servingsPerPack: '1',
    energyHighlight28g: '130 Kcal',
    proteinHighlight100g: '6.7 g',
    addedSugar: '0 g',
    transFat: '0 g',
    cholesterol: '0 mg',
    allergenNote: 'Contains Peanut (from hydrolysed vegetable protein). Processed in a facility that may handle milk and tree nuts.',
    nutritionRows: [
      { label: 'Energy Value (KJ / Kcal)', per100g: '1946 / 465', per28g: '544 / 130' },
      { label: 'Protein (g)', per100g: '6.7', per28g: '1.9' },
      { label: 'Carbohydrate (g)', per100g: '64.9', per28g: '18' },
      { label: 'of which sugars (g)', per100g: '5.5', per28g: '1.5', indent: true },
      { label: 'Added Sugar (g)', per100g: '0', per28g: '0', indent: true },
      { label: 'Dietary Fiber (g)', per100g: '2.5', per28g: '0.7' },
      { label: 'Fat (g)', per100g: '23.4', per28g: '6.6' },
      { label: 'of which saturates (g)', per100g: '2.8', per28g: '0.8', indent: true },
      { label: 'Trans Fat (g)', per100g: '0', per28g: '0', indent: true },
      { label: 'Cholesterol (mg)', per100g: '0', per28g: '0' },
      { label: 'Salt (g)', per100g: '0.114', per28g: '0.032' },
    ],
  },
  {
    id: 'creamy-storm',
    name: 'Creamy Storm',
    subtitle: 'Cream & Onion',
    tagline: 'Smooth crunch. Fresh herb lift.',
    description:
      'Airy roasted lotus seeds dusted with rich milk solids, sweet onion, bright parsley, and a hint of yellow chilli for effortless everyday snacking.',
    accentHex: '#49B63E',
    accentSoftBg: 'rgba(73, 182, 62, 0.12)',
    accentBorder: 'rgba(73, 182, 62, 0.35)',
    spiceLevel: 'Mild',
    flavourProfile: 'Creamy · Savoury · Herb',
    packImage: '/assets/catalog/pack_creamy_storm.jpg',
    bowlImage: '/assets/catalog/bowl_creamy_storm.jpg',
    showcaseImage: '/assets/catalog/showcase_creamy_storm.jpg',
    specSheetImage: '/assets/catalog/page_06.jpg',
    ingredients:
      'Roasted Makhana, Rice Bran Oil, Spices and Condiments (Yellow Chilli, Onion (2%), Parsley), Iodised Salt, Sugar, Milk Solids (3.5%), Maltodextrin, Hydrolysed Vegetable Protein (Peanut), Acidity Regulators (E330, E296), Colour (E160c), Flavour Enhancers (E627, E631), Flavouring.',
    servingSize: '28 g',
    servingsPerPack: '1',
    energyHighlight28g: '139 Kcal',
    proteinHighlight100g: '9.2 g',
    addedSugar: '0 g',
    transFat: '0 g',
    cholesterol: '0 mg',
    allergenNote: 'Contains Milk Solids and Peanut (from hydrolysed vegetable protein).',
    nutritionRows: [
      { label: 'Energy Value (KJ / Kcal)', per100g: '2084 / 498', per28g: '581 / 139' },
      { label: 'Protein (g)', per100g: '9.2', per28g: '1.9' },
      { label: 'Carbohydrate (g)', per100g: '61.6', per28g: '17.2' },
      { label: 'of which sugars (g)', per100g: '14.9', per28g: '4.1', indent: true },
      { label: 'Added Sugar (g)', per100g: '0', per28g: '0', indent: true },
      { label: 'Dietary Fiber (g)', per100g: '2.5', per28g: '0.7' },
      { label: 'Fat (g)', per100g: '23.9', per28g: '6.7' },
      { label: 'of which saturates (g)', per100g: '5.5', per28g: '1.5', indent: true },
      { label: 'Trans Fat (g)', per100g: '0', per28g: '0', indent: true },
      { label: 'Cholesterol (mg)', per100g: '0', per28g: '0' },
      { label: 'Salt (g)', per100g: '0.9', per28g: '0.25' },
    ],
  },
  {
    id: 'cheese-blast',
    name: 'Cheese Blast',
    subtitle: 'Roasted Cheese',
    tagline: 'Rich cheddar punch. Not fried.',
    description:
      'Golden-coated roasted makhana delivering classic cheesy crunch without deep-frying heaviness—high on dietary fiber and packed for movie nights.',
    accentHex: '#F59B1A',
    accentSoftBg: 'rgba(245, 155, 26, 0.12)',
    accentBorder: 'rgba(245, 155, 26, 0.35)',
    spiceLevel: 'No Heat',
    flavourProfile: 'Cheesy · Rich · Crisp',
    packImage: '/assets/catalog/pack_cheese_blast.jpg',
    bowlImage: '/assets/catalog/bowl_cheese_blast.jpg',
    showcaseImage: '/assets/catalog/showcase_cheese_blast.jpg',
    specSheetImage: '/assets/catalog/page_08.jpg',
    ingredients:
      'Roasted Makhana, Rice Bran Oil, Sugar, Salt, Maltodextrin, Hydrolyses Peanut Protein, Dehydrated Blend of Whey (From Milk), Stabilizer Emulsifier (INS 339), Acidity Regulator (INS 330) & (INS 296), Cheese Concentrate Colour (INS 160c), Natural Identical Flavouring Substance, Flavour Enhancer (INS 627) (INS 631).',
    servingSize: '28 g',
    servingsPerPack: '1',
    energyHighlight28g: '134 Kcal',
    proteinHighlight100g: '7.1 g',
    addedSugar: '0 g',
    transFat: '0 g',
    cholesterol: '0 mg',
    allergenNote: 'Contains Milk (Whey) and Peanut (hydrolysed peanut protein). All specified values are average and subject to seasonal variation.',
    nutritionRows: [
      { label: 'Energy Value (Kcal)', per100g: '479', per28g: '134' },
      { label: 'Protein (g)', per100g: '7.1', per28g: '2' },
      { label: 'Total Carbohydrate (g)', per100g: '68', per28g: '19' },
      { label: 'Total Sugar (g)', per100g: '6', per28g: '1.7', indent: true },
      { label: 'Added Sugar (g)', per100g: '0', per28g: '0', indent: true },
      { label: 'Dietary Fiber (g)', per100g: '5', per28g: '1' },
      { label: 'Total Fat (g)', per100g: '29', per28g: '8' },
      { label: 'Saturated Fat (g)', per100g: '8', per28g: '2', indent: true },
      { label: 'Trans Fat (g)', per100g: '0', per28g: '0', indent: true },
      { label: 'Cholesterol (mg)', per100g: '0', per28g: '0' },
      { label: 'Sodium (mg)', per100g: '393', per28g: '110' },
    ],
  },
];

export const DIFFERENCE_POINTS = [
  {
    number: '01',
    title: 'Roasted Makhana',
    makxDetail: 'Popped and roasted lotus seeds with 0 g trans fat, 0 g added sugar, and 0 mg cholesterol.',
    ordinaryDetail: 'Deep-fried potato slices soaked in heavy oil that leave you sluggish.',
    image: '/assets/catalog/diff_roasted.jpg',
    accent: '#F59B1A',
  },
  {
    number: '02',
    title: 'Bold Flavours',
    makxDetail: 'Real spice blends — Fiery Peri Peri, Cream & Onion, and Roasted Cheese built for crunch.',
    ordinaryDetail: 'Flat, one-note seasoning drowned in excess oil and empty grease.',
    image: '/assets/catalog/diff_flavours.jpg',
    accent: '#49B63E',
  },
  {
    number: '03',
    title: 'Hero Mascot & Story',
    makxDetail: 'Backed by the MakX superhero universe and the upcoming “MakX Against The Zombites” arc.',
    ordinaryDetail: 'Anonymous, forgettable foil bags with nothing to stand for.',
    image: '/assets/catalog/diff_mascot.jpg',
    accent: '#E03A2D',
  },
];

export const ANYTIME_MOMENTS = [
  {
    title: 'Gym & Fitness',
    caption: 'Light crunch after workouts',
    image: '/assets/catalog/moment_gym.jpg',
    accent: '#E03A2D',
  },
  {
    title: 'Office & Study',
    caption: 'Mess-free focus fuel',
    image: '/assets/catalog/moment_office.jpg',
    accent: '#49B63E',
  },
  {
    title: 'Movie & Gaming',
    caption: 'Upgrade your binge snack',
    image: '/assets/catalog/moment_gaming.jpg',
    accent: '#F59B1A',
  },
  {
    title: 'Travel & On-The-Go',
    caption: 'Easy to carry anywhere',
    image: '/assets/catalog/moment_travel.jpg',
    accent: '#F6C90E',
  },
  {
    title: 'Parties & Hangouts',
    caption: 'Bold flavours for every crowd',
    image: '/assets/catalog/moment_party.jpg',
    accent: '#F6C90E',
    wide: true,
  },
];

export type StoryArc = 'origin' | 'zombites' | 'behind-the-crunch' | 'community';

export const STORY_ARC_LABELS: Record<StoryArc, string> = {
  origin: 'Origin Story',
  zombites: 'Zombites Arc',
  'behind-the-crunch': 'Behind the Crunch',
  community: 'Community Art',
};

export interface CatalogSeedPanel {
  id: string;
  title: string;
  chapterNumber: number;
  arc: StoryArc;
  caption: string;
  imageUrl: string;
  aspectHint: 'landscape' | 'portrait' | 'square';
}

export const STORY_COMIC_PANELS: CatalogSeedPanel[] = [
  {
    id: 'comic-01',
    title: 'Two Flavours, One Extraordinary Power',
    chapterNumber: 1,
    arc: 'behind-the-crunch',
    caption: 'Hot Shot (Fiery Peri Peri) and Creamy Storm (Cream & Onion) side by side — roasted makhana with key ingredients and nutrition highlights.',
    imageUrl: '/assets/story/page_01.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-02',
    title: 'The Power of Makhana',
    chapterNumber: 2,
    arc: 'behind-the-crunch',
    caption: 'Sourced from the lakes of Bihar — an ancient super snack rich in plant protein, fibre, and antioxidants, reimagined for today.',
    imageUrl: '/assets/story/page_02.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-03',
    title: 'Everything Was Perfect Before...',
    chapterNumber: 3,
    arc: 'origin',
    caption: 'But today nothing feels right. Want to know why? Scroll down to begin the MakX story.',
    imageUrl: '/assets/story/page_03.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-04',
    title: 'Welcome to the MakX Universe',
    chapterNumber: 4,
    arc: 'behind-the-crunch',
    caption: 'A quick guide on how to read the story left to right — just like a comic or manga.',
    imageUrl: '/assets/story/page_04.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-05',
    title: 'A Perfect Day',
    chapterNumber: 5,
    arc: 'origin',
    caption: 'Moksh and his dog look out over the valley. Fresh farms, cricket after school, and happy family dinners — life before the storm.',
    imageUrl: '/assets/story/page_05.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-06',
    title: 'Free Life',
    chapterNumber: 6,
    arc: 'origin',
    caption: 'Big sixes on the cricket field, late-night study sessions, gym workouts, and bright tomorrows with friends.',
    imageUrl: '/assets/story/page_06.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-07',
    title: 'The Rise of Additive Foods',
    chapterNumber: 7,
    arc: 'zombites',
    caption: 'A massive factory towers over the horizon with one slogan: Bigger flavours, bigger profits. Inside, flavour enhancers and addiction blends flow nonstop.',
    imageUrl: '/assets/story/page_07.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-08',
    title: 'Project Perfect Taste',
    chapterNumber: 8,
    arc: 'zombites',
    caption: 'The secret formula revealed: Dangerous Flavor + Addictive Taste + Crunch Virus = Lifetime Zombite Consumers.',
    imageUrl: '/assets/story/page_08.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-09',
    title: 'The Formula Is Ready',
    chapterNumber: 9,
    arc: 'zombites',
    caption: 'A sinister crunch echoes inside the factory as Moksh and his squad sit on the ridge, unaware of what is coming.',
    imageUrl: '/assets/story/page_09.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-10',
    title: 'Level 4: Restricted Area',
    chapterNumber: 10,
    arc: 'zombites',
    caption: 'Deep inside Additive Foods, six containment towers power the craving amplifier. Test results soar to +187%.',
    imageUrl: '/assets/story/page_10.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-11',
    title: "It's Awake",
    chapterNumber: 11,
    arc: 'zombites',
    caption: 'The Crunch Virus breaks past its limits inside the reactor, awakening a monstrous force in the dark.',
    imageUrl: '/assets/story/page_11.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-12',
    title: 'Monosoar & The Additive Soldiers',
    chapterNumber: 12,
    arc: 'zombites',
    caption: 'Transfang, Sugarside, Sodium Reaper, and Colorax stand ready beside Monosoar. "Then... let the real game begin."',
    imageUrl: '/assets/story/page_12.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-13',
    title: 'The Crunch Virus Is Spreading',
    chapterNumber: 13,
    arc: 'zombites',
    caption: 'A Factory packs roll out globally. Billboards light up every major city as millions take their first addictive bite.',
    imageUrl: '/assets/story/page_13.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-14',
    title: 'Moksh Tries the New Snack',
    chapterNumber: 14,
    arc: 'zombites',
    caption: 'Before the match, Moksh and his friends spot the A Factory stall and try the red pack for the first time.',
    imageUrl: '/assets/story/page_14.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-15',
    title: 'Game Time at Sunset',
    chapterNumber: 15,
    arc: 'zombites',
    caption: 'Moksh steps up to bat under the dusk lights while the glowing A Factory packet waits quietly on the bench.',
    imageUrl: '/assets/story/page_15.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-16',
    title: 'The First Spell',
    chapterNumber: 16,
    arc: 'zombites',
    caption: 'Beneath the tree after the game, the hypnotic crunch hits — flashing the A Factory emblem right across Moksh’s eyes.',
    imageUrl: '/assets/story/page_16.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-17',
    title: 'Just One Bite',
    chapterNumber: 17,
    arc: 'zombites',
    caption: '"Just one bite!" turns into an irresistible pull as Moksh powers through another match.',
    imageUrl: '/assets/story/page_17.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-18',
    title: 'One More... One More...',
    chapterNumber: 18,
    arc: 'zombites',
    caption: 'At 1:47 AM, cravings keep Moksh awake. Inside, the green Crunch Virus multiplies and whispers: "Still calling?"',
    imageUrl: '/assets/story/page_18.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-19',
    title: 'My Hand Has Frozen',
    chapterNumber: 19,
    arc: 'zombites',
    caption: 'Strange energy freezes Moksh’s hand. Around the world — offices, gyms, homes, cafés — everyone is craving the same snack.',
    imageUrl: '/assets/story/page_19.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-20',
    title: 'The Mirror Whispers',
    chapterNumber: 20,
    arc: 'zombites',
    caption: 'Trying to study, Moksh fights the urge — until a green-eyed reflection reaches back from the window: "More... MORE..."',
    imageUrl: '/assets/story/page_20.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-21',
    title: 'Trapped in the Craving',
    chapterNumber: 21,
    arc: 'zombites',
    caption: 'Breakfast goes untouched and friends start noticing Moksh reaching for the exact same red packet every morning.',
    imageUrl: '/assets/story/page_21.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-22',
    title: 'Something Inside Is Awakening',
    chapterNumber: 22,
    arc: 'zombites',
    caption: 'During cricket practice, stiffness and glowing veins surge through Moksh’s arm as the green virus ignites inside him.',
    imageUrl: '/assets/story/page_22.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-23',
    title: "Empty Packets Don't Lie",
    chapterNumber: 23,
    arc: 'zombites',
    caption: 'Surrounded by torn wrappers in the dark, Moksh finally realizes: "It’s not just a snack... there’s something else."',
    imageUrl: '/assets/story/page_23.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-24',
    title: 'The First Zombiet',
    chapterNumber: 24,
    arc: 'zombites',
    caption: 'Glowing green eyes spread through the classroom in seconds. Lockdown alarms blare as Moksh and his friends sprint for the exit.',
    imageUrl: '/assets/story/page_24.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-25',
    title: 'The Horde Has Begun',
    chapterNumber: 25,
    arc: 'zombites',
    caption: 'A close friend succumbs to the craving. Under helicopters and burning skies, the entire city loses control.',
    imageUrl: '/assets/story/page_25.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-26',
    title: 'Surrounded',
    chapterNumber: 26,
    arc: 'zombites',
    caption: 'Every familiar face turns into the horde as Moksh stares down the unstoppable wave of Zombites.',
    imageUrl: '/assets/story/page_26.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-27',
    title: 'Run for the Safe Zone',
    chapterNumber: 27,
    arc: 'zombites',
    caption: 'Leaping past the swarm through shattered alleys, Moksh dashes toward the glowing Safe Zone gate.',
    imageUrl: '/assets/story/page_27.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-28',
    title: 'A Global Crisis',
    chapterNumber: 28,
    arc: 'zombites',
    caption: 'New York, London, Tokyo, Mumbai, and Sydney go dark. Broadcasts cut to static while thousands roam the silent streets.',
    imageUrl: '/assets/story/page_28.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-29',
    title: 'No Going Back',
    chapterNumber: 29,
    arc: 'zombites',
    caption: 'Hiding behind a corner as footsteps close in, Moksh pulls on his red hoodie and refuses to give up.',
    imageUrl: '/assets/story/page_29.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-30',
    title: 'Flight to the Sea',
    chapterNumber: 30,
    arc: 'zombites',
    caption: 'Outrunning the horde to the moonlit shore, silence falls — until a golden flash bursts across the ocean.',
    imageUrl: '/assets/story/page_30.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-31',
    title: 'A Golden Awakening',
    chapterNumber: 31,
    arc: 'origin',
    caption: 'Behind him the city burns; ahead, an enormous golden X rises from the sea and calls out to him.',
    imageUrl: '/assets/story/page_31.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-32',
    title: 'The Beam From the Ocean',
    chapterNumber: 32,
    arc: 'origin',
    caption: 'A spiraling column of golden light splits the clouds and moves straight toward Moksh on the rocks.',
    imageUrl: '/assets/story/page_32.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-33',
    title: 'The Sage Appears',
    chapterNumber: 33,
    arc: 'origin',
    caption: 'Ancient lotus symbols shimmer inside the towering wave as a mysterious sage steps forward and speaks Moksh’s name.',
    imageUrl: '/assets/story/page_33.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-34',
    title: 'Awaken This World Again',
    chapterNumber: 34,
    arc: 'origin',
    caption: '"Some things cannot be done by someone else... You can do something no one else has ever done. Awaken this world again."',
    imageUrl: '/assets/story/page_34.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-35',
    title: 'The Truth Behind the Crunch Virus',
    chapterNumber: 35,
    arc: 'origin',
    caption: 'The sage reveals visions of the Additive Lords watching from the shadows: "It was never just about snacks."',
    imageUrl: '/assets/story/page_35.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-36',
    title: 'The Virus Lives Within Him',
    chapterNumber: 36,
    arc: 'origin',
    caption: 'The same green virus that destroyed the world now pulses inside Moksh — doom if uncontrolled, hope if mastered.',
    imageUrl: '/assets/story/page_36.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-37',
    title: 'A Choice of Two Futures',
    chapterNumber: 37,
    arc: 'origin',
    caption: 'Ruined cities or a restored, thriving world — the choice rests in Moksh’s hands.',
    imageUrl: '/assets/story/page_37.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-38',
    title: 'The Seven Chakras',
    chapterNumber: 38,
    arc: 'origin',
    caption: 'The sage unleashes seven glowing chakras into the ocean, parting the waters as an ancient lotus emblem rises.',
    imageUrl: '/assets/story/page_38.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-39',
    title: 'The Hidden Palace Beneath the Ocean',
    chapterNumber: 39,
    arc: 'origin',
    caption: '"What the world has forgotten... that is the true power." Deep below, an ancient citadel awakens.',
    imageUrl: '/assets/story/page_39.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-40',
    title: 'A Gift From the Depths',
    chapterNumber: 40,
    arc: 'origin',
    caption: 'Golden portal energy lifts glowing, pure roasted makhana from the depths — pure, powerful, and alive.',
    imageUrl: '/assets/story/page_40.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-41',
    title: 'Bas Ek Bite...',
    chapterNumber: 41,
    arc: 'origin',
    caption: '"Badlav hamesha bahar se nahi aata. Kabhi-kabhi andar se shuru hota hai." A choice stands between a broken world and a new beginning.',
    imageUrl: '/assets/story/page_41.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-42',
    title: 'Pure Ancient Power',
    chapterNumber: 42,
    arc: 'origin',
    caption: 'Holding the radiant makhana before the shining X fortress, Moksh prepares to take the leap.',
    imageUrl: '/assets/story/page_42.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-43',
    title: 'BOOM! A Storm Awakens',
    chapterNumber: 43,
    arc: 'origin',
    caption: 'One bite unleashes golden lightning and shatters the cliffs around him. "Patience," whispers the sage.',
    imageUrl: '/assets/story/page_43.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-44',
    title: 'Your Power Is Awakening',
    chapterNumber: 44,
    arc: 'origin',
    caption: 'Golden rings spiral through his eyes, his heart, and his entire body as ancient energy surges alive.',
    imageUrl: '/assets/story/page_44.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-45',
    title: 'Rising Above',
    chapterNumber: 45,
    arc: 'origin',
    caption: 'Suspended above the glowing cliffs, Moksh harnesses the full power of MakX for the very first time.',
    imageUrl: '/assets/story/page_45.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-46',
    title: 'Learn to Fly First',
    chapterNumber: 46,
    arc: 'origin',
    caption: 'A dramatic crash-landing brings a grin from the sage: "Learn to fly first... then landing."',
    imageUrl: '/assets/story/page_46.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'comic-47',
    title: 'To Be Continued...',
    chapterNumber: 47,
    arc: 'origin',
    caption: 'Follow the upcoming MakX CRUNCH video series on YouTube (@MakXCRUNCH), Instagram (@MAKXCRUNCH), and Facebook (@MAKXCRUNCH).',
    imageUrl: '/assets/story/page_47.jpg',
    aspectHint: 'portrait',
  },
];

export const CATALOG_SEED_PANELS: CatalogSeedPanel[] = [
  {
    id: 'catalog-origin-01',
    title: 'Goodbye to Ordinary Snacks',
    chapterNumber: 1,
    arc: 'origin',
    caption:
      'Standing above the Junk Food Empire as lightning strikes in the shape of an X, MakX rises with one mission: bring roasted makhana power to every snacker.',
    imageUrl: '/assets/catalog/origin_art.jpg',
    aspectHint: 'landscape',
  },
  {
    id: 'catalog-origin-02',
    title: 'The Origin Poster',
    chapterNumber: 2,
    arc: 'origin',
    caption:
      'Ancient superfood meets modern crunch. Powered by three fearless flavours, MakX sets the stage for the coming clash against The Zombites.',
    imageUrl: '/assets/catalog/page_11.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'catalog-hero-03',
    title: 'Meet the MakX Squad',
    chapterNumber: 3,
    arc: 'behind-the-crunch',
    caption:
      'Hot Shot, Creamy Storm, and Cheese Blast unite under one emblem — No Guilt. All Power.',
    imageUrl: '/assets/catalog/hero_cover.jpg',
    aspectHint: 'portrait',
  },
  {
    id: 'catalog-zombites-04',
    title: 'MakX Against The Zombites — Pack Teaser',
    chapterNumber: 4,
    arc: 'zombites',
    caption:
      'Spotted on the back of every Hot Shot pouch: the first official glimpse of MakX standing against the Junk Food Empire.',
    imageUrl: '/assets/catalog/showcase_hot_shot.jpg',
    aspectHint: 'landscape',
  },
];

