import type { DestinationData } from "./destinationTypes";

export const INDIA_DESTINATIONS: Record<string, DestinationData> = {
  "maratha-citadels": {
    id: "maratha-citadels",
    name: "The Maratha Citadels & Sahyadri Foothills",
    countryId: "india",
    countryName: "India",
    continentId: "asia",
    continentName: "Asia",
    tagline: "MAHARASHTRA · 17TH CENTURY SOVEREIGN EMPIRE",
    title: "Mountain Fortresses of Shivaji Maharaj & Monolithic Deccan Antiquity",
    subtitle: "From misty cliffside battlements perched 2,700 feet high to ancient basalt rock temples carved out of solid mountain cliffs.",
    coordinates: "18°14'N 73°26'E · SAHYADRI RANGES",
    altitude: "820 m – 1,350 m above sea level",
    primaryEra: "1674 CE · Chhatrapati Shivaji Coronation & Peshwa Dynasty",
    bestMonths: "October through March (Post-monsoon emerald cliffs & clear skies)",
    heroImage: "/images/destinations/maratha_ellora_kailasa.jpg",
    heroGallery: [
      {
        url: "/images/destinations/maratha_landmark_raigad.jpg",
        caption: "Nagarkhana grand ceremonial gateway & upper royal citadel of Raigad Fort"
      },
      {
        url: "/images/destinations/maratha_landmark_sinhagad.jpg",
        caption: "Rugged precipice and stone bastions of Sinhagad Fort in the Sahyadris"
      },
      {
        url: "/images/destinations/maratha_landmark_shaniwar.jpg",
        caption: "Shaniwar Wada illuminated ramparts & fortified gates, historic Peshwa seat in Pune"
      },
      {
        url: "/images/destinations/maratha_ellora_kailasa.jpg",
        caption: "Monolithic rock-cut Kailasa Temple, Cave 16 at Ellora Caves"
      }
    ],
    leadQuote: "In the rugged Sahyadri highlands, every cliff was transformed into an impenetrable stone crown. Here, mountain warfare became an art of sovereignty.",
    quoteAuthor: "Babasaheb Purandare, Royal Maratha Historian",
    overviewParagraphs: [
      "The Deccan plateau and the jagged Sahyadri mountain ranges form one of the most formidable geopolitical landscapes on the Indian subcontinent. It was here in the 17th century that Chhatrapati Shivaji Maharaj established 'Hindavi Swarajya' (self-rule), constructing over 300 mountain and sea citadels designed to harness natural vertical cliffs as natural defenses.",
      "Beyond the heroic military architecture of Raigad and Sinhagad lies the ancient soul of Maharashtra: the UNESCO-listed monolithic rock-cut caves of Ellora and Ajanta, where 1,500 years ago ancient sculptors carved entire multi-story temple sanctums directly out of solid volcanic basalt.",
      "ELARA frames these dramatic mountain summits and sacred canyons around unhurried exploration, historical context, and heritage estate stays."
    ],
    extendedHistory: [
      "In 1674 CE, Raigad was chosen as the sovereign capital of the Maratha Empire. Perched at 2,700 feet above the surrounding valley, the citadel was engineered so that only a single pathway led to the summit, protected by the massive Nagarkhana stone gateway and acoustic throne hall (Raj Sabha).",
      "During the 18th century under the Peshwas, the empire's administrative center transitioned to Pune with the construction of the seven-story Shaniwar Wada palace complex, renowned for its teak woodwork, intricate water fountains, and Maratha administrative archives.",
      "Meanwhile, the Ellora and Ajanta complexes represent the pinnacle of ancient Indian rock excavation. Over 200,000 tonnes of volcanic basalt rock were removed over centuries, carving multi-tiered gopurams, life-sized stone elephants, and intricate relief panels without any assembled masonry."
    ],
    privileges: [
      {
        id: "raigad-dawn",
        title: "Private Sunrise Ascent to Raigad Citadel",
        subtitle: "Early-Morning Fortress Ascent",
        description: "Ascend the mountain fortress at first light to walk the historic royal coronation durbar and mountain ridge above the clouds.",
        icon: "⚔️"
      },
      {
        id: "ellora-kailasa-walk",
        title: "Dusk & Architectural Walk at Kailasa Temple",
        subtitle: "Monolithic Basalt Heritage",
        description: "Experience the monolithic basalt marvel of Ellora at quieter hours of the day, focusing on its top-down rock-cut engineering and relief sculpture.",
        icon: "🏛️"
      },
      {
        id: "peshwa-salon",
        title: "Private Tea in a Heritage Wada with Descendants",
        subtitle: "Living Nobility Archive",
        description: "Gain private salon access to a restored 18th-century Peshwa family estate in old Pune, examining private royal armory collections and handwritten Modi script manuscripts.",
        icon: "📜"
      }
    ],
    landmarks: [
      {
        id: "raigad-fort",
        name: "Raigad Fort Mountain Citadel",
        era: "1674 CE · Maratha Empire Capital",
        location: "Mahad, Raigad District",
        image: "/images/destinations/maratha_landmark_raigad.jpg",
        description: "The crown jewel of Maratha fortification, featuring the massive Nagarkhana gateway, royal queen chambers, and acoustic throne hall.",
        historicalSignificance: "Where Chhatrapati Shivaji Maharaj was crowned Chhatrapati in a grand Vedic coronation ceremony.",
        elaraPrivilege: "Early-morning ascent with historical briefing on Maratha hill-fort architecture.",
        coordinates: [18.2346, 73.4414]
      },
      {
        id: "ajanta-caves",
        name: "Ajanta & Ellora Basalt Monoliths",
        era: "2nd Century BCE – 8th Century CE",
        location: "Aurangabad District",
        image: "/images/destinations/maratha_landmark_ajanta.jpg",
        description: "A monumental cliff complex of 34 rock-cut temples carved out of solid volcanic basalt, engineered top-to-bottom.",
        historicalSignificance: "Masterpiece of Buddhist, Hindu, and Jain rock architecture and ancient mural painting.",
        elaraPrivilege: "Curator-guided exploration of upper galleried relief panels and inner sanctum halls.",
        coordinates: [20.0258, 75.1790]
      },
      {
        id: "shaniwar-wada",
        name: "Shaniwar Wada Palace Fortress",
        era: "1732 CE · Peshwa Dynasty",
        location: "Pune Historic Heart",
        image: "/images/destinations/maratha_landmark_shaniwar.jpg",
        description: "The fortified seven-story seat of the Peshwa prime ministers, famed for its massive teak spiked gates and thousand-jet lotus fountain.",
        historicalSignificance: "The nerve center of Maratha military administration across 18th-century India.",
        elaraPrivilege: "Private heritage walk through surviving stone foundations and archival royal courtyards.",
        coordinates: [18.5196, 73.8553]
      },
      {
        id: "sinhagad-fort",
        name: "Sinhagad Mountain Pass Fortress",
        era: "1670 CE · Battle of Sinhagad",
        location: "Haveli, Pune Outskirts",
        image: "/images/destinations/maratha_landmark_sinhagad.jpg",
        description: "A rugged clifftop bastion commanding the Sahyadri passes, immortalized by Tanaji Malusare's heroic night ascent.",
        historicalSignificance: "Guarded the strategic trading routes between the Konkan coast and the Deccan plateau.",
        elaraPrivilege: "Private 4x4 mountain ascent and traditional Pitla Bhakri breakfast at a scenic private ledge.",
        coordinates: [18.3663, 73.7558]
      }
    ],
    stays: [
      {
        id: "taj-mahal-palace-mumbai",
        name: "The Taj Mahal Palace & Tower",
        estateType: "Grand Heritage Landmark",
        location: "Colaba Waterfront, Mumbai",
        image: "/images/destinations/maratha_stay_taj_palace.jpg",
        heritageRating: "9.9 · LIVING ARCHIVAL LEGACY",
        description: "Opened in 1903, this legendary palace blends Moorish, Oriental, and Florentine architectural grandeur directly facing the Gateway of India.",
        signatureSuite: "The Rajput Suite (Private oceanfront balcony & 24hr palace butler service)",
        pricePerNight: "From $850 / night"
      },
      {
        id: "fort-jadhavgadh",
        name: "Fort JadhavGADH Heritage Citadel",
        estateType: "300-Year Maratha Fort Residence",
        location: "Saswad Hills, Pune / Sahyadris",
        image: "/images/destinations/maratha_stay_jadhavgadh.jpg",
        heritageRating: "9.8 · MARATHA BASTION",
        description: "Maharashtra's only converted 300-year-old stone fort palace hotel, complete with massive stone ramparts, royal armory museum, and bastion viewpoints.",
        signatureSuite: "Chhatrapati Royal Suite",
        pricePerNight: "From $650 / night"
      }
    ],
    seasonalGuide: [
      {
        season: "The Golden Winter",
        months: "November – February",
        temperature: "16°C – 28°C (Cool mountain breezes)",
        description: "The premier season for mountain trekking, citadel exploration, and cave visits under crisp blue skies.",
        idealFor: "Fortress ascents, heritage walking tours, scenic overland drives."
      },
      {
        season: "The Emerald Monsoon",
        months: "July – September",
        temperature: "22°C – 27°C (Lush waterfalls & mist)",
        description: "The Sahyadri mountains transform into dramatic verdant waterfalls and swirling mountain fog.",
        idealFor: "Atmospheric photography, scenic mountain drives, private tea retreats."
      },
      {
        season: "The Pre-Monsoon Summer",
        months: "March – May",
        temperature: "26°C – 38°C (Warm & dry)",
        description: "Clear conditions and uncrowded monuments. Best experienced with early morning and late afternoon excursions.",
        idealFor: "Cave temple exploration and peaceful boutique heritage stays."
      }
    ],
    culturalFestivals: [
      {
        name: "Shivrajyabhishek Coronation Anniversary",
        month: "June",
        description: "A ceremonial gathering of historical custodians, Vedic chanting, and traditional Maratha drum troupes at the summit of Raigad Fort."
      },
      {
        name: "Ellora-Ajanta Classical Dance Festival",
        month: "January",
        description: "World-renowned classical dancers perform against the illuminated backdrop of ancient basalt rock-cut cave temples."
      },
      {
        name: "Pune Ganeshotsav Heritage Processions",
        month: "September",
        description: "The historic cultural heartbeat of Maharashtra, featuring century-old shrines and traditional Dhol-Tasha ensembles."
      }
    ],
    mapCenter: [19.2, 74.5],
    mapZoom: 7,
    mapMarkers: [
      {
        id: "m-raigad",
        name: "Raigad Fort Citadel",
        category: "monument",
        lat: 18.2346,
        lng: 73.4414,
        snippet: "Sovereign coronation capital of Shivaji Maharaj"
      },
      {
        id: "m-ellora",
        name: "Kailasa Temple & Ellora Caves",
        category: "monument",
        lat: 20.0258,
        lng: 75.1790,
        snippet: "World's largest monolithic rock-cut wonder"
      },
      {
        id: "m-pune",
        name: "Shaniwar Wada, Pune",
        category: "monument",
        lat: 18.5196,
        lng: 73.8553,
        snippet: "18th-century administrative seat of the Peshwas"
      },
      {
        id: "m-mumbai",
        name: "The Taj Mahal Palace, Mumbai",
        category: "sanctuary",
        lat: 18.9217,
        lng: 72.8333,
        snippet: "Iconic 1903 heritage harbor landmark"
      },
      {
        id: "m-sinhagad",
        name: "Sinhagad Mountain Pass",
        category: "viewpoint",
        lat: 18.3663,
        lng: 73.7558,
        snippet: "Panoramic mountain pass bastion"
      }
    ],
    connectedItineraryIds: ["maratha-empire-heritage"],
    practicalTips: [
      {
        title: "Mountain Footwear & Ascents",
        content: "While Raigad features a modern private cable car, comfortable grip walking shoes are recommended for traversing the historic stone durbar pathways."
      },
      {
        title: "Photography & Site Guidelines",
        content: "Tripods and commercial equipment require prior Archaeological Survey of India (ASI) permission at Ellora and Ajanta; check current site rules when planning your visit."
      },
      {
        title: "Private Chauffeur & Helicopter Transfers",
        content: "Helicopter transfers from Mumbai / Pune to Raigad helipad reduce travel time from 4 hours to just 28 minutes of scenic flight."
      }
    ]
  },

  "rajasthan-grandeur": {
    id: "rajasthan-grandeur",
    name: "Royal Rajasthan & The Thar Desert",
    countryId: "india",
    countryName: "India",
    continentId: "asia",
    continentName: "Asia",
    tagline: "RAJPUTANA · LAND OF MAHARAJAS & LIVING PALACES",
    title: "The Princely Citadel Kingdoms & Sun-Drenched Desert Bastions",
    subtitle: "Inquire into living royal courts, stay in 18th-century marble water palaces, and witness dawn solitary moments at the Amber Fort.",
    coordinates: "26°55'N 75°49'E · RAJPUTANA CORRIDOR",
    altitude: "220 m – 590 m above sea level",
    primaryEra: "12th – 18th Century CE · Rajput Dynasties of Mewar, Marwar & Kachwaha",
    bestMonths: "October through April (Pleasant sunny days & cool desert evenings)",
    heroImage: "/images/destinations/rajasthan_landmark_mehrangarh.jpg",
    heroGallery: [
      {
        url: "/images/destinations/rajasthan_hero.jpg",
        caption: "Hawa Mahal Palace of Winds with 953 filigreed jharokhas, Jaipur"
      },
      {
        url: "/images/destinations/rajasthan_landmark_mehrangarh.jpg",
        caption: "Mehrangarh Fort towering 400 feet above the Blue City of Jodhpur"
      },
      {
        url: "/images/destinations/rajasthan_landmark_udaipur.jpg",
        caption: "Lake Pichola and the City Palace of Mewar reflecting in Udaipur"
      },
      {
        url: "/images/destinations/rajasthan_thar_dunes.jpg",
        caption: "Golden ripple sand dunes of the Thar Desert near Jaisalmer"
      }
    ],
    leadQuote: "Rajasthan is not a museum of departed kings; it is a living celebration of royal etiquette, architectural symmetry, and desert chivalry.",
    quoteAuthor: "Arvind Singh Mewar, Custodian of the House of Mewar",
    overviewParagraphs: [
      "Rajasthan embodies the grandest romantic vision of princely India. Across this arid expanse of the Thar Desert and the ancient Aravalli mountain spine rise monumental sandstone citadels, gilded mirror palaces, and serene lakes reflecting floating white marble pavilions.",
      "Each city represents a distinct aesthetic kingdom: the terracotta-pink geometric avenues of Jaipur, the cobalt-blue labyrinth beneath Mehrangarh Fort in Jodhpur, the golden sandstone bastions of Jaisalmer, and the lakeside palace sanctuaries of Udaipur.",
      "Our bespoke itineraries grant privileged access to living royal family archives, private dining inside 250-year-old palace salons, and sunset vintage car crossings across royal desert estates."
    ],
    extendedHistory: [
      "Founded in 1727 by Maharaja Sawai Jai Singh II, Jaipur was India's first planned city, engineered according to Vedic Vastu Shastra principles and painted terracotta-pink in 1876 to welcome the Prince of Wales.",
      "In Mewar (Udaipur), the Sisodia Rajputs preserved their independence through centuries of siege, building the colossal City Palace atop a natural granite ridge overlooking Lake Pichola—a complex that took over 400 years and 22 successive Maharanas to complete.",
      "Deep in the Thar Desert, the trading fortresses of Jodhpur and Jaisalmer prospered as vital waypoints along the ancient Silk and Spice routes connecting Central Asia to the ports of the Arabian Sea."
    ],
    privileges: [
      {
        id: "amber-candlelight",
        title: "Private Candlelight Tour of Sheesh Mahal",
        subtitle: "Amber Fort Hall of Mirrors",
        description: "Enter the private mirror palace of Amber Fort after closing hours, illuminated only by single candles reflecting across thousands of Belgian cut-glass convex mirrors.",
        icon: "✨"
      },
      {
        id: "city-palace-salon",
        title: "High Tea in the Private Salons of Jaipur Palace",
        subtitle: "Historic Palace Architecture",
        description: "Step into the private Sukh Niwas and Chandra Mahal suites with the royal family's personal curator, enjoying vintage Darjeeling tea in rooms closed to the public.",
        icon: "👑"
      },
      {
        id: "lake-pichola-launch",
        title: "Sunset Solar Boat Crossing to Jagmandir",
        subtitle: "Lake Pichola Boat Route",
        description: "Cruise the mirror-calm waters of Lake Pichola on a private mahogany solar boat with chilled champagne as the sun sets behind the Monsoon Palace.",
        icon: "⛵"
      }
    ],
    landmarks: [
      {
        id: "amber-fort",
        name: "Amber Fort & Palace Citadel",
        era: "1592 CE · Raja Man Singh I",
        location: "Amer, Jaipur Outskirts",
        image: "/images/destinations/rajasthan_landmark_amber.jpg",
        description: "A monumental Rajput-Mughal fortress featuring marble pillared courtyards, subterranean escape tunnels, and the celebrated Sheesh Mahal.",
        historicalSignificance: "The ancient seat of the Kachwaha Rajputs before the founding of Jaipur.",
        elaraPrivilege: "Private early morning entry through the Sun Gate before tourist crowds.",
        coordinates: [26.9855, 75.8513]
      },
      {
        id: "hawa-mahal",
        name: "Hawa Mahal (Palace of Winds)",
        era: "1799 CE · Maharaja Sawai Pratap Singh",
        location: "Jaipur Walled City",
        image: "/images/destinations/rajasthan_landmark_hawa.jpg",
        description: "A five-story pyramidal facade of pink and red sandstone with 953 intricately carved lattice jharokhas.",
        historicalSignificance: "Allowed royal ladies of the court to observe daily street festivals while remaining unobserved.",
        elaraPrivilege: "Private early morning rooftop balcony access directly facing the facade.",
        coordinates: [26.9239, 75.8267]
      },
      {
        id: "udaipur-city-palace",
        name: "Udaipur City Palace Complex",
        era: "1559 CE · Maharana Udai Singh II",
        location: "Lake Pichola Shore, Udaipur",
        image: "/images/destinations/rajasthan_landmark_udaipur.jpg",
        description: "Rajasthan's largest royal palace complex, featuring multi-tiered marble cupolas, peacock mosaic courtyards, and Chinese porcelain suites.",
        historicalSignificance: "Continuous royal seat of the Mewar dynasty for over four centuries.",
        elaraPrivilege: "Curatorial walkthrough of the private Mewar Royal Armoury and crystal gallery.",
        coordinates: [24.5764, 73.6835]
      },
      {
        id: "mehrangarh-fort",
        name: "Mehrangarh Fort Citadel",
        era: "1459 CE · Rao Jodha",
        location: "Jodhpur High Cliff",
        image: "/images/destinations/rajasthan_landmark_mehrangarh.jpg",
        description: "Rising 400 feet above the blue city of Jodhpur, featuring formidable burnished red sandstone walls and palanquin galleries.",
        historicalSignificance: "One of the largest and best-preserved fortresses in all of Asia.",
        elaraPrivilege: "Private champagne reception on the cannon ramparts overlooking the blue houses.",
        coordinates: [26.2980, 73.0188]
      }
    ],
    stays: [
      {
        id: "rambagh-palace-jaipur",
        name: "Rambagh Palace",
        estateType: "Former Royal Residence",
        location: "Bhawani Singh Road, Jaipur",
        image: "/images/destinations/rajasthan_rambagh.jpg",
        heritageRating: "9.9 · IMPERIAL JEWEL",
        description: "The former residence of the Maharaja of Jaipur, featuring 47 acres of manicured gardens, peacocks, and hand-carved marble jalis.",
        signatureSuite: "The Grand Presidential Suryavanshi Suite",
        pricePerNight: "From $1,100 / night"
      },
      {
        id: "taj-lake-palace-udaipur",
        name: "Taj Lake Palace",
        estateType: "Floating Marble Island Palace",
        location: "Lake Pichola, Udaipur",
        image: "/images/destinations/rajasthan_stay_lake_palace.jpg",
        heritageRating: "9.9 · LIVING FAIRYTALE",
        description: "Built in 1746 by Maharana Jagat Singh II as a pleasure palace, appearing to float miraculously on the surface of Lake Pichola.",
        signatureSuite: "The Grand Royal Shambhu Prakash Suite",
        pricePerNight: "From $1,250 / night"
      }
    ],
    seasonalGuide: [
      {
        season: "The Royal Winter",
        months: "October – March",
        temperature: "14°C – 26°C (Dry, sunny & crisp)",
        description: "The supreme season for desert safaris, fort exploration, and outdoor dining across palace terraces.",
        idealFor: "Sightseeing, palace weddings, desert camel expeditions, vintage car tours."
      },
      {
        season: "The Transition Spring",
        months: "April – May",
        temperature: "28°C – 39°C (Sunny & warm)",
        description: "Warm weather ideal for relaxed palace stays, spa therapies, and solitary morning monument visits.",
        idealFor: "Heritage spa retreats, private palace salon dining."
      },
      {
        season: "The Monsoon Revival",
        months: "July – September",
        temperature: "25°C – 33°C (Lush green Aravallis)",
        description: "Udaipur's lakes fill to the brim and the desert landscapes bloom with unexpected emerald foliage.",
        idealFor: "Romantic lake voyages in Udaipur and peaceful uncrowded palaces."
      }
    ],
    culturalFestivals: [
      {
        name: "Jaipur Literature Festival (JLF)",
        month: "January",
        description: "The world's greatest literary gathering held at the historic Diggi Palace with Nobel laureates and international thinkers."
      },
      {
        name: "Pushkar Sacred Camel Fair",
        month: "November",
        description: "An extraordinary spectacle of 50,000 decorated camels, nomadic desert traders, and sacred lake dip rituals at the full moon."
      },
      {
        name: "Mewar Festival of Spring (Gangaur)",
        month: "April",
        description: "A ceremonial royal boat procession on Lake Pichola carrying sacred gilded idols accompanied by royal brass bands."
      }
    ],
    mapCenter: [26.5, 74.5],
    mapZoom: 7,
    mapMarkers: [
      {
        id: "m-amber",
        name: "Amber Fort, Jaipur",
        category: "monument",
        lat: 26.9855,
        lng: 75.8513,
        snippet: "Majestic hilltop Rajput citadel & Sheesh Mahal"
      },
      {
        id: "m-hawa",
        name: "Hawa Mahal, Jaipur",
        category: "monument",
        lat: 26.9239,
        lng: 75.8267,
        snippet: "953 lattice sandstone jharokhas"
      },
      {
        id: "m-udaipur",
        name: "Taj Lake Palace & City Palace, Udaipur",
        category: "sanctuary",
        lat: 24.5764,
        lng: 73.6835,
        snippet: "Floating white marble palace on Lake Pichola"
      },
      {
        id: "m-mehrangarh",
        name: "Mehrangarh Fort, Jodhpur",
        category: "monument",
        lat: 26.2980,
        lng: 73.0188,
        snippet: "400ft high fortress towering over the Blue City"
      }
    ],
    connectedItineraryIds: ["classic-rajasthan-grandeur"],
    practicalTips: [
      {
        title: "Private Palace Wardrobe",
        content: "Smart-casual attire with shoulders covered is respectful when touring active royal palace temples and private residential salons."
      },
      {
        title: "Private Desert Landings",
        content: "Private jet and turboprop connections are available directly between Jaipur, Udaipur, Jodhpur, and Jaisalmer airstrips."
      }
    ]
  },

  "kerala-backwaters": {
    id: "kerala-backwaters",
    name: "Tropical Malabar & The Kerala Backwaters",
    countryId: "india",
    countryName: "India",
    continentId: "asia",
    continentName: "Asia",
    tagline: "MALABAR COAST · LAND OF COCONUT PALMS & SACRED LAGOONS",
    title: "Silent Houseboat Waterways & The Ancient Spice Kingdom",
    subtitle: "Navigate private teak kettuvallams through emerald palm canals, explore 500-year-old spice godowns, and retreat into ancient Ayurvedic estates.",
    coordinates: "9°30'N 76°20'E · MALABAR SHORE",
    altitude: "0 m – 1,600 m (Highlands)",
    primaryEra: "14th – 17th Century CE · Kingdom of Cochin & Ancient Spice Routes",
    bestMonths: "October through March (Mild tropical breezes & calm lagoons)",
    heroImage: "/images/destinations/kerala_landmark_alleppey.jpg",
    heroGallery: [
      {
        url: "/images/destinations/kerala_landmark_alleppey.jpg",
        caption: "Authentic handcrafted teak kettuvallam cruising silent palm canals in Alleppey"
      },
      {
        url: "/images/destinations/kerala_chinese_nets.jpg",
        caption: "Iconic cantilevered Chinese fishing nets silhouetted at sunset in Fort Kochi"
      },
      {
        url: "/images/destinations/kerala_munnar_tea.jpg",
        caption: "Rolling emerald green tea plantations of Munnar in the Western Ghats"
      },
      {
        url: "/images/destinations/kerala_kathakali.jpg",
        caption: "Master Kathakali temple dancer in traditional ceremonial makeup and sacred costume"
      }
    ],
    leadQuote: "Kerala is where time slows to the gentle rhythm of a wooden oar. The scent of cardamom and wet earth creates an ancient peace found nowhere else on earth.",
    quoteAuthor: "Arundhati Roy, Author",
    overviewParagraphs: [
      "Nestled along the southwestern tip of the Indian subcontinent between the towering biodiversity of the Western Ghats and the Arabian Sea, Kerala is a tropical realm of interconnected lagoons, emerald palm canals, and mist-veiled mountain tea plantations.",
      "For over two millennia, this coast drew Phoenician, Roman, Arab, Chinese, and Portuguese maritime explorers in search of black pepper, cardamom, and cinnamon—creating a rich tapestry of spice godowns, synagogue quarters, and temple architecture in historic Fort Kochi.",
      "ELARA's expeditions bypass overcrowded day-tourist channels, providing private custom-built kettuvallam houseboats with on-board private chefs, solitary backwater village walks, and authentic Ayurvedic rejuvenation guided by generational vaidyas."
    ],
    extendedHistory: [
      "The Malabar Coast was immortalized in ancient Roman texts as the source of 'Black Gold' (pepper). Ports like Muziris and later Cochin traded directly with Alexandria and Venice.",
      "The Kerala backwaters comprise an intricate 900-kilometer network of natural brackish lagoons, lakes, and freshwater rivers fed by 38 mountain streams descending from the Western Ghats.",
      "Kettuvallams ('boats with knots') were historically built without a single metal nail, constructed entirely of Anjili wood planks held together by coir ropes and treated with boiled cashew nut resin to last generations."
    ],
    privileges: [
      {
        id: "kettuvallam-private",
        title: "Traditional Teak Kettuvallam Sailing",
        subtitle: "Secluded Canal Navigation",
        description: "Glide through quiet backwater channels aboard a handcrafted teak houseboat with onboard regional cuisine prepared fresh.",
        icon: "⛵"
      },
      {
        id: "kathakali-backstage",
        title: "Private Kathakali Performance & Makeup Ritual",
        subtitle: "Behind-the-Scenes Temple Art",
        description: "Witness the 4-hour ceremonial facial transformation of a master Kathakali performer applying natural mineral pigments, followed by a private explanatory dance recital.",
        icon: "🎭"
      },
      {
        id: "ayurveda-doctor",
        title: "Private Consultation with 5th-Generation Vaidya",
        subtitle: "Authentic Holistic Medicine",
        description: "Experience pulse diagnostics and bespoke herbal therapies in an organic medicinal garden estate overlooking Lake Vembanad.",
        icon: "🌿"
      }
    ],
    landmarks: [
      {
        id: "alleppey-canals",
        name: "Alleppey Backwater Canal Network",
        era: "Ancient Inland Waterways",
        location: "Alappuzha, Central Kerala",
        image: "/images/destinations/kerala_landmark_alleppey.jpg",
        description: "A labyrinth of palm-fringed channels where life is conducted entirely by wooden watercraft.",
        historicalSignificance: "The lifeline of Kerala's paddy cultivation and ancient coir industry.",
        elaraPrivilege: "Private mooring at secluded inland village lagoons with dawn birdwatching.",
        coordinates: [9.4981, 76.3388]
      },
      {
        id: "fort-kochi",
        name: "Historic Fort Kochi & Spice Quarters",
        era: "1503 CE · Colonial Portuguese & Dutch Era",
        location: "Kochi Harbor Entrance",
        image: "/images/destinations/kerala_chinese_nets.jpg",
        description: "Cobblestone alleys lined with 400-year-old spice godowns, St. Francis Church, and Chinese cantilevered fishing nets.",
        historicalSignificance: "The first European colonial settlement on the Indian subcontinent.",
        elaraPrivilege: "Walking the aromatic private wholesale spice market with a master pepper merchant.",
        coordinates: [9.9658, 76.2421]
      },
      {
        id: "munnar-highlands",
        name: "Munnar Mountain Tea Estates",
        era: "1870s CE · Western Ghats Highlands",
        location: "Idukki District",
        image: "/images/destinations/kerala_munnar_tea.jpg",
        description: "Rolling hills carpeted with emerald tea bushes rising into the cloud forests at 1,600 meters altitude.",
        historicalSignificance: "Home to pristine shola grasslands and endangered Nilgiri Tahr mountain goats.",
        elaraPrivilege: "Private tea tasting with the estate manager inside a 1910 colonial planter's bungalow.",
        coordinates: [10.0889, 77.0595]
      }
    ],
    stays: [
      {
        id: "kumarakom-lake-resort",
        name: "Kumarakom Lake Resort",
        estateType: "Heritage Backwater Villa Sanctuary",
        location: "Vembanad Lake Shore, Kumarakom",
        image: "/images/destinations/kerala_backwater_resort.jpg",
        heritageRating: "9.8 · BACKWATER PARADISE",
        description: "Reconstructed 16th-century traditional Kerala wooden manas (ancestral homes) set along serene meandering pool canals.",
        signatureSuite: "The Heritage Lake Villa with Private Plunge Pool",
        pricePerNight: "From $580 / night"
      },
      {
        id: "spice-coast-cruises",
        name: "Private Heritage Kettuvallam Flotilla",
        estateType: "Traditional Teak Houseboat",
        location: "Alleppey & Vembanad Lake",
        image: "/images/destinations/kerala_landmark_alleppey.jpg",
        heritageRating: "9.9 · LIVING WATER SANCTUARY",
        description: "Handcrafted private teak kettuvallams navigating remote palm canals, featuring an on-board master chef, private sundeck, and air-conditioned royal staterooms.",
        signatureSuite: "The Presidential Two-Cabin Teak Houseboat",
        pricePerNight: "From $750 / night"
      }
    ],
    seasonalGuide: [
      {
        season: "The Balmy Winter",
        months: "October – March",
        temperature: "22°C – 31°C (Warm, gentle breezes)",
        description: "Ideal for houseboat sailing, beach relaxation, and cool highland tea walks.",
        idealFor: "Backwater cruising, wildlife viewing in Periyar, cultural temple festivals."
      },
      {
        season: "The Ayurvedic Monsoon",
        months: "June – September",
        temperature: "24°C – 28°C (Rejuvenating rains)",
        description: "Traditional Ayurvedic wisdom holds that cool, moist monsoon air opens body pores for maximum herbal therapy benefit.",
        idealFor: "Intensive wellness retreats, peaceful solitary houseboat journeys."
      }
    ],
    culturalFestivals: [
      {
        name: "Nehru Trophy Snake Boat Race",
        month: "August",
        description: "Over 100 oarsmen per 100-foot chundan vallam snake boat competing on Punnamada Lake amidst thunderous rhythmic chanting."
      },
      {
        name: "Thrissur Pooram Temple Pageant",
        month: "April / May",
        description: "A monumental cultural spectacle featuring caparisoned temple elephants, parasol exchanges, and traditional drumming."
      }
    ],
    mapCenter: [9.9, 76.5],
    mapZoom: 8,
    mapMarkers: [
      {
        id: "m-kochi",
        name: "Fort Kochi & Spice Godowns",
        category: "monument",
        lat: 9.9658,
        lng: 76.2421,
        snippet: "Ancient spice trading port & Chinese nets"
      },
      {
        id: "m-alleppey",
        name: "Alleppey Houseboat Canals",
        category: "experience",
        lat: 9.4981,
        lng: 76.3388,
        snippet: "Private teak kettuvallam waterway cruising"
      },
      {
        id: "m-munnar",
        name: "Munnar Tea Plantations",
        category: "viewpoint",
        lat: 10.0889,
        lng: 77.0595,
        snippet: "Misty 1,600m highland tea estates"
      }
    ],
    connectedItineraryIds: ["northern-kerala-explorer"],
    practicalTips: [
      {
        title: "Houseboat Air-Conditioning & Wildlife",
        content: "All ELARA houseboats feature full 24-hour whisper-quiet generator air-conditioning and private mosquito-screened verandas."
      },
      {
        title: "Culinary Preferences",
        content: "Your private on-board chef caters to all dietary preferences, with organic spices and freshly plucked local coconut milk."
      }
    ]
  },

  "sacred-ganges": {
    id: "sacred-ganges",
    name: "Varanasi, Khajuraho & The Sacred Ganges",
    countryId: "india",
    countryName: "India",
    continentId: "asia",
    continentName: "Asia",
    tagline: "UTTAR PRADESH & MADHYA PRADESH · ETERNAL VEDIC ANTIQUITY",
    title: "Sacred River Ghats, Sarnath Philosophy & 10th-Century Stone Temples",
    subtitle: "Experience dawn solitary wooden bajra boat glides on the Ganges, meditate where Buddha preached his first sermon, and behold the stone carvings of Khajuraho.",
    coordinates: "25°19'N 83°00'E · GANGES BASIN",
    altitude: "80 m – 280 m above sea level",
    primaryEra: "8th Century BCE – 10th Century CE · Vedic & Chandela Eras",
    bestMonths: "October through March (Misty morning river views & pleasant weather)",
    heroImage: "/images/destinations/ganges_hero_varanasi.jpg",
    heroGallery: [
      {
        url: "/images/destinations/ganges_hero_varanasi.jpg",
        caption: "Dawn prayer boats and pilgrims along the ancient ghats of the holy Ganges in Varanasi"
      },
      {
        url: "/images/destinations/ganges_aarti.jpg",
        caption: "Evening Maha Ganga Aarti brass fire lamp ceremony along Dashashwamedh Ghat"
      },
      {
        url: "/images/destinations/ganges_landmark_khajuraho.jpg",
        caption: "10th-century UNESCO Kandariya Mahadeva temple sandstone spires at Khajuraho"
      },
      {
        url: "/images/destinations/ganges_landmark_sarnath.jpg",
        caption: "Ancient Dhamek Stupa ruins and Buddhist monasteries at Sarnath"
      }
    ],
    leadQuote: "Benares is older than history, older than tradition, older even than legend, and looks twice as old as all of them put together.",
    quoteAuthor: "Mark Twain",
    overviewParagraphs: [
      "The holy river Ganges (Ganga) is the spiritual spine of Indian civilization. Varanasi (Kashi), continuously inhabited for over 3,000 years, represents the epicenter of Hindu philosophy, music, and sacred death-and-rebirth rituals.",
      "Just north in Sarnath, Gautama Buddha turned the Wheel of Law in 528 BCE, initiating Buddhist philosophy under ancient banyan trees. Further south in the forested heart of Madhya Pradesh stand the UNESCO-listed Chandela temples of Khajuraho, renowned worldwide for their breathtaking sandstone architectural mastery.",
      "ELARA approaches this sacred corridor with cultural reverence: early-morning river boats, classical music heritage inside historic havelis, and guided architectural walks."
    ],
    extendedHistory: [
      "Varanasi's 84 stone ghats stretch along a crescent-shaped bend of the Ganges, facing the rising morning sun. Every stone staircase represents a gateway between the mundane world and spiritual liberation (Moksha).",
      "In Sarnath, Emperor Ashoka erected the famous 3rd-century BCE stone Pillar with four back-to-back lions, which today serves as the National Emblem of India.",
      "The Khajuraho group of monuments was built between 950 and 1050 CE by the Chandela dynasty. Only 25 of the original 85 temples survive, constructed without mortar using interlocking precision masonry."
    ],
    privileges: [
      {
        id: "ganges-dawn-boat",
        title: "Dawn Wooden Boat on the Ganges",
        subtitle: "Solitary River Meditation",
        description: "Drift silently past the 84 ancient ghats in a private wooden bajra as temple bells ring and morning mist rises, with a resident philosopher explaining Vedic hymn cycles.",
        icon: "🕉️"
      },
      {
        id: "aarti-rooftop",
        title: "Private Rooftop Access for Evening Ganga Aarti",
        subtitle: "Dashashwamedh Evening Aarti",
        description: "Witness the rhythmic evening fire-lamp ceremony along the riverfront from a vantage point overlooking the ghats.",
        icon: "🔥"
      },
      {
        id: "khajuraho-epigraphy",
        title: "Epigraphist-Guided Walk at Kandariya Mahadeva",
        subtitle: "Archaeological Precision",
        description: "Explore the philosophical symbolism, celestial reliefs, and medieval stone carvings of Khajuraho with regional architectural context.",
        icon: "🛕"
      }
    ],
    landmarks: [
      {
        id: "varanasi-ghats",
        name: "The 84 Sacred Ghats of Varanasi",
        era: "Ancient Vedic Era to 18th Century CE",
        location: "Varanasi Riverfront",
        image: "/images/destinations/ganges_hero_varanasi.jpg",
        description: "Four miles of continuous stone steps along the sacred Ganges, where pilgrims offer dawn prayers and evening fire ceremonies.",
        historicalSignificance: "The spiritual heart of Hinduism and the sacred city of Lord Shiva.",
        elaraPrivilege: "Private bajra boat departure from a secluded private jetty.",
        coordinates: [25.3176, 82.9739]
      },
      {
        id: "kandariya-mahadeva",
        name: "Kandariya Mahadeva Temple",
        era: "1030 CE · Chandela Dynasty",
        location: "Khajuraho Western Group",
        image: "/images/destinations/ganges_landmark_khajuraho.jpg",
        description: "The largest and most ornate Hindu temple at Khajuraho, featuring a 31-meter main spire mimicking Mount Kailash with over 800 carved sculptures.",
        historicalSignificance: "Peak masterpiece of medieval north Indian Nagara temple architecture.",
        elaraPrivilege: "Private early morning entry before tour groups arrive.",
        coordinates: [24.8517, 79.9197]
      },
      {
        id: "sarnath-deer-park",
        name: "Sarnath Sacred Deer Park & Stupa",
        era: "528 BCE & 3rd Century BCE · Ashoka Era",
        location: "Sarnath, 10km North of Varanasi",
        image: "/images/destinations/ganges_landmark_sarnath.jpg",
        description: "The serene park where Siddhartha Gautama preached his first sermon on the Four Noble Truths, featuring the monumental Dhamek Stupa.",
        historicalSignificance: "Birthplace of the Buddhist Sangha and the Wheel of Dharma.",
        elaraPrivilege: "Private walking meditation with a resident Buddhist monk.",
        coordinates: [25.3811, 83.0214]
      }
    ],
    stays: [
      {
        id: "brijrama-palace",
        name: "BrijRama Palace",
        estateType: "18th-Century Riverfront Fortress Palace",
        location: "Darbhanga Ghat, Varanasi",
        image: "/images/destinations/ganges_brijrama.jpg",
        heritageRating: "9.8 · SACRED RIVER RESIDENCE",
        description: "One of the oldest structures on the Varanasi riverfront, traditionally approached from the river, with hand-painted ceilings and classical music halls.",
        signatureSuite: "The Maharaja Suite (Direct riverfront Ganges balcony)",
        pricePerNight: "From $650 / night"
      },
      {
        id: "ganges-riverfront-sanctuary",
        name: "Ganges Sacred Riverfront Sanctuaries",
        estateType: "Private Heritage Bajra & Palace Pavilion",
        location: "Dashashwamedh Waterfront, Varanasi",
        image: "/images/destinations/ganges_aarti.jpg",
        heritageRating: "9.8 · RITUAL RIVERFRONT PRIVILEGE",
        description: "Riverfront pavilions and wooden boat excursions arranged around sunrise ghats and evening Ganga Aarti timing.",
        signatureSuite: "The Sovereign River Pavilion Suite",
        pricePerNight: "From $520 / night"
      }
    ],
    seasonalGuide: [
      {
        season: "The Crisp Winter",
        months: "October – March",
        temperature: "10°C – 25°C (Misty dawn & sunny afternoons)",
        description: "Magnificent season for dawn boat glides on the Ganges and walking the temple complexes in comfort.",
        idealFor: "River boat cruising, temple photography, meditation walks."
      },
      {
        season: "The High Summer",
        months: "April – June",
        temperature: "30°C – 43°C (Intense dry heat)",
        description: "Extremely peaceful with low visitor numbers. Best experienced with dawn and dusk excursions.",
        idealFor: "Intimate private temple exploration and spiritual retreats."
      }
    ],
    culturalFestivals: [
      {
        name: "Dev Deepawali (Festival of the Gods)",
        month: "November (Kartik Poornima)",
        description: "A million earthen oil lamps (diyas) illuminate all 84 ghats of Varanasi simultaneously, creating a floating river of light."
      },
      {
        name: "Khajuraho Dance Festival",
        month: "February",
        description: "India's premier classical dance week held in the open-air courtyards facing the illuminated Chitragupta and Vishwanatha temples."
      }
    ],
    mapCenter: [25.0, 81.5],
    mapZoom: 7,
    mapMarkers: [
      {
        id: "m-varanasi",
        name: "Varanasi Ghats & BrijRama Palace",
        category: "monument",
        lat: 25.3176,
        lng: 82.9739,
        snippet: "Sacred dawn river ghats & living Vedic traditions"
      },
      {
        id: "m-sarnath",
        name: "Sarnath Buddhist Deer Park",
        category: "monument",
        lat: 25.3811,
        lng: 83.0214,
        snippet: "First sermon of Gautama Buddha & Dhamek Stupa"
      },
      {
        id: "m-khajuraho",
        name: "Kandariya Mahadeva, Khajuraho",
        category: "monument",
        lat: 24.8517,
        lng: 79.9197,
        snippet: "UNESCO medieval 10th-century stone temple marvel"
      }
    ],
    connectedItineraryIds: ["spiritual-ganges-corridor"],
    practicalTips: [
      {
        title: "Ghat Walking & Etiquette",
        content: "Photography is strictly forbidden at Manikarnika Ghat (cremation grounds) out of sacred respect for grieving families."
      },
      {
        title: "Dawn Departure Timing",
        content: "We recommend boarding your private bajra at 05:30 AM to witness the first rays of sunlight striking the golden stone facades."
      }
    ]
  },

  "ladakh-himalayas": {
    id: "ladakh-himalayas",
    name: "Ladakh & The Trans-Himalayan Monasteries",
    countryId: "india",
    countryName: "India",
    continentId: "asia",
    continentName: "Asia",
    tagline: "LADAKH · LAND OF HIGH PASSES & TIBETAN BUDDHIST GOMPAS",
    title: "High-Altitude Stark Splendor & Centuries-Old Himalayan Monasteries",
    subtitle: "Cross 17,000-foot mountain passes, meditate inside 11th-century cliffside gompas, and sleep in ultra-luxury glamping camps beside turquoise glacial lakes.",
    coordinates: "34°09'N 77°34'E · TRANS-HIMALAYA",
    altitude: "3,500 m – 5,350 m above sea level",
    primaryEra: "10th Century CE · Namgyal Dynasty of Ladakh & Silk Route",
    bestMonths: "May through September (Warm sunny days & accessible high passes)",
    heroImage: "/images/destinations/ladakh_hero.jpg",
    heroGallery: [
      {
        url: "/images/destinations/ladakh_hero.jpg",
        caption: "The nine-story Leh Palace citadel rising against snowcapped Himalayan peaks"
      },
      {
        url: "/images/destinations/ladakh_thiksey.jpg",
        caption: "Multi-tiered whitewashed Thiksey Monastery overlooking the Indus Valley"
      },
      {
        url: "/images/destinations/ladakh_pangong.jpg",
        caption: "Turquoise waters of Pangong Tso alpine lake at 14,000 feet"
      },
      {
        url: "/images/destinations/ladakh_nubra.jpg",
        caption: "Cold desert sand dunes and the Shyok river valley in Nubra Valley"
      }
    ],
    leadQuote: "In Ladakh, the earth meets the heavens with uncompromising clarity. The silence inside a mountain gompa echoes across centuries.",
    quoteAuthor: "Lama Angchuk, Monastic Custodian",
    overviewParagraphs: [
      "Perched on the Tibetan plateau at an average elevation exceeding 11,000 feet, Ladakh is a stark desert wonderland bounded by the Karakoram and Great Himalaya ranges. It is one of the last living sanctuaries of Mahayana and Vajrayana Buddhism.",
      "Whitewashed cliffside gompas (monasteries)—such as Thiksey, Hemis, and Alchi—house priceless 1,000-year-old silk thangkas, golden statues of Maitreya Buddha, and libraries of sacred Sanskrit-Tibetan palm manuscripts.",
      "ELARA ensures a flawless high-altitude expedition: physician-monitored gentle acclimatization days, private luxury heated glamping tents with down duvets, and private dawn chanting audiences with high-ranking Rinpoches."
    ],
    extendedHistory: [
      "For centuries, Ladakh was an independent kingdom commanding strategic Silk Route branches connecting Kashmir, Yarkand, Tibet, and Punjab.",
      "The 17th-century Leh Palace, built by King Sengge Namgyal, served as the model for the famous Potala Palace in Lhasa, Tibet.",
      "Alchi Monastery, founded in the 11th century by the great translator Rinchen Zangpo, features Kashmiri-influenced Buddhist wood carvings and wall frescoes found nowhere else in the Himalayas."
    ],
    privileges: [
      {
        id: "thiksey-morning-chanting",
        title: "Private Dawn Puja with the Monks of Thiksey",
        subtitle: "Monastic Sanctuary Entry",
        description: "Join the young novice monks on the high rooftop terrace at 05:00 AM as the deep conch shells and Tibetan dungchen horns herald the sunrise over the Indus Valley.",
        icon: "📿"
      },
      {
        id: "astronomy-pangong",
        title: "Private Stargazing at 14,000 Feet",
        subtitle: "Pristine Dark Sky Observatory",
        description: "Peer through a high-magnification astronomical telescope beside Pangong Tso with an astrophysicist guide, observing the Milky Way in crystal-clear high-altitude air.",
        icon: "🌌"
      },
      {
        id: "rinpoche-audience",
        title: "Private Audience with an Incarnate Lama",
        subtitle: "Spiritual Guidance & Blessing",
        description: "Spend a reflective morning inside the private chambers of a venerated Rinpoche for meditation instruction and silk khata blessings.",
        icon: "🏔️"
      }
    ],
    landmarks: [
      {
        id: "thiksey-monastery",
        name: "Thiksey Gompa & Maitreya Statue",
        era: "1430 CE · Gelugpa (Yellow Hat) Order",
        location: "Thiksey, Indus Valley",
        image: "/images/destinations/ladakh_thiksey.jpg",
        description: "A 12-story architectural complex built on a cliff resembling the Potala Palace, housing a breathtaking 49-foot statue of Maitreya Buddha.",
        historicalSignificance: "The premier Gelugpa monastic university in Ladakh.",
        elaraPrivilege: "Private entry to the rooftop prayer hall during early morning conch calling.",
        coordinates: [34.0583, 77.6667]
      },
      {
        id: "pangong-lake",
        name: "Pangong Tso Alpine Glacial Lake",
        era: "High Altitude Glacial Basin (4,350m)",
        location: "Changthang Plateau",
        image: "/images/destinations/ladakh_pangong.jpg",
        description: "A 134-kilometer long endorheic lake changing shades of sapphire, turquoise, and deep emerald throughout the day.",
        historicalSignificance: "Straddles the international boundary between India and Tibet.",
        elaraPrivilege: "High-altitude camp stay near the Pangong shoreline dunes.",
        coordinates: [33.7595, 78.6674]
      },
      {
        id: "leh-palace",
        name: "Leh Royal Palace Citadel",
        era: "1600 CE · King Sengge Namgyal",
        location: "Leh Old Town",
        image: "/images/destinations/ladakh_landmark_leh.jpg",
        description: "A nine-story fortress palace offering 360-degree views over the mudbrick alleyways of Leh and the Stok Kangri mountain peaks.",
        historicalSignificance: "Royal seat of the Namgyal dynasty for three centuries.",
        elaraPrivilege: "Private heritage walk through the palace museum's royal crown jewelry.",
        coordinates: [34.1642, 77.5847]
      }
    ],
    stays: [
      {
        id: "chamba-camp-thiksey",
        name: "The Ultimate Travelling Camp (TUTC) Thiksey",
        estateType: "Ultra-Luxury Glamping Camp",
        location: "Thiksey, Leh Valley",
        image: "/images/destinations/ladakh_luxury_camp.jpg",
        heritageRating: "9.9 · HIMALAYAN PINNACLE",
        description: "Custom-designed colonial safari tents with private verandas, chandelier dining, heating, and personal butler service at 11,500 feet.",
        signatureSuite: "The Luxury Presidential Tent with Maitreya Mountain Vistas",
        pricePerNight: "From $950 / night"
      },
      {
        id: "the-grand-dragon-leh",
        name: "The Grand Dragon Ladakh",
        estateType: "Luxury Solar-Powered Heritage Hotel",
        location: "Old Road, Leh",
        image: "/images/destinations/ladakh_grand_dragon.jpg",
        heritageRating: "9.7 · TRANS-HIMALAYAN REFUGE",
        description: "Adorned with traditional Ladakhi Razi woodwork, large picture windows framing Stok Kangri snow peaks, and oxygen-enriched suites.",
        signatureSuite: "The Heritage Mountain View Suite",
        pricePerNight: "From $480 / night"
      }
    ],
    seasonalGuide: [
      {
        season: "The Himalayan Summer",
        months: "June – September",
        temperature: "15°C – 25°C (Warm sun & crisp nights)",
        description: "All mountain passes are open, wildflowers bloom in the Nubra Valley, and monastic festivals take place.",
        idealFor: "Pass crossings (Khardung La), lakeside glamping, high-altitude hiking."
      },
      {
        season: "The Golden Autumn",
        months: "September – October",
        temperature: "5°C – 18°C (Golden poplar trees)",
        description: "The valley poplars turn brilliant gold under deep blue skies with zero clouds and tranquil monasteries.",
        idealFor: "Landscape photography and peaceful monastery retreats."
      }
    ],
    culturalFestivals: [
      {
        name: "Hemis Monastic Festival (Tsechu)",
        month: "June / July",
        description: "The biggest monastery festival in Ladakh celebrating Guru Padmasambhava with sacred multi-colored Cham mask dances."
      },
      {
        name: "Ladakh Harvest & Polo Festival",
        month: "September",
        description: "Traditional Ladakhi archery contests, high-altitude polo matches, and masked folk dance performances across Leh."
      }
    ],
    mapCenter: [34.1, 77.6],
    mapZoom: 8,
    mapMarkers: [
      {
        id: "m-thiksey",
        name: "Thiksey Gompa & TUTC Camp",
        category: "sanctuary",
        lat: 34.0583,
        lng: 77.6667,
        snippet: "12-story hilltop monastery & luxury glamping"
      },
      {
        id: "m-leh",
        name: "Leh Palace & Old Town",
        category: "monument",
        lat: 34.1642,
        lng: 77.5847,
        snippet: "17th-century Himalayan royal citadel"
      },
      {
        id: "m-pangong",
        name: "Pangong Tso Turquoise Lake",
        category: "viewpoint",
        lat: 33.7595,
        lng: 78.6674,
        snippet: "14,000ft alpine lake on the Tibetan plateau"
      }
    ],
    connectedItineraryIds: [],
    practicalTips: [
      {
        title: "Acclimatization Protocol",
        content: "ELARA schedules 36 to 48 hours of gentle resting and hydration in Leh upon arrival to ensure complete altitude comfort."
      },
      {
        title: "Protected Area Permits",
        content: "Pangong Tso and Nubra Valley require regional Protected Area Permits; check current permit requirements and lead times before travel."
      }
    ]
  }
};
