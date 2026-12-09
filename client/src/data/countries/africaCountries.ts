import type { CountryData } from "./types";

export const AFRICA_COUNTRIES: Record<string, CountryData> = {
  "kenya": {
    "id": "kenya",
    "name": "Kenya",
    "continentId": "africa",
    "continentName": "Africa",
    "title": "Expeditions to Kenya",
    "tagline": "The Ancestral Savannas, Great Migration & Swahili Coast",
    "leadParagraph": "Trek through private million-acre community conservancies alongside elder Maasai trackers, take flight above the thundering Mara River in private hot air balloons, and discover Lamu's UNESCO coral stone palaces.",
    "extendedText": [
      "Kenya is the historic cradle of safari, but ELARA takes you far beyond crowded public reserves into exclusive community-owned conservancies where private vehicles, off-road tracking, and night drives are strictly protected.",
      "Stay in architectural tented suites suspended high above the Great Rift Valley, walk alongside black rhino conservation rangers in Lewa, and board vintage handcrafted wooden dhows beneath the stars on the Swahili Indian Ocean coast."
    ],
    "coordinates": "01°17'N 36°49'E · MASAI MARA CONSERVANCY",
    "collageImages": [
      {
        "url": "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop",
        "caption": "Sunrise Across the Golden Acacia Savanna, Mara",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800&auto=format&fit=crop",
        "caption": "Elephant Herds Beneath Mount Kilimanjaro, Amboseli",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
        "caption": "Architectural Tented Sanctuary Overlooking Great Rift Valley",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?q=80&w=800&auto=format&fit=crop",
        "caption": "Historic Swahili Coral Stone Architecture, Lamu Island",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "classic-kenya-migration",
        "title": "The Great Migration & Private Mara Triangle",
        "duration": "10 Days / 9 Nights",
        "category": "Prime Wildlife & Private Aviation",
        "summary": "Private bush flights between Lewa Rhino Sanctuary, Amboseli beneath Mount Kilimanjaro, and exclusive Mara North Conservancy mobile camps.",
        "image": "https://images.unsplash.com/photo-1523805009345-7448845a9e53?q=80&w=800&auto=format&fit=crop",
        "badge": "KENYA · FULLY CUSTOMISABLE",
        "route": [
          "Nairobi",
          "Lewa Downs",
          "Amboseli",
          "Masai Mara"
        ],
        "highlights": [
          "Tracking endangered black rhinos on foot with head rangers",
          "Exclusive Mara River crossing viewing without other vehicles",
          "Private dinner under the African Milky Way hosted by Maasai elders"
        ]
      },
      {
        "id": "laikipia-to-lamu-coast",
        "title": "Laikipia Plateau to the Lamu Swahili Archipelago",
        "duration": "12 Days / 11 Nights",
        "category": "Wilderness Conservancies & Swahili Dhows",
        "summary": "Ride horseback alongside wild giraffes in Laikipia before flying to the car-free 14th-century UNESCO coral stone town of Lamu.",
        "image": "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?q=80&w=800&auto=format&fit=crop",
        "badge": "KENYA · FULLY CUSTOMISABLE",
        "route": [
          "Nairobi",
          "Laikipia Plateau",
          "Samburu",
          "Lamu Island"
        ],
        "highlights": [
          "Private camel trek across Samburu dry riverbeds with warrior guides",
          "Sunset sailing on a private handcrafted wooden dhow across the Indian Ocean",
          "Private exploration of Lamu's carved wooden brass doors and Swahili courtyards"
        ]
      },
      {
        "id": "rift-valley-conservation-safari",
        "title": "Great Rift Valley & Ancestral Conservation",
        "duration": "9 Days / 8 Nights",
        "category": "Conservation Biology & Lake Flamingos",
        "summary": "Fly directly to Lake Naivasha and Lake Nakuru flamingos, followed by private tracking inside the exclusive Olare Motorogi concession.",
        "image": "https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=800&auto=format&fit=crop",
        "badge": "KENYA · FULLY CUSTOMISABLE",
        "route": [
          "Nairobi",
          "Great Rift Valley",
          "Lake Naivasha",
          "Olare Motorogi"
        ],
        "highlights": [
          "Private boat safari amongst resident hippos on Lake Naivasha",
          "Night game drives with infrared spotlighting for nocturnal leopards",
          "Tree-planting and community school support in partner Maasai villages"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-kenya",
        "title": "Best time to visit Kenya",
        "summary": "July to October for river crossings; January to March for calving and clear skies.",
        "details": [
          "The Great Migration thunders across the Mara River from July through October, offering dramatic predator action and vast millions of wildebeest.",
          "January through March provides warm, dry savanna weather with newborn predator calving and exceptional bird migrations."
        ]
      },
      {
        "id": "conservancies-vs-parks",
        "title": "Why private conservancies matter",
        "summary": "Freedom from crowded tourist tracks and commercial traffic.",
        "details": [
          "Public national parks have strict vehicle speed and road limits, often resulting in vehicle clustering around sightings. ELARA secures private leases within community conservancies where off-road tracking and night drives are permitted.",
          "Conservancy tourism fees directly fund local Maasai landholders, ensuring wild habitats remain permanently protected from agricultural development."
        ]
      },
      {
        "id": "safari-bush-aviation",
        "title": "Private bush aviation & scenic transfers",
        "summary": "Bypassing rugged roads with private Cessna Grand Caravans.",
        "details": [
          "Inter-camp journeys are conducted via private chartered Cessna aircraft landing directly on bush airstrips, turning 8-hour bumpy overland drives into 45-minute scenic flights above the Great Rift Valley."
        ]
      },
      {
        "id": "swahili-coast-heritage",
        "title": "The ancient Swahili maritime culture",
        "summary": "Eight centuries of Arabian, Persian, and African trade.",
        "details": [
          "Kenya's coastline is home to Lamu, the oldest and best-preserved Swahili settlement in East Africa. Built of coral rag and mangrove timber, there are no cars on the island — only donkeys and carved wooden dhow boats."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "angama-mara-kenya",
        "name": "Angama Mara",
        "location": "Masai Mara, Kenya",
        "reviewScore": "9.9 · CLIFFTOP LUXURY",
        "type": "Panoramic Tented Suite",
        "image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
        "description": "Suspended high above the Mara Triangle on the edge of the Oloololo Escarpment where 'Out of Africa' was filmed, featuring private hot air balloon flights directly from the lawn."
      },
      {
        "id": "segera-retreat",
        "name": "Segera Retreat",
        "location": "Laikipia Plateau, Kenya",
        "reviewScore": "9.9 · CONSERVATION RETREAT",
        "type": "Architectural Eco Villa",
        "image": "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=800&auto=format&fit=crop",
        "description": "A 50,000-acre private wildlife conservancy showcasing world-class African contemporary art, the Nay Palad bird nest suite, and holistic wellness cloisters."
      },
      {
        "id": "cottars-1920s",
        "name": "Cottar's 1920s Safari Camp",
        "location": "Olderkesi Conservancy, Kenya",
        "reviewScore": "9.8 · VINTAGE SAFARI",
        "type": "Heritage Safari Pavilions",
        "image": "https://images.unsplash.com/photo-1561501900-3701fa6a0864?q=80&w=800&auto=format&fit=crop",
        "description": "Preserving the golden age of safari with authentic campaign furniture, gramophones, vintage safari canvas, and access to a 7,000-acre private corridor."
      },
      {
        "id": "the-majliss-lamu",
        "name": "The Majlis Resort",
        "location": "Manda Island, Lamu, Kenya",
        "reviewScore": "9.8 · SWAHILI COAST",
        "type": "Beachfront Coral Palace",
        "image": "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=800&auto=format&fit=crop",
        "description": "A boutique luxury retreat built of local white coral and palm thatch directly overlooking the Ras Kitau bay and historic Lamu Old Town."
      }
    ],
    "faqs": [
      {
        "id": "faq-kenya-visa",
        "question": "Do I need an entry visa for Kenya?",
        "answer": "Kenya operates an Electronic Travel Authorization (eTA) system that must be completed online prior to departure. ELARA assists you with the full registration process."
      },
      {
        "id": "faq-kenya-safari-custom",
        "question": "How do private conservancies differ from national reserves?",
        "answer": "Private conservancies strictly limit vehicle density (often just 1 vehicle per 1,500 acres), permit off-road tracking and night drives, and directly fund indigenous landholding communities."
      },
      {
        "id": "faq-kenya-malaria",
        "question": "Is malaria medication recommended?",
        "answer": "Yes, antimalarial prophylactics are generally advised for safari travel in East Africa. High-altitude areas like Laikipia have lower mosquito presence, but consult your travel clinic."
      },
      {
        "id": "faq-kenya-luggage",
        "question": "What luggage should I bring for bush flights?",
        "answer": "Bush aircraft enforce a 15 kg (33 lbs) weight limit per passenger in soft-sided duffel bags without hard wheels to fit into compact luggage pods. Laundry service is provided daily at all luxury camps."
      },
      {
        "id": "faq-kenya-best-time-crossing",
        "question": "When do the river crossings happen in the Mara?",
        "answer": "River crossings typically occur between July and October as the herds seek fresh grazing between the Serengeti and Mara, though exact timing depends on seasonal rainfall."
      },
      {
        "id": "faq-kenya-kids",
        "question": "Are luxury safaris suitable for young children?",
        "answer": "Many luxury camps welcome children and offer specialized Young Explorers programs with Maasai bushcraft, spoor identification, and warrior archery."
      },
      {
        "id": "faq-kenya-currency",
        "question": "What currency is accepted in Kenya?",
        "answer": "The Kenyan Shilling (KES) is the local currency, but US Dollars (crisp bills dated 2013 or newer) and major credit cards are universally accepted at all luxury camps."
      },
      {
        "id": "faq-kenya-clothing",
        "question": "What colors should I wear on game drives?",
        "answer": "Neutral tones such as khaki, beige, olive green, and stone are recommended. Dark blue and black can attract tsetse flies in certain areas, while bright white can startle wildlife."
      }
    ]
  },
  "tanzania": {
    "id": "tanzania",
    "name": "Tanzania",
    "continentId": "africa",
    "continentName": "Africa",
    "title": "Expeditions to Tanzania",
    "tagline": "Endless Serengeti Plains, Ngorongoro Caldera & Spice Islands",
    "leadParagraph": "Stand on the rim of the world's largest unbroken volcanic caldera, follow millions of migrating gnus across the golden Serengeti, and walk through the clove-scented alleyways of Stone Town.",
    "extendedText": [
      "Tanzania possesses more protected land per square kilometer than almost any country on Earth. The Serengeti ecosystem is an ancient living theater where vast herds have followed the seasonal rains for over two million years.",
      "With ELARA, your expedition includes private access to exclusive Grumeti reserves, private walking safaris with armed park ecologists, and private dhow sails along the historic Swahili coast of Zanzibar."
    ],
    "coordinates": "02°19'S 34°50'E · SERENGETI ENDLESS PLAINS",
    "collageImages": [
      {
        "url": "https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=800&auto=format&fit=crop",
        "caption": "Serengeti Endless Golden Plains at Twilight",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=800&auto=format&fit=crop",
        "caption": "Ngorongoro Volcanic Crater Rim & Ancient Caldera",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1589553416260-f586c8f1514f?q=80&w=800&auto=format&fit=crop",
        "caption": "Snow-Capped Summit of Mount Kilimanjaro",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=800&auto=format&fit=crop",
        "caption": "Stone Town Arabesque Balconies & Coral Alleys, Zanzibar",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "serengeti-ngorongoro-safari",
        "title": "The Great Migration & Ngorongoro Caldera",
        "duration": "11 Days / 10 Nights",
        "category": "Epic Wildlife & Geological Wonders",
        "summary": "Descend into the primeval caldera of Ngorongoro, track big cats in the central Seronera, and stay in mobile tented camps moving with the migration herds.",
        "image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
        "badge": "TANZANIA · FULLY CUSTOMISABLE",
        "route": [
          "Arusha",
          "Tarangire",
          "Ngorongoro Crater",
          "Serengeti Plains"
        ],
        "highlights": [
          "Private dawn descent to the Ngorongoro crater floor for predator tracking",
          "Private hot air balloon ascent over the awakening Serengeti savanna",
          "Walking safari among ancient baobabs in Tarangire with wildlife rangers"
        ]
      },
      {
        "id": "grumeti-singita-concession",
        "title": "Exclusive Grumeti Reserves & Private Aviation",
        "duration": "10 Days / 9 Nights",
        "category": "Ultra-Luxury Concessions & Conservation",
        "summary": "Experience 350,000 acres of exclusive private wilderness in the western Serengeti, enjoying equestrian safaris, wine masterclasses, and private game drives.",
        "image": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop",
        "badge": "TANZANIA · FULLY CUSTOMISABLE",
        "route": [
          "Kilimanjaro",
          "Singita Grumeti",
          "Northern Serengeti"
        ],
        "highlights": [
          "Private horse riding alongside zebras across the open savanna",
          "Private sommelier tasting in the subterranean cellars of Sasakwa Lodge",
          "Anti-poaching canine unit demonstration with head wildlife wardens"
        ]
      },
      {
        "id": "bush-to-spice-island",
        "title": "Serengeti Savanna to Zanzibar Spice Coast",
        "duration": "12 Days / 11 Nights",
        "category": "Bush & Beach Heritage",
        "summary": "Combine thrilling wildlife tracking in the Serengeti with the ancient spice plantations, sultanate palaces, and turquoise coral atolls of Zanzibar.",
        "image": "https://images.unsplash.com/photo-1583778176476-4a8b02a64c01?q=80&w=800&auto=format&fit=crop",
        "badge": "TANZANIA · FULLY CUSTOMISABLE",
        "route": [
          "Serengeti",
          "Stone Town",
          "Mnemba Island Atoll"
        ],
        "highlights": [
          "Private historical architectural walking tour of Stone Town's secret alleys",
          "Organic spice farm masterclass with resident botanists",
          "Private snorkeling cruise to Mnemba Atoll in search of wild dolphins"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-tanzania",
        "title": "Best time to visit Tanzania",
        "summary": "December to March for southern calving; July to October for northern river crossings.",
        "details": [
          "From December through March, the Great Migration gathers in the southern Ndutu plains for the annual calving season, attracting high predator activity under clear skies.",
          "From July to October, the herds move north toward the Mara River crossings, and dry conditions make wildlife viewing in Ngorongoro and Tarangire exceptional."
        ]
      },
      {
        "id": "ngorongoro-conservation",
        "title": "The wonder of Ngorongoro Crater",
        "summary": "A self-contained prehistoric wildlife Eden.",
        "details": [
          "Formed when a giant volcano exploded and collapsed on itself three million years ago, the caldera floor spans 260 square kilometers and shelters over 25,000 large animals, including rare black rhinos and giant tusker elephants."
        ]
      },
      {
        "id": "zanzibar-sultanate-history",
        "title": "Zanzibar's Arab & Swahili heritage",
        "summary": "The 19th-century capital of the Sultanate of Oman.",
        "details": [
          "Stone Town is a UNESCO World Heritage site blending Arab, Persian, Indian, and European architectural styles. Intricately carved wooden doors symbolize the owner's wealth and maritime heritage."
        ]
      },
      {
        "id": "packing-safari-tanzania",
        "title": "Packing for high-altitude crater mornings",
        "summary": "Warm layers for chilly mornings on the crater rim.",
        "details": [
          "While the Serengeti floor can be warm and sunny (25°C to 30°C), the rim of Ngorongoro sits at 2,300 meters where dawn temperatures can drop to 5°C. Packing a warm fleece or down jacket is essential."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "singita-sasakwa",
        "name": "Singita Sasakwa Lodge",
        "location": "Grumeti Reserve, Tanzania",
        "reviewScore": "9.9 · MANOR LUXURY",
        "type": "Edwardian Manor Estate",
        "image": "https://images.unsplash.com/photo-1522083165195-3424ed129620?q=80&w=800&auto=format&fit=crop",
        "description": "Turn-of-the-century elegance overlooking 350,000 acres of exclusive private migration territory, with private infinity plunge pools and equestrian stables."
      },
      {
        "id": "ngorongoro-crater-lodge",
        "name": "andBeyond Ngorongoro Crater Lodge",
        "location": "Ngorongoro Rim, Tanzania",
        "reviewScore": "9.9 · DRAMATIC ARCHITECTURE",
        "type": "Versailles-Meets-Maasai Chateau",
        "image": "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?q=80&w=800&auto=format&fit=crop",
        "description": "Perched directly on the volcanic crater rim with stilted banana-thatch suites featuring crystal chandeliers, raw silk drapes, and wood-burning fires."
      },
      {
        "id": "four-seasons-serengeti",
        "name": "Four Seasons Safari Lodge Serengeti",
        "location": "Central Serengeti, Tanzania",
        "reviewScore": "9.8 · CONTEMPORARY LUXURY",
        "type": "Waterhole View Sanctuary",
        "image": "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop",
        "description": "Elevated wooden walkways lead to luxury suites overlooking an active private watering hole where elephant families gather daily to bathe."
      },
      {
        "id": "park-hyatt-zanzibar",
        "name": "Park Hyatt Zanzibar",
        "location": "Stone Town, Zanzibar",
        "reviewScore": "9.7 · SEASIDE PALACE",
        "type": "Restored 17th-Century Mansion",
        "image": "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=800&auto=format&fit=crop",
        "description": "A beachfront haven built inside Mambo Msiige, a storied UNESCO 17th-century mansion, blending Swahili culture with contemporary oceanfront luxury."
      }
    ],
    "faqs": [
      {
        "id": "faq-tanzania-visa",
        "question": "Do I need a visa for Tanzania?",
        "answer": "Most international travelers require a tourist visa, which can be acquired through Tanzania's official electronic visa portal prior to travel. ELARA provides direct documentation review."
      },
      {
        "id": "faq-tanzania-yellow-fever",
        "question": "Is Yellow Fever vaccination required?",
        "answer": "Proof of Yellow Fever vaccination is required only if you are arriving from or transiting for more than 12 hours through an endemic Yellow Fever country (such as Kenya)."
      },
      {
        "id": "faq-tanzania-best-season",
        "question": "When is the best time to see the migration?",
        "answer": "Because the migration is a year-round circular journey, the 'best time' depends on what you wish to witness: predator calving in the South (Jan-Mar) or dramatic river crossings in the North (Jul-Oct)."
      },
      {
        "id": "faq-tanzania-vehicle",
        "question": "What kind of safari vehicles are used?",
        "answer": "We use customized long-wheelbase Toyota Land Cruisers featuring pop-up canvas roofs, guaranteed window seating, onboard charging ports, and refrigerated drink coolers."
      },
      {
        "id": "faq-tanzania-currency",
        "question": "What currency should I bring?",
        "answer": "US Dollars (dated 2013 or newer) are widely accepted across safari lodges and national parks. Tanzanian Shillings (TZS) are handy for small town market craft purchases."
      },
      {
        "id": "faq-tanzania-domestic-flights",
        "question": "How do we travel between northern camps and Zanzibar?",
        "answer": "We reserve private charter flights directly from bush airstrips in the Serengeti to Zanzibar Airport (approx. 2 hours), avoiding overland driving."
      },
      {
        "id": "faq-tanzania-walking",
        "question": "Are walking safaris safe in Tanzania?",
        "answer": "Yes, exceptionally so. Walking safaris in private conservancies are conducted with seasoned professional safari guides and armed national park rangers trained in animal behavior."
      },
      {
        "id": "faq-tanzania-duration",
        "question": "How many days should I allocate for Tanzania?",
        "answer": "For a northern safari circuit (Tarangire, Ngorongoro, Serengeti), 7 to 9 days is optimal. Adding 3 to 4 days on the coast of Zanzibar creates a complete 11 to 14-day itinerary."
      }
    ]
  },
  "botswana": {
    "id": "botswana",
    "name": "Botswana",
    "continentId": "africa",
    "continentName": "Africa",
    "title": "Expeditions to Botswana",
    "tagline": "Okavango Water Wilderness, Kalahari Sands & Chobe Rivers",
    "leadParagraph": "Glide silently through the labyrinthine papyrus water channels of the Okavango Delta in a traditional wooden mokoro canoe, and witness the ancient baobab starscapes of the Makgadikgadi Salt Pans.",
    "extendedText": [
      "Botswana is Africa's premier low-impact, high-conservation wildlife kingdom. Where the Okavango River spills into the sands of the Kalahari Desert, it creates the world's largest inland delta — a dynamic water wilderness teeming with wild dogs, elephants, and leopards.",
      "With ELARA, you stay in ultra-exclusive concessions accessed only by light aircraft, where private concessions encompass hundreds of square miles per camp, ensuring sightings entirely free from other travelers."
    ],
    "coordinates": "19°17'S 22°54'E · OKAVANGO INLAND DELTA",
    "collageImages": [
      {
        "url": "https://images.unsplash.com/photo-1759211602783-5265d9cffb58?q=80&w=800&auto=format&fit=crop",
        "caption": "Majestic Elephant Herd in Chobe National Park, Botswana",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1759212593798-2c6ef7669623?q=80&w=800&auto=format&fit=crop",
        "caption": "Impala Antelope Grazing in the Chobe Woodlands",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1523805009345-7448845a9e53?q=80&w=800&auto=format&fit=crop",
        "caption": "Wild Giraffe and Acacia Canopy in Golden Sunset, Kalahari",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=800&auto=format&fit=crop",
        "caption": "Expedition Stargazing Camp beneath the Milky Way in the Makgadikgadi",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "okavango-delta-flyin",
        "title": "The Okavango Water & Wilderness Safari",
        "duration": "9 Days / 8 Nights",
        "category": "Water Safaris & Private Concessions",
        "summary": "Fly between exclusive private island camps in the central Okavango, combining traditional dugout mokoro safaris with open 4x4 predator tracking.",
        "image": "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?q=80&w=800&auto=format&fit=crop",
        "badge": "BOTSWANA · FULLY CUSTOMISABLE",
        "route": [
          "Maun",
          "Chief's Island",
          "Vumbura Plains",
          "Chobe Riverfront"
        ],
        "highlights": [
          "Silent mokoro canoeing through lily-padded crystal channels with pole masters",
          "Tracking endangered African wild dog packs across private dry islands",
          "Private sunset boat cruise on the Chobe River amidst swimming elephants"
        ]
      },
      {
        "id": "kalahari-salt-pans-expedition",
        "title": "Kalahari Salt Pans & Ancient Baobab Trails",
        "duration": "8 Days / 7 Nights",
        "category": "Desert Solitude & San Bushmen Wisdom",
        "summary": "Traverse the dazzling white crusts of Makgadikgadi on quad bikes, walk with ancestral Zu/'hoasi Bushmen elders, and sleep beneath the Milky Way.",
        "image": "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=800&auto=format&fit=crop",
        "badge": "BOTSWANA · FULLY CUSTOMISABLE",
        "route": [
          "Maun",
          "Makgadikgadi Salt Pans",
          "Nxai Pan National Park"
        ],
        "highlights": [
          "Quad biking expeditions across the endless horizon of dried prehistoric lakes",
          "Private walk with indigenous San trackers discovering ancient desert survival herbs",
          "Habituated meerkat colony encounters at dawn as they warm up in the desert sun"
        ]
      },
      {
        "id": "grand-botswana-odyssey",
        "title": "The Ultimate Delta, Linyanti & Victoria Falls",
        "duration": "12 Days / 11 Nights",
        "category": "Complete Ecosystem Safari & River Falls",
        "summary": "Seamlessly combine Okavango water camps, the elephant corridors of the private Linyanti concession, and the thunder of Victoria Falls.",
        "image": "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop",
        "badge": "BOTSWANA · FULLY CUSTOMISABLE",
        "route": [
          "Maun",
          "Okavango Delta",
          "Linyanti Enclave",
          "Victoria Falls"
        ],
        "highlights": [
          "Helicopter transfer with doors removed for breathtaking aerial photography",
          "Private night game drives in Linyanti searching for servals and aardvarks",
          "Private sundowner cruise on the upper Zambezi River above the falls"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-botswana",
        "title": "Best time to visit Botswana",
        "summary": "May to October for seasonal floodwaters; November to April for green season.",
        "details": [
          "From June through October (the dry winter season), floodwaters from Angola reach the Okavango Delta, creating crystal water channels while wildlife concentrates around permanent waterholes.",
          "November to April brings the green season, with dramatic zebra migrations in the Kalahari, lush landscapes, and newborn antelope calving."
        ]
      },
      {
        "id": "mokoro-experience",
        "title": "The art of the traditional Mokoro",
        "summary": "Silent water safari at eye level with nature.",
        "details": [
          "A mokoro is a traditional dugout canoe propelled by a poler standing at the stern using a long pole (ngashi). Gliding silently at water level allows you to approach painted reed frogs, pygmy geese, and drinking antelope without disturbance."
        ]
      },
      {
        "id": "private-aviation-botswana",
        "title": "Why fly-in safaris define Botswana",
        "summary": "Connecting remote island sanctuaries across roadless wilderness.",
        "details": [
          "Because the Delta has no road network, camps are accessed exclusively by light aircraft operating from Maun or Kasane. Every flight is a breathtaking scenic safari in itself."
        ]
      },
      {
        "id": "low-density-conservation",
        "title": "Botswana's high-value, low-density model",
        "summary": "Unmatched exclusivity in private African wilderness.",
        "details": [
          "Botswana pioneered the conservation strategy of keeping visitor numbers low by charging higher concession fees. As a result, you will rarely see another vehicle on game drives in private concessions."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "mombo-camp",
        "name": "Wilderness Mombo Camp",
        "location": "Chief's Island, Okavango Delta",
        "reviewScore": "9.9 · PREDATOR CAPITAL",
        "type": "Raised Stilted Wooden Suites",
        "image": "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=800&auto=format&fit=crop",
        "description": "Widely recognized as the predator capital of Africa, raised on wooden boardwalks over floodplains on Chief's Island with private plunge pools."
      },
      {
        "id": "vumbura-plains",
        "name": "Wilderness Vumbura Plains",
        "location": "Northern Okavango, Botswana",
        "reviewScore": "9.9 · CONTEMPORARY WATER CAMP",
        "type": "Modern Glass & Timber Pavilions",
        "image": "https://images.unsplash.com/photo-1584738766473-61c083514bf4?q=80&w=800&auto=format&fit=crop",
        "description": "Sunken outdoor lounge salas and private pools offering panoramic views across permanent floodwaters and dry woodland habitats."
      },
      {
        "id": "san-camp-kalahari",
        "name": "San Camp",
        "location": "Makgadikgadi Salt Pans, Botswana",
        "reviewScore": "9.8 · DESERT ROMANCE",
        "type": "White Canvas Pavilion Oasis",
        "image": "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop",
        "description": "Seven dramatic white canvas tents pitched amidst a cluster of desert palms on the edge of the vast white crusts of Makgadikgadi."
      },
      {
        "id": "chobe-game-lodge",
        "name": "Chobe Game Lodge",
        "location": "Chobe National Park, Botswana",
        "reviewScore": "9.7 · RIVERFRONT LUXURY",
        "type": "Moorish Architectural Lodge",
        "image": "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=800&auto=format&fit=crop",
        "description": "The only permanent luxury lodge situated inside Chobe National Park, featuring solar-powered electric safari boats and all-female guide team."
      }
    ],
    "faqs": [
      {
        "id": "faq-botswana-visa",
        "question": "Do I need a visa to enter Botswana?",
        "answer": "Travelers from the US, UK, EU, Canada, and Australia do not require a tourist visa for stays up to 90 days. A valid passport with at least six months validity is required."
      },
      {
        "id": "faq-botswana-safety",
        "question": "Is Botswana safe for travelers?",
        "answer": "Botswana is celebrated as one of the most politically stable and safest nations on the African continent. Safaris in private concessions are conducted with seasoned wilderness guides."
      },
      {
        "id": "faq-botswana-luggage",
        "question": "What are the luggage restrictions for light aircraft?",
        "answer": "Light aircraft transfers strictly enforce a 20 kg (44 lbs) maximum weight per guest in soft-sided bags without rigid frames or hard wheels. Daily complimentary laundry is included at all camps."
      },
      {
        "id": "faq-botswana-water-levels",
        "question": "Are water activities available all year round?",
        "answer": "Permanent deep-water camps offer boat and mokoro safaris year-round. In seasonal camps, water activities are highest between June and September when floodwaters peak."
      },
      {
        "id": "faq-botswana-tipping",
        "question": "What are the tipping recommendations?",
        "answer": "Tipping is customary for safari guides, trackers, and general camp staff. We provide clear gratuity guidelines in your personalized pre-departure dossier."
      },
      {
        "id": "faq-botswana-malaria",
        "question": "Is malaria present in the Okavango Delta?",
        "answer": "Yes, the Okavango is a malaria area. We recommend discussing prophylactic medications with your travel health clinic prior to departure."
      },
      {
        "id": "faq-botswana-best-combination",
        "question": "Can Botswana be combined with Victoria Falls or Cape Town?",
        "answer": "Yes, easily. Direct short flights connect the Okavango (Maun/Kasane) to Victoria Falls (Zambia/Zimbabwe) and Johannesburg or Cape Town in South Africa."
      },
      {
        "id": "faq-botswana-kids",
        "question": "What is the minimum age for safaris in Botswana?",
        "answer": "Many camps accept children aged 6 and above. For families with younger children, we reserve private safari vehicles to customize daily game drive durations."
      }
    ]
  },
  "namibia": {
    "id": "namibia",
    "name": "Namibia",
    "continentId": "africa",
    "continentName": "Africa",
    "title": "Expeditions to Namibia",
    "tagline": "Ancient Sossusvlei Dunes, Deadvlei Pans & Skeleton Coast",
    "leadParagraph": "Ascend the world's tallest apricot dunes at Sossusvlei at dawn, walk amongst 900-year-old dead camelthorn trees in Deadvlei, and fly low along the shipwrecks and seal colonies of the Skeleton Coast.",
    "extendedText": [
      "Namibia is an ethereal land of vast horizons and sculptural desert geology. The Namib Desert is considered the oldest desert on Earth, having remained arid for over 55 million years.",
      "With ELARA, you explore Namibia by private light aircraft (flying safari), staying in futuristic solar-powered luxury desert retreats, tracking desert-adapted black rhinos on foot in Damaraland, and stargazing beneath certified Dark Sky reserves."
    ],
    "coordinates": "24°44'S 15°17'E · NAMIB DESERT & SOSSUSVLEI",
    "collageImages": [
      {
        "url": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800&auto=format&fit=crop",
        "caption": "Sossusvlei Apricot Sand Dunes at Dawn",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?q=80&w=800&auto=format&fit=crop",
        "caption": "900-Year-Old Camelthorn Trees in Deadvlei Clay Pan",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=800&auto=format&fit=crop",
        "caption": "Where Roaring Sand Dunes Meet the Atlantic Ocean Surf",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=800&auto=format&fit=crop",
        "caption": "Damaraland Desert-Adapted Wildlife & Granite Inselbergs",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "namibia-flying-safari",
        "title": "Grand Flying Safari: Sossusvlei to Skeleton Coast",
        "duration": "10 Days / 9 Nights",
        "category": "Scenic Desert Aviation & Wild Coasts",
        "summary": "Private scenic aircraft flights between Sossusvlei dunes, the rugged desert elephant canyons of Damaraland, and the remote Skeleton Coast.",
        "image": "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800&auto=format&fit=crop",
        "badge": "NAMIBIA · FULLY CUSTOMISABLE",
        "route": [
          "Windhoek",
          "Sossusvlei",
          "Damaraland",
          "Skeleton Coast",
          "Etosha"
        ],
        "highlights": [
          "Private dawn entry to Sossusvlei before gate opening to climb Big Daddy",
          "Tracking desert-adapted black rhinos with Save the Rhino Trust rangers",
          "Low-level scenic flight over Skeleton Coast shipwrecks and seal colonies"
        ]
      },
      {
        "id": "damaraland-rhino-safari",
        "title": "Damaraland Rhino Conservation & Rock Art",
        "duration": "8 Days / 7 Nights",
        "category": "Ancient Geology & Rhino Tracking",
        "summary": "Focus on the red granite canyons of Damaraland, UNESCO ancient rock engravings at Twyfelfontein, and tracking desert-adapted lions.",
        "image": "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?q=80&w=800&auto=format&fit=crop",
        "badge": "NAMIBIA · FULLY CUSTOMISABLE",
        "route": [
          "Windhoek",
          "Erongo Mountains",
          "Twyfelfontein",
          "Desert Rhino Camp"
        ],
        "highlights": [
          "Private viewing of 6,000-year-old San rock petroglyphs at Twyfelfontein",
          "On-foot tracking of free-roaming desert rhinos with scientific researchers",
          "Dining on private granite outcrops under billions of desert stars"
        ]
      },
      {
        "id": "sossusvlei-namib-solitude",
        "title": "Sossusvlei & NamibRand Dark Sky Sanctuary",
        "duration": "7 Days / 6 Nights",
        "category": "Stargazing & Dune Formations",
        "summary": "An intimate desert retreat dedicated to dune climbing, hot air ballooning over apricot sands, and observatory stargazing.",
        "image": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
        "badge": "NAMIBIA · FULLY CUSTOMISABLE",
        "route": [
          "Windhoek",
          "Sossusvlei",
          "NamibRand Nature Reserve"
        ],
        "highlights": [
          "Private hot air balloon flight across the Namib Sand Sea with champagne breakfast",
          "Stargazing with resident astronomers in an International Dark Sky Reserve",
          "Exclusive fat-tire e-bike excursions across ancient red sand dunes"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-namibia",
        "title": "Best time to visit Namibia",
        "summary": "May to October brings clear skies and crisp desert nights.",
        "details": [
          "Namibia is a year-round destination with over 300 days of sunshine annually. The winter dry season (May to October) brings comfortable daytime temperatures (20°C to 25°C) and prime wildlife viewing at Etosha waterholes.",
          "Summer (December to March) can be hot in the desert, but afternoon rain showers bring desert flowers and dramatic cloud formations."
        ]
      },
      {
        "id": "climbing-sossusvlei",
        "title": "Ascending Dune 45 and Big Daddy",
        "summary": "Dawn light on the highest dunes in the world.",
        "details": [
          "Rising over 325 meters above the valley floor, Big Daddy towers over the stark white clay pan of Deadvlei. Climbing the ridge at dawn offers a mesmerizing interplay of apricot curves and sharp morning shadows."
        ]
      },
      {
        "id": "desert-adapted-wildlife",
        "title": "Desert-adapted elephants and rhinos",
        "summary": "Remarkable survival adaptations in arid riverbeds.",
        "details": [
          "Namibia is home to elephants that have evolved broader footpads and can travel over 60 kilometers without drinking water, digging deep wells in dry ephemeral riverbeds with their trunks."
        ]
      },
      {
        "id": "dark-sky-reserve",
        "title": "NamibRand International Dark Sky Reserve",
        "summary": "One of the darkest and purest night skies on Earth.",
        "details": [
          "NamibRand was named Africa's first International Dark Sky Reserve. Free from all light pollution, the Milky Way arches across the sky with jaw-dropping clarity, revealing distant galaxies through telescopes."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "sossusvlei-desert-lodge",
        "name": "andBeyond Sossusvlei Desert Lodge",
        "location": "NamibRand Nature Reserve, Namibia",
        "reviewScore": "9.9 · DESERT RETREAT",
        "type": "Glass & Stone Sustainable Villa",
        "image": "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=800&auto=format&fit=crop",
        "description": "Ten glass-fronted stone villas built into desert mountains featuring private plunge pools, retractable glass skylights above the bed for stargazing, and an astronomical observatory."
      },
      {
        "id": "shipwreck-lodge",
        "name": "Shipwreck Lodge",
        "location": "Skeleton Coast National Park",
        "reviewScore": "9.8 · ICONIC DESIGN",
        "type": "Architectural Shipwreck Cabin",
        "image": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop",
        "description": "Designed to resemble the historic shipwrecks lining the wild Skeleton Coast, nestled between towering dunes and the Atlantic surf."
      },
      {
        "id": "hoanib-skeleton-coast",
        "name": "Wilderness Hoanib Skeleton Coast Camp",
        "location": "Kaokoveld, Namibia",
        "reviewScore": "9.9 · VALLEY RETREAT",
        "type": "Solar-Powered Canvas Pavilions",
        "image": "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800&auto=format&fit=crop",
        "description": "Situated along a dry river valley where desert-adapted elephants roam, featuring cutting-edge solar power and direct light aircraft access to the coast."
      },
      {
        "id": "habitas-namibia",
        "name": "Habitas Namibia",
        "location": "Windhoek Private Concession",
        "reviewScore": "9.7 · WELLNESS SAFARI",
        "type": "Hilltop Safari Suite",
        "image": "https://images.unsplash.com/photo-1560624052-449f5ddf0c31?q=80&w=800&auto=format&fit=crop",
        "description": "A 50,000-hectare private wildlife reserve just 45 minutes from Windhoek, focusing on holistic sound healing, culinary wellness, and white rhino tracking."
      }
    ],
    "faqs": [
      {
        "id": "faq-namibia-visa",
        "question": "Do I need a visa to visit Namibia?",
        "answer": "Travelers from major Western countries (US, UK, EU, Canada) currently receive a free 90-day tourist entry on arrival. ELARA will verify current entry regulations for your passport."
      },
      {
        "id": "faq-namibia-roads",
        "question": "Is it better to fly or drive in Namibia?",
        "answer": "Namibia is vast. While driving is picturesque, a private flying safari (light aircraft) turns 8-hour gravel road transfers into 1-hour scenic flights, maximizing your time at the destinations."
      },
      {
        "id": "faq-namibia-temperatures",
        "question": "How cold does it get in the desert at night?",
        "answer": "In the winter months (June to August), daytime temperatures are a pleasant 22°C, but night temperatures can occasionally drop to freezing (0°C). Our luxury lodges feature fireplace heating and electric blankets."
      },
      {
        "id": "faq-namibia-currency",
        "question": "What currency is used in Namibia?",
        "answer": "The Namibian Dollar (NAD) is pegged 1:1 with the South African Rand (ZAR). Both currencies are accepted interchangeably across the country."
      },
      {
        "id": "faq-namibia-water",
        "question": "Is tap water safe to drink in Namibia?",
        "answer": "Tap water is clean and potable in major towns, but luxury lodges provide pure reverse-osmosis filtered water in reusable glass decanters throughout your stay."
      },
      {
        "id": "faq-namibia-photography",
        "question": "What camera gear is recommended for the desert?",
        "answer": "A wide-angle lens (16-35mm) is incredible for dunes and night starscapes, while a telephoto zoom (100-400mm) is ideal for wildlife. A dust-tight camera bag is essential for sand protection."
      },
      {
        "id": "faq-namibia-combine",
        "question": "Can Namibia be combined with South Africa or Botswana?",
        "answer": "Yes! Regular direct flights connect Windhoek with Johannesburg, Cape Town, and Maun (Botswana), making multi-country itineraries very simple."
      },
      {
        "id": "faq-namibia-safety",
        "question": "Is Namibia safe for international travelers?",
        "answer": "Namibia has one of Africa's lowest crime rates, solid road and air infrastructure, and sparsely populated regions suited to self-drive or guided overland routes."
      }
    ]
  },
  "uganda": {
    "id": "uganda",
    "name": "Uganda",
    "continentId": "africa",
    "continentName": "Africa",
    "title": "Expeditions to Uganda",
    "tagline": "Bwindi Mountain Gorillas, Rwenzori Peaks & Source of the Nile",
    "leadParagraph": "Step into the ancient misty cloud forests of Bwindi for an intimate encounter with endangered mountain gorilla families, track chimpanzees in Kibale, and cruise the historic Source of the Nile.",
    "extendedText": [
      "Known as the 'Pearl of Africa', Uganda is where the lush tropical rainforests of Central Africa meet the sweeping savannas of East Africa. Over half the world's remaining wild mountain gorillas reside along its mist-draped volcanic slopes.",
      "With ELARA, you secure premium gorilla habituation permits that grant extended hours with gorilla families alongside chief conservation scientists. Stay in secluded eco-luxury lodges nestled in virgin canopy with private butler service."
    ],
    "coordinates": "01°04'S 29°39'E · BWINDI IMPENETRABLE MIST FOREST",
    "collageImages": [
      {
        "url": "https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?q=80&w=800&auto=format&fit=crop",
        "caption": "Misty Ancient Cloud Forest Canopy, Bwindi Impenetrable",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=800&auto=format&fit=crop",
        "caption": "Glaciated Peaks of the Rwenzori Mountains of the Moon",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=800&auto=format&fit=crop",
        "caption": "Savanna Waterways of Queen Elizabeth National Park",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?q=80&w=800&auto=format&fit=crop",
        "caption": "Tree-Climbing Lions of the Ishasha Sector",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "bwindi-gorilla-safari",
        "title": "Bwindi Mountain Gorillas & Cloud Forest Lodges",
        "duration": "8 Days / 7 Nights",
        "category": "Primate Tracking & Rainforest Ecology",
        "summary": "Private flight from Entebbe directly to Kihihi airstrip, tracking mountain gorillas in Bwindi, and chimpanzee habituation walks in Kibale Forest.",
        "image": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
        "badge": "UGANDA · FULLY CUSTOMISABLE",
        "route": [
          "Entebbe",
          "Kibale Forest",
          "Bwindi Impenetrable",
          "Lake Bunyonyi"
        ],
        "highlights": [
          "Private guided gorilla trek with head Uganda Wildlife Authority rangers",
          "Canopy-level chimpanzee tracking in the dense rainforest of Kibale",
          "Private boat cruise across emerald Lake Bunyonyi with visits to island schools"
        ]
      },
      {
        "id": "uganda-primate-savanna",
        "title": "Primates, Savannah & The Murchison Falls",
        "duration": "10 Days / 9 Nights",
        "category": "Complete Wildlife & River Safaris",
        "summary": "Witness the Nile explode through a 7-meter rock gorge at Murchison Falls, track tree-climbing lions in Ishasha, and trek to mountain gorillas.",
        "image": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
        "badge": "UGANDA · FULLY CUSTOMISABLE",
        "route": [
          "Entebbe",
          "Murchison Falls",
          "Queen Elizabeth",
          "Bwindi Forest"
        ],
        "highlights": [
          "Private boat cruise to the base of Murchison Falls with rare shoebill stork sightings",
          "Tracking tree-climbing lions resting on giant fig tree branches in Ishasha",
          "Gorilla habituation permit experience spending 4 hours with wild researchers"
        ]
      },
      {
        "id": "rwenzori-mountains-expedition",
        "title": "Mountains of the Moon & Crater Lakes",
        "duration": "9 Days / 8 Nights",
        "category": "Alpine Botany & Ancient Calderas",
        "summary": "Explore the prehistoric giant lobelias and heather forests of the Rwenzori mountain range, staying in eco-villas overlooking crater lakes.",
        "image": "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
        "badge": "UGANDA · FULLY CUSTOMISABLE",
        "route": [
          "Entebbe",
          "Fort Portal",
          "Rwenzori Foothills",
          "Bwindi"
        ],
        "highlights": [
          "Day hiking into the alpine zone of the Rwenzori Mountains with local guides",
          "Walking around volcanic crater rim lakes surrounded by organic tea estates",
          "Meeting traditional herbalists and Batwa elder forest custodians"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-uganda",
        "title": "Best time to visit Uganda",
        "summary": "December to February and June to August offer drier forest trails.",
        "details": [
          "Gorilla tracking takes place year-round, but the two dry seasons (December to February and June to August) provide less muddy forest terrain and clearer mountain vistas.",
          "Even in dry seasons, brief afternoon showers can occur in the tropical rainforest, keeping the landscape lush and verdant."
        ]
      },
      {
        "id": "gorilla-permits",
        "title": "Gorilla permits & conservation",
        "summary": "Strictly limited permits supporting habitat protection.",
        "details": [
          "To protect the gorillas from human stress and disease, only 8 visitors are permitted to visit each habituated family per day for a strictly observed one-hour encounter.",
          "Permit fees directly fund the round-the-clock veterinary care and armed anti-poaching patrols that have allowed mountain gorilla populations to recover above 1,000 individuals."
        ]
      },
      {
        "id": "gorilla-trekking-fitness",
        "title": "Physical preparation for the forest trek",
        "summary": "Trekking through tangled vegetation and steep mountain slopes.",
        "details": [
          "Trekking can take anywhere from 1.5 to 6 hours depending on where the gorilla family is foraging. We provide private porters to carry daypacks and assist across uneven forest roots.",
          "Sturdy broken-in hiking boots with ankle support and lightweight garden gloves are highly recommended."
        ]
      },
      {
        "id": "primate-health-protocol",
        "title": "Primate health and etiquette guidelines",
        "summary": "Protecting gorillas from human respiratory viruses.",
        "details": [
          "Because humans and gorillas share approximately 98% DNA, guests must maintain a respectful 7-meter distance and wear clean surgical face masks while in the presence of the family."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "sanctuary-gorilla-forest-camp",
        "name": "Sanctuary Gorilla Forest Camp",
        "location": "Bwindi Impenetrable National Park",
        "reviewScore": "9.9 · INSIDE THE PARK",
        "type": "Luxury Rainforest Tented Suite",
        "image": "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=800&auto=format&fit=crop",
        "description": "One of the only luxury camps located inside the national park boundary, where wild gorilla families frequently wander through the camp lawns."
      },
      {
        "id": "clouds-mountain-gorilla-lodge",
        "name": "Clouds Mountain Gorilla Lodge",
        "location": "Nkuringo, Bwindi, Uganda",
        "reviewScore": "9.8 · VOLCANO VIEWS",
        "type": "High-Altitude Volcanic Stone Cottages",
        "image": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop",
        "description": "Over 2,000 meters above sea level, offering sweeping panoramic views of the Virunga Volcano chain, featuring wood fires and local handwoven textiles."
      },
      {
        "id": "kyambura-gorge-lodge",
        "name": "Volcanoes Kyambura Gorge Lodge",
        "location": "Queen Elizabeth National Park",
        "reviewScore": "9.8 · COFFEE ESTATE SANCTUARY",
        "type": "Eco Bandas on the Gorge",
        "image": "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop",
        "description": "A former historic coffee storehouse transformed into luxury bandas overlooking the sunken tropical rainforest of Kyambura Gorge, home to wild chimps."
      },
      {
        "id": "chobe-safari-uganda",
        "name": "Nile Safari Lodge",
        "location": "Murchison Falls National Park",
        "reviewScore": "9.7 · RIVERSIDE RETREAT",
        "type": "Wooden River Cottages",
        "image": "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=800&auto=format&fit=crop",
        "description": "Perched on the southern bank of the River Nile with private outdoor daybeds and open plunge pools overlooking elephants grazing on the opposite shore."
      }
    ],
    "faqs": [
      {
        "id": "faq-uganda-visa",
        "question": "How do I obtain a visa for Uganda?",
        "answer": "Visitors must apply for an electronic tourist visa via the official Uganda e-Visa portal prior to boarding their flight. Alternatively, the East Africa Tourist Visa covers Uganda, Kenya, and Rwanda simultaneously."
      },
      {
        "id": "faq-uganda-yellow-fever",
        "question": "Is Yellow Fever vaccination mandatory?",
        "answer": "Yes, Uganda requires proof of Yellow Fever vaccination (Yellow Card certificate) for all incoming international passengers regardless of departure country."
      },
      {
        "id": "faq-uganda-permit-advance",
        "question": "How far in advance should I book gorilla permits?",
        "answer": "Because gorilla permits are strictly capped per day, we strongly recommend booking at least 6 to 10 months in advance, particularly for travel between June and August."
      },
      {
        "id": "faq-uganda-minimum-age",
        "question": "What is the minimum age for gorilla tracking?",
        "answer": "The minimum age set by the Uganda Wildlife Authority is 15 years old. For younger family members, luxury lodges arrange nature walks and community craft ateliers."
      },
      {
        "id": "faq-uganda-flights",
        "question": "How do we travel from Entebbe to Bwindi?",
        "answer": "Rather than a 9-hour bumpy overland drive, we book scheduled or private chartered bush flights from Entebbe Airport to Kihihi or Kisoro airstrips (approx. 1 hour 15 mins)."
      },
      {
        "id": "faq-uganda-currency",
        "question": "What currency is used in Uganda?",
        "answer": "The Ugandan Shilling (UGX) is the local currency. US Dollars (crisp bills issued 2013 or newer) are accepted across all luxury lodges and safari establishments."
      },
      {
        "id": "faq-uganda-rainforest-gear",
        "question": "What specific clothing should I pack for the jungle?",
        "answer": "Long waterproof hiking trousers, long-sleeve moisture-wicking shirts, high wool hiking socks (to tuck pants into), garden gloves, a lightweight waterproof rain jacket, and sturdy ankle boots."
      },
      {
        "id": "faq-uganda-combine",
        "question": "Can Uganda be combined with Kenya or Tanzania?",
        "answer": "Yes! Daily non-stop flights connect Entebbe with Nairobi (Kenya) and Kilimanjaro (Tanzania), making it effortless to combine gorilla tracking with a Great Migration safari."
      }
    ]
  },
  "zimbabwe": {
    "id": "zimbabwe",
    "name": "Zimbabwe",
    "continentId": "africa",
    "continentName": "Africa",
    "title": "Expeditions to Zimbabwe",
    "tagline": "Victoria Falls, Mana Pools Zambezi & Great Stone Citadels",
    "leadParagraph": "Feel the mist of Victoria Falls — Mosi-oa-Tunya, 'The Smoke That Thunders' — canoe silently along the wild Zambezi floodplains in Mana Pools, and explore the medieval stone acropolis of Great Zimbabwe.",
    "extendedText": [
      "Zimbabwe is celebrated as having the highest standard of professional safari guiding on the African continent. Here, walking safaris are an art form practiced with unmatched ecological expertise.",
      "From the thundering cataract of Victoria Falls where the Zambezi River plummets into the Batoka Gorge, to the colossal granite dry-stone ruins of Great Zimbabwe that gave the nation its name, ELARA unlocks access to private concessions with luxury tented camps along wild rivers."
    ],
    "coordinates": "17°55'S 25°51'E · VICTORIA FALLS & LOWER ZAMBEZI",
    "collageImages": [
      {
        "url": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
        "caption": "Victoria Falls 'The Smoke That Thunders' at Peak Flow",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800&auto=format&fit=crop",
        "caption": "Mana Pools Ancient Albida Forest along the Zambezi",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop",
        "caption": "11th-Century Granite Stone Acropolis of Great Zimbabwe",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?q=80&w=800&auto=format&fit=crop",
        "caption": "Huge Elephant Herds at Twilight Waterholes, Hwange",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "victoria-falls-hwange-mana",
        "title": "Victoria Falls, Hwange Elephants & Mana Pools",
        "duration": "10 Days / 9 Nights",
        "category": "Iconic Falls & Walking Safaris",
        "summary": "Experience the sheer power of Victoria Falls, track super-herds of elephants in Hwange, and canoe the legendary wilderness of Mana Pools.",
        "image": "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=800&auto=format&fit=crop",
        "badge": "ZIMBABWE · FULLY CUSTOMISABLE",
        "route": [
          "Victoria Falls",
          "Hwange National Park",
          "Mana Pools National Park"
        ],
        "highlights": [
          "Private helicopter flight of angels hovering over the full width of Victoria Falls",
          "Private walking safari in Mana Pools tracking bull elephants standing on hind legs",
          "Open-air underground hide photography beside active Hwange waterholes"
        ]
      },
      {
        "id": "great-zimbabwe-malilangwe",
        "title": "Medieval Stone Empires & Malilangwe Rhino Sanctuary",
        "duration": "9 Days / 8 Nights",
        "category": "Ancient Archaeology & Rhino Conservation",
        "summary": "Explore the 11th-century dry-stone royal citadel of Great Zimbabwe with master archaeologists before flying to the private Singita Pamushana reserve.",
        "image": "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=800&auto=format&fit=crop",
        "badge": "ZIMBABWE · FULLY CUSTOMISABLE",
        "route": [
          "Harare",
          "Great Zimbabwe Monument",
          "Malilangwe Wildlife Reserve"
        ],
        "highlights": [
          "Private architectural analysis of the Great Enclosure's unmortared granite walls",
          "Exclusive rock art excursions to San painted caves dating back 2,000 years",
          "Sunset catamaran cruise across the private Malilangwe dam"
        ]
      },
      {
        "id": "zambezi-river-expedition",
        "title": "The Wild Zambezi: Canoeing & Luxury River Camps",
        "duration": "8 Days / 7 Nights",
        "category": "River Wilderness & Bushcraft",
        "summary": "Follow the lower Zambezi River by private expedition boat, on-foot tracking through winter-thorn forests, and staying in luxury safari suites.",
        "image": "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?q=80&w=800&auto=format&fit=crop",
        "badge": "ZIMBABWE · FULLY CUSTOMISABLE",
        "route": [
          "Victoria Falls",
          "Lower Zambezi National Park",
          "Mana Pools"
        ],
        "highlights": [
          "Private tigerfish catch-and-release fishing with river captains",
          "Gourmet sandbank picnics prepared on wild mid-river islands",
          "Sleepout on star beds elevated beneath the southern night sky"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-zimbabwe",
        "title": "Best time to visit Zimbabwe",
        "summary": "May to October for dry season safaris; February to May for peak Victoria Falls flow.",
        "details": [
          "For wildlife in Hwange and Mana Pools, July to October is prime, as animals gather by the thousands around permanent water sources.",
          "Victoria Falls reaches peak spray and water volume between February and May following summer rains in the upper Zambezi catchment."
        ]
      },
      {
        "id": "guiding-standard-zimbabwe",
        "title": "Africa's highest guiding standards",
        "summary": "Rigorous 5-year apprenticeship for professional walking guides.",
        "details": [
          "Zimbabwe's guide certification process is world-renowned. Licensed professional guides must master rifle ballistics, botany, tracking, birding, and human psychology, making walking safaris in Zimbabwe the safest and most enriching on Earth."
        ]
      },
      {
        "id": "great-zimbabwe-history",
        "title": "The stone legacy of Great Zimbabwe",
        "summary": "The royal medieval city that gave the nation its name.",
        "details": [
          "Constructed between the 11th and 15th centuries, Great Zimbabwe was the capital of the Kingdom of Zimbabwe. Its massive curved stone walls were assembled without mortar, showcasing sophisticated structural engineering."
        ]
      },
      {
        "id": "vic-falls-activities",
        "title": "Experiencing Victoria Falls without the crowds",
        "summary": "Private access and aerial vantage points.",
        "details": [
          "We arrange early-morning private entrances to the falls before daytime day-trippers arrive, as well as private sunset boat charters on the upper Zambezi away from commercial cruises."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "singita-pamushana",
        "name": "Singita Pamushana Lodge",
        "location": "Malilangwe Wildlife Reserve, Zimbabwe",
        "reviewScore": "9.9 · CASTLE IN THE CLIFFS",
        "type": "Organic Stone Villa Sanctuary",
        "image": "https://images.unsplash.com/photo-1515263487990-61b07816b324?q=80&w=800&auto=format&fit=crop",
        "description": "Perched high on a sandstone ridge overlooking the Malilangwe Dam, inspired by the architecture of Great Zimbabwe with private plunge pools and wine cellars."
      },
      {
        "id": "victoria-falls-hotel",
        "name": "The Victoria Falls Hotel",
        "location": "Victoria Falls, Zimbabwe",
        "reviewScore": "9.8 · HISTORIC EDWARDIAN",
        "type": "Grand Historic Colonial Hotel",
        "image": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop",
        "description": "Established in 1904, known affectionately as 'The Grand Old Lady of the Falls', featuring direct private walking paths to the Victoria Falls gorge."
      },
      {
        "id": "chikwenya-camp",
        "name": "Wilderness Chikwenya",
        "location": "Mana Pools National Park, Zimbabwe",
        "reviewScore": "9.8 · FLOODPLAIN RETREAT",
        "type": "Canvas Tented Suite on Stilts",
        "image": "https://images.unsplash.com/photo-1534430480872-3498386e7856?q=80&w=800&auto=format&fit=crop",
        "description": "Set on the eastern boundary of Mana Pools, overlooking the Zambezi River with open outdoor showers and private wood decks positioned beneath wild albida trees."
      },
      {
        "id": "somalisa-camp",
        "name": "African Bush Camps Somalisa",
        "location": "Hwange National Park, Zimbabwe",
        "reviewScore": "9.8 · ELEPHANT POOL",
        "type": "Sailcloth Safari Tents",
        "image": "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=800&auto=format&fit=crop",
        "description": "World-famous for its elephant pool positioned right on the edge of the guest deck, where elephant herds drink peacefully just feet away from guests."
      }
    ],
    "faqs": [
      {
        "id": "faq-zimbabwe-visa",
        "question": "Do I need a visa to visit Zimbabwe?",
        "answer": "Most international travelers can obtain a visa on arrival at Victoria Falls or Harare airports, or apply for the KAZA UniVisa covering both Zimbabwe and Zambia seamlessly."
      },
      {
        "id": "faq-zimbabwe-currency",
        "question": "What currency should I use in Zimbabwe?",
        "answer": "The US Dollar (USD) is universally accepted and preferred across all safari camps, hotels, national park gates, and restaurants."
      },
      {
        "id": "faq-zimbabwe-walking-safe",
        "question": "Are walking safaris safe in Zimbabwe?",
        "answer": "Yes. Zimbabwe's professional safari guides undergo some of the world's most demanding exams in dangerous game tracking, ballistics, and animal behavior."
      },
      {
        "id": "faq-zimbabwe-falls-spray",
        "question": "Will I get wet when visiting Victoria Falls?",
        "answer": "During high water flow (February to June), the spray from the falls is immense and creates torrential localized rainfall. We provide waterproof ponchos and camera protection sleeves."
      },
      {
        "id": "faq-zimbabwe-malaria",
        "question": "Is malaria medication necessary?",
        "answer": "Yes, malaria precautions are recommended throughout Zimbabwe, particularly along the Zambezi River and in Hwange. Discuss options with your travel medicine physician."
      },
      {
        "id": "faq-zimbabwe-combine",
        "question": "Can Zimbabwe be combined with Botswana or South Africa?",
        "answer": "Easily! Victoria Falls is just a 1-hour road transfer from Botswana's Chobe National Park and has daily non-stop flights to Johannesburg and Cape Town."
      },
      {
        "id": "faq-zimbabwe-water-level",
        "question": "Does Victoria Falls dry up completely?",
        "answer": "The main falls on the Zimbabwean side flow year-round, unlike the Zambian side which can become dry in November. Zimbabwe maintains consistent water volume even in dry months."
      },
      {
        "id": "faq-zimbabwe-tipping",
        "question": "What are the tipping norms in Zimbabwe?",
        "answer": "Tipping in US Dollars cash is standard practice and deeply appreciated by guides, trackers, and camp staff for their exceptional dedication."
      }
    ]
  }
};
