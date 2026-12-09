export interface CountryDestination {
  id: string;
  name: string;
  number: string;
  tagline: string;
  summary: string;
  image: string;
  bestSeason: string;
  unescoCount: string;
  sanctuaries: string[];
}

export interface SanctuaryEscape {
  id: string;
  name: string;
  location: string;
  type: string;
  highlight: string;
  image: string;
}

export interface ContinentData {
  id: string;
  name: string;
  number: string;
  heroTitle: string;
  heroAccent: string;
  tagline: string;
  heroImage: string;
  coordinates: string;
  stats: {
    label: string;
    value: string;
  }[];
  manifesto: {
    quote: string;
    author: string;
    body: string[];
  };
  unlocked: {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    stampText: string;
    keyHighlights: {
      title: string;
      description: string;
    }[];
  };
  countries: CountryDestination[];
  escapes: SanctuaryEscape[];
}

export const CONTINENTS_DATA: Record<string, ContinentData> = {
  /* ─────────────────────────────────────────────────────────────
     01. AFRICA
  ───────────────────────────────────────────────────────────── */
  africa: {
    id: "africa",
    name: "Africa",
    number: "01",
    heroTitle: "The Ancient Savannas & Kingdoms of",
    heroAccent: "Africa.",
    tagline: "Pioneering conservation models, prolific wildlife, and the ancient cradle of human civilization.",
    heroImage:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2000&auto=format&fit=crop",
    coordinates: "01°17'N 36°49'E · EAST AFRICAN RIFT VALLEY",
    stats: [
      { label: "UNESCO Sanctuaries", value: "18 Sites" },
      { label: "Conservation Acreage", value: "3.5M Acres" },
      { label: "Resident Specialists", value: "22 Curators" },
      { label: "Conservancies", value: "Curated Preview" },
    ],
    manifesto: {
      quote:
        "In Africa, wilderness is not empty space. It is a living cathedral where every acacia tree and migration crossing has been witnessed by humanity for a million years.",
      author: "Dr. Richard Leakey · Paleontologist & Conservationist",
      body: [
        "To journey across Africa with ELARA is to step beyond the standard game drive into privately conserved wilderness ecosystems where resident ecologists, indigenous Maasai trackers, and wildlife conservancies hold custodianship.",
        "From the great herds thundering across the Mara River to the subterranean rock-hewn churches of Lalibela and the ancient Swahili coral palaces of Lamu, our expeditions reveal the continent's profound cultural soul.",
      ],
    },
    unlocked: {
      title: "Africa · Regional Preview",
      subtitle: "BEYOND THE CONVENTIONAL SAFARI",
      description:
        "Explore community-managed conservancies and wildlife sanctuaries away from crowded circuits, pairing overland safaris with regional conservation stories.",
      image:
        "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=1200&auto=format&fit=crop",
      stampText: "EAST AFRICA · CONSERVATION EDITION",
      keyHighlights: [
        {
          title: "The Great Migration Crossing",
          description: "Private mobile camps positioned along secret river bends of the Mara-Serengeti ecosystem.",
        },
        {
          title: "Primate Sanctuaries of the Rift",
          description: "Tracking mountain gorilla families in Bwindi's impenetrable rainforest with head rangers.",
        },
        {
          title: "Swahili Archipelago Heritage",
          description: "Sailing antique wooden dhows through the UNESCO archipelago of Lamu and the spice isles.",
        },
      ],
    },
    countries: [
      {
        id: "kenya",
        name: "Kenya",
        number: "01",
        tagline: "The Cradle of Safari & Ancient Maasai Lands",
        summary:
          "From the golden acacia plains of the Masai Mara to the glacier-clad crags of Mount Kenya and the 14th-century Swahili dhow trade of Lamu Old Town.",
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Jul – Oct · Migration Crossing",
        unescoCount: "7 World Heritage Sites",
        sanctuaries: ["Masai Mara Conservancy", "Amboseli National Park", "Lamu Old Town", "Lewa Wildlife Reserve"],
      },
      {
        id: "tanzania",
        name: "Tanzania",
        number: "02",
        tagline: "Endless Plains & Prehistoric Craters",
        summary:
          "The vast primeval amphitheater of Ngorongoro Crater, the towering snows of Kilimanjaro, and the secluded beaches of the spice island of Zanzibar.",
        image: "https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Jan – Mar · Calving Season",
        unescoCount: "7 World Heritage Sites",
        sanctuaries: ["Serengeti National Park", "Ngorongoro Crater", "Zanzibar Stone Town", "Selous Reserve"],
      },
      {
        id: "botswana",
        name: "Botswana",
        number: "03",
        tagline: "The Water Wilderness of the Okavango",
        summary:
          "Glide through water lily channels in traditional wooden mokoro canoes, witnessing the world's largest inland delta teeming with rare wildlife.",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "May – Sep · Peak Flood Season",
        unescoCount: "2 World Heritage Sites",
        sanctuaries: ["Okavango Delta", "Chobe National Park", "Makgadikgadi Salt Pans", "Moremi Game Reserve"],
      },
      {
        id: "namibia",
        name: "Namibia",
        number: "04",
        tagline: "Ancient Sossusvlei Dunes & Shipwreck Coasts",
        summary:
          "The world's oldest desert, towering apricot-colored sand dunes of Deadvlei, and desert-adapted lions roaming the remote Skeleton Coast.",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "May – Oct · Dry Winter Season",
        unescoCount: "2 World Heritage Sites",
        sanctuaries: ["Sossusvlei & Deadvlei", "Skeleton Coast", "Etosha National Park", "Damaraland"],
      },
      {
        id: "uganda",
        name: "Uganda",
        number: "05",
        tagline: "Mountain Gorillas of the Impenetrable Forest",
        summary:
          "Trek into misty volcanic rainforests to spend silent hours with wild mountain gorilla families, crater lakes, and the source of the White Nile.",
        image: "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Jun – Aug & Dec – Feb",
        unescoCount: "3 World Heritage Sites",
        sanctuaries: ["Bwindi Impenetrable Forest", "Queen Elizabeth Park", "Kibale Chimpanzee Reserve", "Rwenzori Mountains"],
      },
      {
        id: "zimbabwe",
        name: "Zimbabwe",
        number: "06",
        tagline: "The Smoke That Thunders & Mana Pools",
        summary:
          "Witness the roar of Victoria Falls, explore ancient granite citadels at Great Zimbabwe, and walk on foot with Africa's finest walking safari guides.",
        image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Apr – Oct · High Water Flow",
        unescoCount: "5 World Heritage Sites",
        sanctuaries: ["Victoria Falls", "Mana Pools National Park", "Great Zimbabwe Ruins", "Hwange Reserve"],
      },
    ],
    escapes: [
      {
        id: "angama-mara",
        name: "Angama Mara",
        location: "Great Rift Valley, Kenya",
        type: "Tented Luxury Lodge",
        highlight: "Suspended 1,000 feet above the Mara triangle with sunrise hot air balloon launch from the lawn.",
        image:
          "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800&auto=format&fit=crop",
      },
      {
        id: "singita-grumeti",
        name: "Singita Sasakwa Lodge",
        location: "Grumeti Reserve, Tanzania",
        type: "Heritage Manor Estate",
        highlight: "Turn-of-the-century character overlooking vast savanna migration territory.",
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
      },
      {
        id: "mombo-camp",
        name: "Wilderness Mombo Camp",
        location: "Chief's Island, Okavango Delta",
        type: "Delta Conservation Sanctuary",
        highlight: "Known as the predator capital of Africa, raised on wooden stilts over seasonal floodplains.",
        image:
          "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=800&auto=format&fit=crop",
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     02. ASIA (6 COMPLETE COUNTRIES MATCHING MEGA MENU)
  ───────────────────────────────────────────────────────────── */
  asia: {
    id: "asia",
    name: "Asia",
    number: "02",
    heroTitle: "Sacred Sanctuaries & Living Dynasties of",
    heroAccent: "Asia.",
    tagline: "Angkor's stone giants, Kyoto's Zen cloisters, and the remote Himalayan kingdom of thunder dragons.",
    heroImage:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1600&auto=format&fit=crop",
    coordinates: "27°10'N 78°02'E · TAJ MAHAL MONUMENTAL SANCTUARY",
    stats: [
      { label: "UNESCO Sanctuaries", value: "32 Sites" },
      { label: "Living Crafts Masters", value: "50+ Guilds" },
      { label: "Cultural Focus", value: "Heritage & Craft" },
      { label: "Volume I", value: "India Live" },
    ],
    manifesto: {
      quote:
        "Asia's cultural heritage does not reside solely in museums. It breathes in the incense of dawn monasteries, the seven-generation memory of potters, and the stone monuments wrapped in jungle roots.",
      author: "ELARA Editorial Desk",
      body: [
        "From the stone faces of Angkor's Bayon and Kyoto's cedar temple precincts to Bhutan's cliffside monasteries and India's royal citadels, Asia preserves architectural traditions spanning millennia.",
        "Each regional entry pairs historical context and seasonal windows so travelers can explore how monastic, maritime, and imperial routes connect across the continent.",
      ],
    },
    unlocked: {
      title: "Asia · Living Heritage",
      subtitle: "MONASTIC & ARCHITECTURAL HERITAGE",
      description:
        "Experience Angkor Wat at first light, explore quiet Kyoto temple gardens, and trace mountain passes into Himalayan valleys.",
      image:
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop",
      stampText: "SIEM REAP CONSERVANCY · SACRED PASS № 109",
      keyHighlights: [
        {
          title: "Angkor Wat Private Dawn Entry",
          description: "Witness sunrise over the world's largest religious monument guided by senior UNESCO archaeologists.",
        },
        {
          title: "Kyoto Living Masters Guild",
          description: "Private tea ceremonies, samurai sword smithing, and silk kimono weaving in centuries-old machiya.",
        },
        {
          title: "The Himalayan Dragon Kingdom",
          description: "Private blessings in cliffside monasteries and valley treks through Bhutan's untouched valleys.",
        },
      ],
    },
    countries: [
      {
        id: "japan",
        name: "Japan",
        number: "01",
        tagline: "Zen Aesthetics, Shinto Shrines & Feudal Castles",
        summary:
          "Kyoto's bamboo groves, Gion geisha districts, centuries-old ryokans in Hakone, and sacred pilgrimage paths of Kumano Kodo.",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Mar – May · Cherry Blossoms & Autumn",
        unescoCount: "25 World Heritage Sites",
        sanctuaries: ["Historic Kyoto", "Mount Fuji", "Nara Temples", "Himeji Castle"],
      },
      {
        id: "india",
        name: "India",
        number: "02",
        tagline: "Mughal Palaces, Sacred Ghats & Princely Forts",
        summary:
          "Dawn views of the Taj Mahal, riverfront mornings in Varanasi, and historic palace stays across the deserts of Rajasthan.",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Oct – Mar · Royal Winter Season",
        unescoCount: "42 World Heritage Sites",
        sanctuaries: ["Taj Mahal & Agra Fort", "Jaipur Amber Palace", "Varanasi Holy Ghats", "Ajanta & Ellora Caves"],
      },
      {
        id: "cambodia",
        name: "Cambodia",
        number: "03",
        tagline: "Empire of the God-Kings & Jungle Temples",
        summary:
          "Angkor Thom, Ta Prohm embraced by giant banyan roots, and the pink sandstone carvings of Banteay Srei.",
        image: "",
        bestSeason: "Nov – Mar · Dry & Cool",
        unescoCount: "4 World Heritage Sites",
        sanctuaries: ["Angkor Wat Complex", "Banteay Srei", "Preah Vihear", "Sambor Prei Kuk"],
      },
      {
        id: "vietnam",
        name: "Vietnam",
        number: "04",
        tagline: "Ancient Lantern Ports, Karst Seas & Imperial Tombs",
        summary:
          "Navigate the emerald waters of Ha Long Bay aboard private wooden junks, cycle through lantern-lit Hoi An, and explore the imperial citadel of Hue.",
        image: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Feb – Apr · Spring Blossom",
        unescoCount: "8 World Heritage Sites",
        sanctuaries: ["Ha Long Bay", "Hoi An Ancient Town", "Imperial Citadel of Hue", "My Son Sanctuary"],
      },
      {
        id: "bhutan",
        name: "Bhutan",
        number: "05",
        tagline: "The Last Shangri-La & Gross National Happiness",
        summary:
          "Tiger's Nest monastery clinging to sheer granite cliffs, majestic dzong fortress-monasteries, and pristine Himalayan valleys.",
        image: "",
        bestSeason: "Sep – Nov · Crystal Mountain Skies",
        unescoCount: "Carbon-Negative Sanctuary",
        sanctuaries: ["Paro Taktsang (Tiger's Nest)", "Punakha Dzong", "Phobjikha Valley", "Bumthang Sacred Valleys"],
      },
      {
        id: "nepal",
        name: "Nepal",
        number: "06",
        tagline: "Rooftop of the World & Sacred Pagoda Kingdoms",
        summary:
          "Kathmandu Valley's medieval Durbar squares, sacred stupas of Boudhanath and Swayambhunath, and sunrise panoramas over the Everest and Annapurna ranges.",
        image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Oct – Dec · Clear Himalayan Skies",
        unescoCount: "4 World Heritage Sites",
        sanctuaries: ["Kathmandu Durbar Square", "Boudhanath Stupa", "Bhaktapur Ancient City", "Chitwan Sanctuary"],
      },
    ],
    escapes: [
      {
        id: "amansara",
        name: "Amansara",
        location: "Siem Reap, Cambodia",
        type: "Royal Guest Residence",
        highlight: "Former guest villa of King Sihanouk, featuring private dawn remork departures directly into Angkor.",
        image:
          "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=800&auto=format&fit=crop",
      },
      {
        id: "aman-kyoto",
        name: "Aman Kyoto",
        location: "Takagamine Secret Forest, Kyoto",
        type: "Forest Ryokan Sanctuary",
        highlight: "Hidden within 80 acres of moss-covered cedar gardens at the base of Kyoto's sacred mountains.",
        image:
          "https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=800&auto=format&fit=crop",
      },
      {
        id: "gangtey-lodge",
        name: "Gangtey Lodge",
        location: "Phobjikha Valley, Bhutan",
        type: "High Mountain Eco Sanctuary",
        highlight: "Overlooking the roosting grounds of the sacred black-necked cranes with wood-fired stone baths.",
        image:
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop",
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     03. EUROPE & MEDITERRANEAN (4 COMPLETE COUNTRIES)
  ───────────────────────────────────────────────────────────── */
  europe: {
    id: "europe",
    name: "Europe & Mediterranean",
    number: "03",
    heroTitle: "Two Thousand Years of Civilisation in",
    heroAccent: "Europe.",
    tagline: "Classical antiquity, Renaissance palaces, and Mediterranean sanctuaries layered in stone.",
    heroImage:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=2000&auto=format&fit=crop",
    coordinates: "41°53'N 12°29'E · THE ROMAN FORUM",
    stats: [
      { label: "UNESCO Sanctuaries", value: "38 Sites" },
      { label: "Private Palazzo Access", value: "100% Curated" },
      { label: "Classical Archaeologists", value: "16 Fellows" },
      { label: "Coastal Routes", value: "Amalfi & Isles" },
    ],
    manifesto: {
      quote:
        "Europe's heritage is an unbroken conversation across thirty centuries. Walking its cobblestones after hours is to hear the echoes of Rome, Byzantium, and the Medici court.",
      author: "ELARA Editorial Desk · Sample Note",
      body: [
        "Trace classical monuments across Italy, island-hop through the Greek Dodecanese, and explore historic Tuscan wine estates.",
        "Our curators navigate Europe beyond the crowded avenues, unlocking private family palazzos, hidden Byzantine cloisters, and archaeological digs closed to the public.",
      ],
    },
    unlocked: {
      title: "Europe · Regional Preview",
      subtitle: "CLASSICAL PALAZZOS & LIVING ARCHIVES",
      description:
        "Stand alone beneath Michelangelo's ceiling without another soul present. Board private mahogany Riva speedboats along Venice's quiet back-canals, and dine inside private Renaissance courtyards.",
      image:
        "https://images.unsplash.com/photo-1503152394-c571994fd383?q=80&w=1200&auto=format&fit=crop",
      stampText: "VATICAN SECRET ARCHIVES · CURATORIAL BADGE № 401",
      keyHighlights: [
        {
          title: "Vatican & Sistine Heritage",
          description: "Walk through the Papal Galleries and Sistine Chapel in absolute evening silence with head curators.",
        },
        {
          title: "Aegean Ancient Maritime Trails",
          description: "Private classic sailing schooner navigating between Delos, Santorini, and forgotten Cycladic ruins.",
        },
        {
          title: "Alhambra Palace Moonlight Access",
          description: "Twilight walk through the Nasrid Palaces of Granada focusing on Islamic geometric architecture.",
        },
      ],
    },
    countries: [
      {
        id: "italy",
        name: "Italy",
        number: "01",
        tagline: "Imperial Rome, Renaissance Florence & Amalfi Coast",
        summary:
          "The Colosseum by moonlight, private Renaissance palazzo archives in Florence, and terraced lemon cliffs above the Tyrrhenian Sea.",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Apr – Jun & Sep – Oct",
        unescoCount: "59 World Heritage Sites",
        sanctuaries: ["Roman Forum & Colosseum", "Historic Florence", "Pompeii & Herculaneum", "Amalfi Coastline"],
      },
      {
        id: "greece",
        name: "Greece",
        number: "02",
        tagline: "Cradle of Democracy & Sacred Aegean Isles",
        summary:
          "The Acropolis at golden hour, the Oracle at Delphi clinging to Mount Parnassus, and secluded classical ruins along the Cyclades archipelago.",
        image: "https://images.unsplash.com/photo-1555993539-1732b0258235?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "May – Jun & Sep – Oct",
        unescoCount: "19 World Heritage Sites",
        sanctuaries: ["Acropolis of Athens", "Sanctuary of Delphi", "Meteora Monasteries", "Delos Sacred Isle"],
      },
      {
        id: "spain",
        name: "Spain",
        number: "03",
        tagline: "Moorish Palaces, Gothic Cathedrals & Flamenco Heritage",
        summary:
          "The intricate stucco lace of the Alhambra in Granada, Seville's Alcázar, and the avant-garde architecture of Gaudí's Barcelona.",
        image: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Apr – Jun & Sep – Nov",
        unescoCount: "50 World Heritage Sites",
        sanctuaries: ["Alhambra & Generalife", "Historic Toledo", "Sagrada Família", "Mezquita of Córdoba"],
      },
      {
        id: "france",
        name: "France",
        number: "04",
        tagline: "Royal Châteaux, Medieval Bastides & Impressionist Light",
        summary:
          "Private evening access to the Hall of Mirrors at Versailles, Renaissance moated châteaux along the Loire, and Roman aqueducts in Provence.",
        image: "https://images.unsplash.com/photo-1549144511-f099e773c147?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "May – Oct · Wine & Harvest Season",
        unescoCount: "52 World Heritage Sites",
        sanctuaries: ["Palace of Versailles", "Mont-Saint-Michel", "Loire Valley Châteaux", "Pont du Gard"],
      },
    ],
    escapes: [
      {
        id: "aman-venice",
        name: "Aman Venice",
        location: "Grand Canal, Venice",
        type: "16th-Century Palazzo",
        highlight: "Tiepolo frescoes, gilded ceilings, and private water pontoon arrivals on the Grand Canal.",
        image:
          "https://images.unsplash.com/photo-1503152394-c571994fd383?q=80&w=800&auto=format&fit=crop",
      },
      {
        id: "finca-cortesin",
        name: "Finca Cortesin",
        location: "Andalusia, Spain",
        type: "Traditional Cortijo Manor",
        highlight: "Authentic Andalusian palatial courtyard architecture with fragrant orange blossoms.",
        image:
          "https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=800&auto=format&fit=crop",
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     04. THE AMERICAS (4 COMPLETE COUNTRIES)
  ───────────────────────────────────────────────────────────── */
  americas: {
    id: "americas",
    name: "The Americas",
    number: "04",
    heroTitle: "Ancient Empires & Cloud Sanctuaries of",
    heroAccent: "The Americas.",
    tagline: "Incan citadel ridges, Maya jungle pyramids, and the living textile traditions of the high Andes.",
    heroImage:
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=2000&auto=format&fit=crop",
    coordinates: "13°09'S 72°32'W · MACHU PICCHU CLOUD RIDGE",
    stats: [
      { label: "UNESCO Sanctuaries", value: "26 Sites" },
      { label: "Indigenous Master Weavers", value: "18 Guilds" },
      { label: "Cultural Focus", value: "Andean & Maya" },
      { label: "Private Expedition Trains", value: "Hiram Bingham" },
    ],
    manifesto: {
      quote:
        "The stonework of the Incas fits together without mortar, so precise that not even a knife blade can pass. In the Andes, stone is an expression of cosmic order and sacred reverence.",
      author: "Prof. Manuel Chacon · Andean Archaeologist",
      body: [
        "Journey across South and Central America through the eyes of field anthropologists. Ascend Machu Picchu at dawn via the vintage Belmond Hiram Bingham train before day-trippers arrive.",
        "Venture into the Petén jungle canopy to uncover Maya pyramids still half-swallowed by emerald rainforest, guided by LIDAR scan mapping specialists.",
      ],
    },
    unlocked: {
      title: "The Americas · Regional Preview",
      subtitle: "SACRED VALLEYS & CANOPY EXPEDITIONS",
      description:
        "Explore high-Andean textile traditions, early-morning walks at Machu Picchu, and sweeping perspectives over the Nazca plains and Patagonian ice fields.",
      image:
        "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?q=80&w=1200&auto=format&fit=crop",
      stampText: "CUSCO HERITAGE BUREAU · ANDEAN PASS № 620",
      keyHighlights: [
        {
          title: "Machu Picchu Dawn Solitude",
          description: "Early-morning route through Incan stone architecture and Sacred Valley terraces.",
        },
        {
          title: "Sacred Valley Ancient Weavers",
          description: "Spend time in remote high-altitude hamlets learning natural dyeing and alpaca weaving techniques.",
        },
        {
          title: "Tikal Maya Forest Canopy",
          description: "Sunset atop Temple IV listening to howler monkeys echo across thirty miles of primeval jungle.",
        },
      ],
    },
    countries: [
      {
        id: "peru",
        name: "Peru",
        number: "01",
        tagline: "Sacred Valley, Incan Stonework & Amazonian Headwaters",
        summary:
          "Machu Picchu rising through mist, Cusco's Incan foundations beneath Spanish colonial stone, and Lake Titicaca's reed islands.",
        image: "https://images.unsplash.com/photo-1586105251261-72a756497a11?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "May – Sep · Crisp Andean Dry Skies",
        unescoCount: "13 World Heritage Sites",
        sanctuaries: ["Machu Picchu Sanctuary", "Historic Cusco", "Sacred Valley of the Incas", "Nazca Lines"],
      },
      {
        id: "mexico",
        name: "Mexico",
        number: "02",
        tagline: "Maya Pyramids, Zapotec Ruins & Colonial Ateliers",
        summary:
          "Dawn at the monumental pyramid of Chichen Itza, the stone mosaics of Mitla, and the culinary and textile traditions of Oaxaca.",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Nov – Apr · Pleasant Winter Dry Season",
        unescoCount: "35 World Heritage Sites",
        sanctuaries: ["Teotihuacan Pyramids", "Chichen Itza", "Monte Albán", "Historic Oaxaca"],
      },
      {
        id: "chile",
        name: "Chile & Patagonia",
        number: "03",
        tagline: "Granite Horns, Glacial Fjords & Atacama Stargazing",
        summary:
          "The towering granite spires of Torres del Paine, ancient petroglyphs in the Atacama Desert, and the mysterious moai of Easter Island.",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Nov – Mar · Southern Summer",
        unescoCount: "7 World Heritage Sites",
        sanctuaries: ["Torres del Paine", "Rapa Nui (Easter Island)", "San Pedro de Atacama", "Chiloé Wooden Churches"],
      },
      {
        id: "guatemala",
        name: "Guatemala",
        number: "04",
        tagline: "The Jewel of the Maya World & Volcanic Lakes",
        summary:
          "The towering limestone pyramids of Tikal emerging through virgin rainforest canopy, Antigua's cobblestone arches, and Lake Atitlán.",
        image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Nov – Apr · Clear Mountain Days",
        unescoCount: "4 World Heritage Sites",
        sanctuaries: ["Tikal National Park", "Antigua Guatemala", "Lake Atitlán", "Yaxha Maya Ruins"],
      },
    ],
    escapes: [
      {
        id: "belmond-monasterio",
        name: "Belmond Hotel Monasterio",
        location: "Cusco, Peru",
        type: "1592 Jesuit Monastery",
        highlight: "Oxygen-enriched heritage suites featuring museum-grade baroque art collections and tranquil courtyards.",
        image:
          "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=800&auto=format&fit=crop",
      },
      {
        id: "explora-patagonia",
        name: "Explora Patagonia",
        location: "Torres del Paine, Chile",
        type: "Wilderness Lodge",
        highlight: "Positioned directly at the shores of Lake Pehoe facing the granite horns of Paine.",
        image:
          "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     05. MIDDLE EAST & NORTH AFRICA (4 COMPLETE COUNTRIES)
  ───────────────────────────────────────────────────────────── */
  middleeast: {
    id: "middleeast",
    name: "Middle East & North Africa",
    number: "05",
    heroTitle: "Ancient Trade Routes & Caravans of the",
    heroAccent: "Middle East.",
    tagline: "Carved rose-red rock cities, trans-Saharan kasbahs, and millennium-old spice souks.",
    heroImage:
      "https://images.unsplash.com/photo-1548786811-dd6e453ccca7?q=80&w=2000&auto=format&fit=crop",
    coordinates: "30°19'N 35°26'E · PETRA ROSE-RED CANYON",
    stats: [
      { label: "UNESCO Sanctuaries", value: "24 Sites" },
      { label: "Desert Expeditions", value: "100% Private" },
      { label: "Bedouin Guides", value: "16 Elders" },
      { label: "Nile Routes", value: "Dahabiya Sailing" },
    ],
    manifesto: {
      quote:
        "The desert does not erase history — it mummifies it in amber light. Here, prophets, traders, and pharaohs built monumentality out of living stone.",
      author: "Dr. Tariq Benali · Caravan Route Archaeologist",
      body: [
        "From the Siq gorge unveiling the Treasury of Petra to sleeping under the velvet constellations of Wadi Rum, ELARA journeys through the Middle East are crafted with unmatched historical depth.",
        "Explore the Egyptian Museum, sail traditional Dahabiya routes between Luxor and Aswan, and cross the desert dunes of Oman.",
      ],
    },
    unlocked: {
      title: "Middle East & North Africa · Preview",
      subtitle: "CLOSED EXCAVATION SITES & DESERT CAMPS",
      description:
        "Step through the Treasury gates after midnight under a canopy of five thousand candles. Sail the quiet bends of the Nile on a private handcrafted wooden yacht with resident Egyptologists.",
      image:
        "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?q=80&w=1200&auto=format&fit=crop",
      stampText: "JORDAN HERITAGE AUTHORITY · SPECIAL ENTRY № 771",
      keyHighlights: [
        {
          title: "Petra by Private Starlight",
          description: "Candlelit walk toward the Nabataean Treasury along Petra's Siq.",
        },
        {
          title: "Nile Dahabiya Sailing",
          description: "Sail between Luxor and Aswan with private docks at Kom Ombo and Edfu temples.",
        },
        {
          title: "Oman Empty Quarter Crossing",
          description: "Private mobile luxury camps in the Wahiba Sands guided by Al Wahiba Bedouin trackers.",
        },
      ],
    },
    countries: [
      {
        id: "jordan",
        name: "Jordan",
        number: "01",
        tagline: "The Rose-Red City & Martian Red Deserts",
        summary:
          "The sandstone canyons of Petra, the silent red dunes of Wadi Rum, and the buoyant mineral waters of the Dead Sea.",
        image:
          "https://images.unsplash.com/photo-1548018560-c7196548b84d?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Mar – May & Sep – Nov",
        unescoCount: "6 World Heritage Sites",
        sanctuaries: ["Petra Archaeological City", "Wadi Rum Protected Area", "Jerash Roman Ruins", "Mount Nebo"],
      },
      {
        id: "morocco",
        name: "Morocco",
        number: "02",
        tagline: "Imperial Medinas, Atlas Peaks & Desert Kasbahs",
        summary:
          "Fes's labyrinthine 9th-century medina, Marrakech's secret riad courtyards, and ancient fortified clay villages of Ouarzazate.",
        image:
          "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Oct – Apr · Pleasant Desert Autumn",
        unescoCount: "9 World Heritage Sites",
        sanctuaries: ["Medina of Fes", "Ait Benhaddou Kasbah", "Marrakech Medina", "Volubilis Roman Ruins"],
      },
      {
        id: "egypt",
        name: "Egypt",
        number: "03",
        tagline: "Five Millennia of Monumental Civilisation",
        summary:
          "Private dawn access to the Giza necropolis, private Dahabiya sailing along the tranquil Upper Nile, and the illuminated columns of Karnak Temple.",
        image:
          "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Oct – Apr · Mild Desert Climate",
        unescoCount: "7 World Heritage Sites",
        sanctuaries: ["Valley of the Kings", "Karnak & Luxor Temples", "Abu Simbel", "Historic Cairo"],
      },
      {
        id: "oman",
        name: "Oman",
        number: "04",
        tagline: "Frankincense Trails, Oases & Desert Starscapes",
        summary:
          "Nizwa's 17th-century circular fort, turquoise wadi pools carved through canyon walls, and the dramatic fjords of the Musandam Peninsula.",
        image:
          "https://images.unsplash.com/photo-1578895101408-1a36b834405b?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Oct – Apr · Warm Sun & Cool Nights",
        unescoCount: "5 World Heritage Sites",
        sanctuaries: ["Land of Frankincense", "Bahla Fort", "Aflaj Irrigation Systems", "Wahiba Sands"],
      },
    ],
    escapes: [
      {
        id: "bespoke-dahabiya",
        name: "The Steam Ship Sudan",
        location: "The Nile River, Egypt",
        type: "Historic Belle Époque Steamship",
        highlight: "The legendary ship of Agatha Christie, sailing peacefully between Luxor and Aswan.",
        image:
          "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?q=80&w=800&auto=format&fit=crop",
      },
      {
        id: "al-bustan",
        name: "Al Maha Desert Resort",
        location: "Dubai Desert Conservation Reserve",
        type: "Bedouin Tented Sanctuary",
        highlight: "Private temperature-controlled pools with free-roaming Arabian oryx and gazelles.",
        image:
          "https://images.unsplash.com/photo-1578895101408-1a36b834405b?q=80&w=800&auto=format&fit=crop",
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     06. INDIAN OCEAN (4 COMPLETE COUNTRIES)
  ───────────────────────────────────────────────────────────── */
  indianocean: {
    id: "indianocean",
    name: "Indian Ocean",
    number: "06",
    heroTitle: "Ancient Spice Routes & Island Kingdoms of",
    heroAccent: "The Indian Ocean.",
    tagline: "Sigiriya's sky fortress, sacred Buddhist stupas, and emerald tea-carpeted highlands above sapphire seas.",
    heroImage:
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=2000&auto=format&fit=crop",
    coordinates: "07°57'N 80°45'E · SIGIRIYA SKY FORTRESS",
    stats: [
      { label: "UNESCO Sanctuaries", value: "11 Sites" },
      { label: "Centuries of Spice Trade", value: "2,500 Years" },
      { label: "Island Routes", value: "Indian Ocean" },
      { label: "Biodiversity Endemism", value: "Top 10 Global" },
    ],
    manifesto: {
      quote:
        "The Indian Ocean has linked civilizations from Arabia to China since antiquity. Sri Lanka is its jewel — an island where sacred tooth relics, lion rock fortresses, and fragrant cinnamon groves meet endless sapphire surf.",
      author: "ELARA Editorial Desk · Sample Note",
      body: [
        "ELARA journeys through the Indian Ocean delve far beneath the luxury beach holiday. We traverse the Cultural Triangle of Sri Lanka with resident archaeologists, climbing Sigiriya at sunrise before the heat sets in.",
        "We trace the ancient cinnamon and spice routes of Galle Fort, stay on working colonial tea estates in the misty highlands, and navigate private marine conservation reserves.",
      ],
    },
    unlocked: {
      title: "Indian Ocean · Regional Preview",
      subtitle: "THE CULTURAL TRIANGLE & SACRED HIGHLANDS",
      description:
        "Experience private blessings in the Temple of the Sacred Tooth Relic in Kandy, track elusive leopards in Yala National Park's private buffer zones, and retreat to restored tea planter bungalows perched in the clouds.",
      image:
        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop",
      stampText: "CEYLON HERITAGE REGISTRY · EXPEDITION SEAL № 512",
      keyHighlights: [
        {
          title: "Sigiriya Lion Rock at Dawn",
          description: "Climb King Kashyapa's 5th-century sky fortress with senior epigraphists studying mirror-wall poetry.",
        },
        {
          title: "Highland Ceylon Tea Sanctuaries",
          description: "Stay in restored 19th-century planter bungalows and walk private tea trails with resident botanists.",
        },
        {
          title: "Galle Fort Colonial Architecture",
          description: "Walk the UNESCO-listed 17th-century ramparts of the Portuguese and Dutch ocean bastion.",
        },
      ],
    },
    countries: [
      {
        id: "srilanka",
        name: "Sri Lanka",
        number: "01",
        tagline: "The Pearl of the Indian Ocean & Cultural Triangle",
        summary:
          "Sigiriya rock fortress rising 600 feet from jungle plains, Anuradhapura's ancient stupas, and scenic railway journeys through misty tea hills.",
        image: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Dec – Apr · West & South / May – Sep · East Coast",
        unescoCount: "8 World Heritage Sites",
        sanctuaries: ["Sigiriya Sky Fortress", "Ancient City of Polonnaruwa", "Sacred City of Kandy", "Galle Old Town & Fort"],
      },
      {
        id: "zanzibar",
        name: "Zanzibar",
        number: "02",
        tagline: "Stone Town Alleyways & Fragrant Spice Plantations",
        summary:
          "Carved wooden Swahili doors, the House of Wonders, spice farms cultivating cloves and nutmeg, and pristine coral barrier reefs.",
        image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Jun – Oct & Dec – Feb",
        unescoCount: "UNESCO Stone Town",
        sanctuaries: ["Stone Town UNESCO", "Jozani Chwaka Bay", "Mnemba Atoll", "Prison Island"],
      },
      {
        id: "maldives",
        name: "Maldives",
        number: "03",
        tagline: "Coral Atolls & Ancient Coral Stone Mosques",
        summary:
          "Beyond overwater luxury villas, explore Malé's 17th-century coral stone Friday Mosque and marine biosphere conservation reserves.",
        image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "Nov – Apr · Calming Dry Monsoons",
        unescoCount: "Baa Atoll UNESCO Biosphere",
        sanctuaries: ["Baa Atoll Biosphere", "Malé Coral Stone Mosque", "Hanifaru Bay Manta Sanctuary"],
      },
      {
        id: "mauritius",
        name: "Mauritius",
        number: "04",
        tagline: "Le Morne Brabant & Colonial Botanical Sanctuaries",
        summary:
          "The UNESCO-inscribed cultural landscape of Le Morne Brabant, Pamplemousses botanical gardens with giant water lilies, and private catamaran sailing.",
        image: "https://images.unsplash.com/photo-1548018560-c7196548b84d?q=80&w=1000&auto=format&fit=crop",
        bestSeason: "May – Dec · Cool & Dry Winter",
        unescoCount: "2 World Heritage Sites",
        sanctuaries: ["Le Morne Cultural Landscape", "Aapravasi Ghat", "Black River Gorges", "Chamarel Seven Earths"],
      },
    ],
    escapes: [
      {
        id: "ceylon-tea-trails",
        name: "Ceylon Tea Trails",
        location: "Hatton, Sri Lanka",
        type: "Relais & Châteaux Planter Bungalow",
        highlight: "Five historic restored colonial bungalows nestled around Castlereagh Lake at 4,000 feet altitude.",
        image:
          "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=800&auto=format&fit=crop",
      },
      {
        id: "amangalla",
        name: "Amangalla",
        location: "Galle Fort, Sri Lanka",
        type: "Historic Fort Sanctuary",
        highlight: "Housed in the 17th-century New Oriental Hotel inside the UNESCO fortress ramparts.",
        image:
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop",
      },
    ],
  },
};
