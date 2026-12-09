import type { CountryData } from "./types";

export const ASIA_COUNTRIES: Record<string, CountryData> = {
  "india": {
    "id": "india",
    "name": "India",
    "continentId": "asia",
    "continentName": "Asia",
    "title": "Expeditions to India",
    "tagline": "Mughal Palaces, Sacred River Ghats & Princely Forts",
    "leadParagraph": "No single expedition to India can capture it completely — it's not one country, really, but dozens. Slow down, look past the big sights, and stay curious. You'll likely be planning your return before you've even left.",
    "extendedText": [
      "Beyond the monumental marble façades lies an older, quieter subcontinent: the incense-heavy courtyards of medieval havelis, the twilight aarti ceremonies on the sacred ghats of Varanasi, and spice plantations that have supplied world trade routes for two thousand years.",
      "With ELARA, your passage is private, unhurried, and deeply rooted in living memory. Travel with royal custodians, national living masters, and resident historians who unlock palace archives kept closed to casual travelers."
    ],
    "coordinates": "27°10'N 78°02'E · MUGHAL CORRIDOR & SACRED GANGES",
    "collageImages": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/1280px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
        "caption": "Hawa Mahal Palace of Winds with 953 Filigreed Jharokhas, Jaipur",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800&auto=format&fit=crop",
        "caption": "Taj Mahal Symmetrical Marble Dome & Reflection Pool, Agra",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "/images/destinations/kerala_backwater_resort.jpg",
        "caption": "Tranquil Backwater Lagoons Shaded by Palms, Kerala",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "/images/destinations/ganges_aarti.jpg",
        "caption": "Evening Sacred Riverfront Lamps & Chanting, Varanasi",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "architecturalHighlights": [
      {
        "id": "raigad-fort-maharashtra",
        "name": "Raigad Fort Mountain Capital",
        "region": "Mahad, Maharashtra",
        "eraOrGeography": "Maratha Empire · 1674 CE",
        "image": "/images/destinations/maratha_landmark_raigad.jpg",
        "description": "The impregnable royal capital of Chhatrapati Shivaji Maharaj, crowned high in the Sahyadri mountains with sheer cliff bastions, the royal court (Raj Sabha), and the monumental Nagarkhana stone gateway.",
        "signaturePrivilege": "Early-morning ascent along the Sahyadri ridge, exploring the historic coronation durbar and hilltop fortifications."
      },
      {
        "id": "taj-mahal-agra",
        "name": "Taj Mahal Mausoleum",
        "region": "Agra, Uttar Pradesh",
        "eraOrGeography": "Mughal Imperial Antiquity · 1632 CE",
        "image": "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
        "description": "The pinnacle of Mughal architectural genius, commissioned by Emperor Shah Jahan in pure white Makrana marble with intricate floral pietra dura inlay.",
        "signaturePrivilege": "Sunrise views across the Yamuna river and architectural heritage walks through Agra and Delhi."
      },
      {
        "id": "amber-fort-jaipur",
        "name": "Amber Fort & Palace Citadel",
        "region": "Jaipur, Rajasthan",
        "eraOrGeography": "Rajput Kachwaha Dynasty · 1592 CE",
        "image": "/images/destinations/rajasthan_landmark_amber.jpg",
        "description": "Massive honey-gold sandstone battlements and ramparts guarding royal apartments, mirror-inlaid courtyards, and lush Mughal-style charbagh gardens.",
        "signaturePrivilege": "Evening architectural walk through Amber Fort's Sheesh Mahal and Jaipur's historic courtyards."
      },
      {
        "id": "chand-baori-stepwell",
        "name": "Chand Baori Geometric Stepwell",
        "region": "Abhaneri, Rajasthan",
        "eraOrGeography": "Nikumbha Dynasty · 800 CE",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Chand_Baori_perspective_panorama_%28July_2022%29.jpg/1280px-Chand_Baori_perspective_panorama_%28July_2022%29.jpg",
        "description": "A subterranean architectural marvel of 3,500 narrow, geometrically symmetrical stone steps descending thirteen stories into ancient cool waters.",
        "signaturePrivilege": "Early morning access before visitors arrive, accompanied by an epigraphist and historical stone conservator."
      },
      {
        "id": "city-palace-udaipur",
        "name": "City Palace of Mewar",
        "region": "Udaipur, Rajasthan",
        "eraOrGeography": "Mewar Royal Dynasty · 1559 CE",
        "image": "/images/destinations/rajasthan_landmark_udaipur.jpg",
        "description": "A monumental granite and marble fortress-palace overlooking Lake Pichola, featuring cupolas, jharokha balconies, and inlaid peacock mosaics.",
        "signaturePrivilege": "Private solar boat cruise to Jagmandir Island and an audience with royal palace conservators."
      }
    ],
    "landscapeHighlights": [
      {
        "id": "kerala-silent-backwaters",
        "name": "Silent Palm-Lined Backwaters",
        "region": "Alleppey & Kumarakom, Kerala",
        "eraOrGeography": "Brackish Lagoon & Canal Ecosystem",
        "image": "/images/destinations/kerala_munnar_tea.jpg",
        "description": "Over 900 kilometers of serene water mazes, paddy terraces, and lotus waterways fringed by towering coconut canopies and fishing hamlets.",
        "signaturePrivilege": "Handcrafted teak kettuvallam houseboat route through quiet secondary backwater canals."
      },
      {
        "id": "thar-desert-dunes",
        "name": "Golden Thar Sand Dunes",
        "region": "Jaisalmer, Rajasthan",
        "eraOrGeography": "Great Indian Desert Biosphere",
        "image": "/images/destinations/rajasthan_thar_dunes.jpg",
        "description": "Vast wind-sculpted golden sand dunes stretching toward the horizon, traditional camel caravans, and pristine starlit celestial night skies.",
        "signaturePrivilege": "Private luxury tented encampment pitched in secluded dunes with Rajasthani folk master vocalists under the Milky Way."
      },
      {
        "id": "ranthambore-tiger-wilderness",
        "name": "Royal Bengal Tiger Wilderness",
        "region": "Ranthambore, Rajasthan",
        "eraOrGeography": "Dry Deciduous Forest & Aravalli Ridges",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Bengal_tiger_in_Sanjay_Dubri_Tiger_Reserve_December_2024_by_Tisha_Mukherjee_11.jpg/1280px-Bengal_tiger_in_Sanjay_Dubri_Tiger_Reserve_December_2024_by_Tisha_Mukherjee_11.jpg",
        "description": "One of the world's most dramatic big-cat habitats, where wild Bengal tigers prowl amidst ancient lake ruins, chhatris, and fortress bluffs.",
        "signaturePrivilege": "Private bespoke 4x4 safari cruiser with dedicated senior naturalists tracking apex predators across prime zones."
      },
      {
        "id": "varanasi-sacred-ganges",
        "name": "Sacred Ghats of the Ganges",
        "region": "Varanasi, Uttar Pradesh",
        "eraOrGeography": "Sacred River Corridor · 3000-Year Living Tradition",
        "image": "/images/destinations/ganges_landmark_khajuraho.jpg",
        "description": "Eighty-four sacred stone river ghats where life, devotion, and centuries-old morning rituals unfold along the shimmering holy river at dawn.",
        "signaturePrivilege": "Private wooden bajra boat glide at daybreak with a resident Vedic scholar for quiet chanting and floating lamp ceremonies."
      }
    ],
    "mapData": {
      "center": [22.5937, 78.9629],
      "zoom": 5,
      "weLove": "From the majestic palaces of Rajasthan and the heroic Sahyadri fortresses of the Maratha Empire to the tranquil backwaters of Kerala, India offers an unforgettable blend of culture, wildlife, and royal contemplation.",
      "keyLocations": [
        "Delhi",
        "Agra",
        "Jaipur",
        "Varanasi",
        "Ranthambore National Park",
        "Mumbai",
        "Raigad Fort",
        "Kerala",
        "Goa",
        "Ladakh",
        "Rishikesh"
      ],
      "keyExperiences": "Exploring the Taj Mahal at sunrise, private morning ascent to Raigad Fort, tiger safaris in Ranthambore, houseboat cruises in Kerala, camel treks in the Thar Desert, and evening aarti ceremonies on the sacred Varanasi ghats.",
      "markers": [
        { "name": "Delhi", "lat": 28.6139, "lng": 77.2090, "desc": "Imperial capital & Mughal monuments" },
        { "name": "Agra", "lat": 27.1767, "lng": 78.0081, "desc": "Home of the Taj Mahal & Agra Fort" },
        { "name": "Jaipur", "lat": 26.9124, "lng": 75.7873, "desc": "Pink City, Amber Fort & Hawa Mahal" },
        { "name": "Udaipur", "lat": 24.5854, "lng": 73.7125, "desc": "Lake Pichola & City Palace of Mewar" },
        { "name": "Varanasi", "lat": 25.3176, "lng": 82.9739, "desc": "Sacred Ganges ghats & dawn prayer boats" },
        { "name": "Ranthambore", "lat": 26.0173, "lng": 76.5026, "desc": "Royal Bengal tiger sanctuary & ancient ruins" },
        { "name": "Raigad Fort", "lat": 18.2346, "lng": 73.4414, "desc": "Mountain capital of Chhatrapati Shivaji Maharaj" },
        { "name": "Mumbai", "lat": 18.9220, "lng": 72.8347, "desc": "Gateway of India & colonial Victorian Gothic" },
        { "name": "Kerala Backwaters", "lat": 9.4981, "lng": 76.3388, "desc": "Silent canals & private luxury houseboats" },
        { "name": "Munnar", "lat": 10.0889, "lng": 77.0595, "desc": "Western Ghats tea plantations & misty hills" }
      ]
    },
    "regionalCorridors": [
      {
        "id": "maratha-deccan-corridor",
        "name": "The Maratha Citadels & Deccan Heritage",
        "subtitle": "Mountain Fortresses, Peshwa Havelis & Rock-Cut Sanctuaries",
        "tagline": "Mumbai · Raigad · Pune · Aurangabad · Ellora Caves",
        "duration": "11 to 13 Days",
        "image": "/images/destinations/maratha_landmark_raigad.jpg",
        "destinations": ["Raigad Mountain Citadel", "Shaniwar Wada Pune", "Ellora Kailasa Temple", "Sinhagad Valley"],
        "vibe": "Heroic Maratha military fortitude, misty Sahyadri mountain ghats, and UNESCO basalt rock-cut monolithic wonders."
      },
      {
        "id": "royal-rajasthan-corridor",
        "name": "The Royal Rajasthan & Golden Triangle",
        "subtitle": "Imperial Bastions, Desert Fortresses & Palaces",
        "tagline": "Delhi · Agra · Jaipur · Jodhpur · Udaipur",
        "duration": "14 to 16 Days",
        "image": "/images/destinations/rajasthan_landmark_udaipur.jpg",
        "destinations": ["Agra Taj Mahal", "Jaipur Pink City", "Jodhpur Blue Fort", "Udaipur Lake Pichola"],
        "vibe": "Rajput chivalry, grand Mughal monuments, and staying in restored royal palace suites."
      },
      {
        "id": "tropical-malabar-corridor",
        "name": "Tropical Malabar & The Spice Coast",
        "subtitle": "Colonial Trading Ports, Houseboats & Tea Trails",
        "tagline": "Cochin · Alleppey · Kumarakom · Munnar Hills",
        "duration": "10 to 12 Days",
        "image": "/images/destinations/kerala_chinese_nets.jpg",
        "destinations": ["Fort Kochi Jewish Town", "Alleppey Canals", "Vembanad Lake", "Western Ghats Tea Estates"],
        "vibe": "Slow water living, organic Ayurvedic therapies, spice plantation walks, and coastal serenity."
      },
      {
        "id": "sacred-ganges-corridor",
        "name": "The Spiritual Heart & Ganges River",
        "subtitle": "Living Antiquity, Vedic Rites & Royal Bundelkhand",
        "tagline": "Varanasi · Sarnath · Prayagraj · Khajuraho",
        "duration": "8 to 10 Days",
        "image": "/images/destinations/ganges_aarti.jpg",
        "destinations": ["Kashi River Ghats", "Sarnath Deer Park", "Khajuraho Temples", "Ganges Aarti at Dusk"],
        "vibe": "Unbroken spiritual devotion, ancient Sanskrit heritage, and sacred monument aesthetics."
      },
      {
        "id": "central-tiger-corridor",
        "name": "Central Tiger Kingdoms & Wilderness",
        "subtitle": "Apex Predator Safaris, Forest Lodges & Escarpments",
        "tagline": "Ranthambore · Bandhavgarh · Panna · Kanha",
        "duration": "9 to 11 Days",
        "image": "/images/destinations/india_tiger_wilderness.jpg",
        "destinations": ["Ranthambore National Park", "Ancient Jungle Ruins", "Bandhavgarh Hills", "Panna Ken River"],
        "vibe": "Thrilling wildlife tracking, ethical conservation sanctuaries, and bespoke tented wilderness."
      }
    ],
    "itineraries": [
      {
        "id": "maratha-empire-heritage",
        "title": "Fortresses of Shivaji: The Maratha Empire & Deccan Antiquity",
        "duration": "11 Days / 10 Nights",
        "category": "Maratha & Deccan",
        "indicativePrice": "From $7,400 / traveler · Fully Private Expedition",
        "timeline": [
          {
            "days": "Days 01 – 02",
            "title": "Colonial Coastal Port & Heritage Mumbai",
            "desc": "Arrive in Mumbai. Private architectural walkthrough of Victorian Gothic & Art Deco heritage, private yacht crossing by the Gateway of India, and stay at the historic Taj Mahal Palace."
          },
          {
            "days": "Days 03 – 05",
            "title": "The Mountain Capital of Raigad Fort",
            "desc": "Traverse the rugged Sahyadri mountain ghats. Morning ascent through the Nagarkhana gateway, exploring the historic Raj Sabha coronation courtyard."
          },
          {
            "days": "Days 06 – 07",
            "title": "Peshwa Citadel & Fortresses of Pune",
            "desc": "Private walkthrough of 18th-century Shaniwar Wada, the historic fortified headquarters of the Peshwas, followed by an excursion to the strategic Sinhagad mountain pass."
          },
          {
            "days": "Days 08 – 11",
            "title": "Monolithic Rock-Cut Kailasa & Ajanta Caves",
            "desc": "Fly to Aurangabad. Walk through the monolithic Kailasa Temple at Ellora carved entirely out of a single basalt cliff, followed by the ancient Buddhist fresco sanctuaries of Ajanta."
          }
        ],
        "summary": "Retrace the heroic rise of the Maratha Empire across the rugged Sahyadri ranges: the mountain throne of Chhatrapati Shivaji Maharaj at Raigad, the historic Peshwa seat of Shaniwar Wada, and the monolithic rock-cut wonder of the Kailasa temple at Ellora.",
        "image": "/images/destinations/maratha_landmark_raigad.jpg",
        "badge": "INDIA · FULLY CUSTOMISABLE",
        "route": [
          "Mumbai",
          "Raigad Fort",
          "Pune",
          "Aurangabad",
          "Ellora & Ajanta"
        ],
        "highlights": [
          "Exclusive dawn ascent of Raigad Fort with senior Maratha military historians",
          "Private walkthrough of the monolithic rock-cut Kailasa Temple at Ellora with archaeological conservators",
          "Curated evening heritage walkthrough of Shaniwar Wada and Peshwa wadas in old Pune"
        ]
      },
      {
        "id": "northern-kerala-explorer",
        "title": "Northern Kerala Explorer",
        "duration": "12 Days / 11 Nights",
        "category": "Coastal & Spice Trails",
        "indicativePrice": "From $6,900 / traveler · All-Inclusive Private Sailing",
        "timeline": [
          {
            "days": "Days 01 – 03",
            "title": "Historic Spice Port of Fort Kochi",
            "desc": "Walking tour of ancient spice warehouses, the 16th-century Jewish Synagogue, and a private evening performance of sacred Kathakali temple dance with artist makeup access."
          },
          {
            "days": "Days 04 – 06",
            "title": "Silent Kettuvallam Houseboat Voyage",
            "desc": "Board a handcrafted private teak kettuvallam. Drift through secluded palm canals far from commercial tourist corridors, with an on-board master chef preparing fresh Karimeen fish."
          },
          {
            "days": "Days 07 – 09",
            "title": "Misty Tea Plantations of the Western Ghats",
            "desc": "Stay in a restored colonial tea bungalow in Munnar. Walk organic spice plantations with resident botanists and enjoy private Ayurvedic rejuvenation treatments."
          },
          {
            "days": "Days 10 – 12",
            "title": "Secluded Coastal Malabar Coast",
            "desc": "Retreat to a private beachfront villa along the untouched Malabar coast. Sunrise yoga, coastal canoe excursions, and private departure transfer from Calicut."
          }
        ],
        "summary": "The best of Kerala, without the crowds: silent backwater private houseboats, misty Wayanad spice plantations, Kathakali temple rituals, and secluded Malabar beaches.",
        "image": "/images/destinations/kerala_munnar_tea.jpg",
        "badge": "INDIA · FULLY CUSTOMISABLE",
        "route": [
          "Kochi",
          "Alleppey Backwaters",
          "Wayanad Highlands",
          "Neeleshwar Coast"
        ],
        "highlights": [
          "Private wooden kettuvallam cruising away from commercial waterways",
          "Private plantation stay with resident master spice botanists",
          "Private dawn Kathakali makeup and sacred ritual performance"
        ]
      },
      {
        "id": "classic-rajasthan-grandeur",
        "title": "Grand Palaces of Rajasthan & Agra",
        "duration": "14 Days / 13 Nights",
        "category": "Palaces & Fortresses",
        "indicativePrice": "From $8,800 / traveler · Restored Royal Palace Suites",
        "timeline": [
          {
            "days": "Days 01 – 03",
            "title": "Imperial Antiquity of Old & New Delhi",
            "desc": "Private curatorial walkthrough of Humayun\'s Tomb and the Red Fort. Curated heritage walk through Old Delhi\'s Chandni Chowk spice markets and stay at The Imperial."
          },
          {
            "days": "Days 04 – 05",
            "title": "Dawn Solitude at the Taj Mahal (Agra)",
            "desc": "Private sunrise entry to the Taj Mahal with Archaeological Survey of India historians. Stay at The Oberoi Amarvilas, where every room features private uninterrupted monument vistas."
          },
          {
            "days": "Days 06 – 09",
            "title": "The Royal Pink City of Jaipur",
            "desc": "Private candlelight tour of the Sheesh Mahal inside Amber Fort. High tea in the private family salons of the City Palace with royal family curators, and sunset at Hawa Mahal."
          },
          {
            "days": "Days 10 – 14",
            "title": "Blue Citadels of Jodhpur & Floating Udaipur",
            "desc": "Explore Mehrangarh Fort with the head curator. Private solar launch across Lake Pichola to the floating white marble Taj Lake Palace for sunset champagne."
          }
        ],
        "summary": "Step into the private salons of living maharajas, witness dawn over the Taj Mahal in solitude, and traverse the painted haveli villages of Shekhawati.",
        "image": "/images/destinations/rajasthan_landmark_udaipur.jpg",
        "badge": "INDIA · FULLY CUSTOMISABLE",
        "route": [
          "Delhi",
          "Agra",
          "Jaipur",
          "Jodhpur",
          "Udaipur"
        ],
        "highlights": [
          "Private dawn entry to Taj Mahal with lead ASI architectural conservators",
          "Private high tea in the private family courtyards of the Jaipur City Palace",
          "Sunset wooden launch cruise on Lake Pichola to Jagmandir Island"
        ]
      },
      {
        "id": "spiritual-ganges-corridor",
        "title": "Varanasi, Khajuraho & The Sacred Ganges",
        "duration": "10 Days / 9 Nights",
        "category": "Spiritual & Sacred Rivers",
        "indicativePrice": "From $7,200 / traveler · Private Bajra Boats & Historians",
        "timeline": [
          {
            "days": "Days 01 – 02",
            "title": "Arrival in Delhi & Philosophical Briefing",
            "desc": "Private briefing with an Indian antiquities scholar. Private view of the National Museum\'s ancient bronze and sacred stone sculpture collections."
          },
          {
            "days": "Days 03 – 05",
            "title": "The Sacred Ganges Ghats of Varanasi (Kashi)",
            "desc": "Dawn wooden bajra boat glide along the 84 sacred stone river ghats with a resident Sanskrit philosopher. Private evening Ganga Aarti blessings from an exclusive rooftop."
          },
          {
            "days": "Days 06 – 07",
            "title": "Buddhist Antiquity at Sarnath",
            "desc": "Walk the tranquil deer park where Gautama Buddha delivered his first sermon. Private exploration of the 3rd-century BCE Emperor Ashoka lion pillar capital."
          },
          {
            "days": "Days 08 – 10",
            "title": "10th-Century UNESCO Temples of Khajuraho",
            "desc": "Explore the Kandariya Mahadeva and Lakshmana stone temples with senior epigraphists. Private return flight connection to Delhi for your onward flight."
          }
        ],
        "summary": "Immerse in India's oldest living spiritual traditions: dawn prayer boats in Varanasi, private classical sitar concerts in historic havelis, and 10th-century stone carvings at Khajuraho.",
        "image": "/images/destinations/ganges_landmark_khajuraho.jpg",
        "badge": "INDIA · FULLY CUSTOMISABLE",
        "route": [
          "Delhi",
          "Varanasi",
          "Sarnath",
          "Khajuraho",
          "Agra"
        ],
        "highlights": [
          "Private dawn wooden bajra boat along 84 sacred ghats on the Ganges",
          "Curated walkthrough of UNESCO Chandela stone temples with resident epigraphists",
          "Private Ganga Aarti blessing from an exclusive rooftop terrace above Dashashwamedh"
        ]
      },
      {
        "id": "ladakh-himalayas-expedition",
        "title": "Ladakh & The Trans-Himalayan Monasteries",
        "duration": "11 Days / 10 Nights",
        "category": "High Himalaya & Alpine",
        "indicativePrice": "From $8,200 / traveler · Acclimatized Luxury Encampment",
        "timeline": [
          {
            "days": "Days 01 – 03",
            "title": "Leh Valley Acclimatization & Palace of Kings",
            "desc": "Gentle physician-monitored acclimatization in Leh. Explore the 17th-century nine-story Leh Palace and ancient Alchi monastery wood carvings with a resident monastic historian."
          },
          {
            "days": "Days 04 – 06",
            "title": "Cliffside Monasteries of the Indus Valley",
            "desc": "Private 05:00 AM dawn puja with novice monks at Thiksey Monastery overlooking the Indus River, followed by a private blessing audience with a venerated Rinpoche."
          },
          {
            "days": "Days 07 – 08",
            "title": "Pangong Tso Alpine Lake at 14,000 Feet",
            "desc": "Cross the dramatic Chang La pass to the turquoise shores of Pangong Lake. Overnight in heated luxury safari tents with private astronomical stargazing under zero light pollution."
          },
          {
            "days": "Days 09 – 11",
            "title": "Nubra Valley Dunes & Silk Route Oasis",
            "desc": "Descend into the stark Nubra Valley, riding double-humped Bactrian camels across cold desert dunes, visiting Diskit Gompa, and return flight to Delhi."
          }
        ],
        "summary": "Ascend into the high-altitude Buddhist sanctuary of Ladakh: dawn horn ceremonies at Thiksey, private audiences with incarnate lamas, and heated luxury tented glamping beneath the Karakoram peaks.",
        "image": "/images/destinations/ladakh_pangong.jpg",
        "badge": "INDIA · FULLY CUSTOMISABLE",
        "route": [
          "Leh Valley",
          "Thiksey Gompa",
          "Hemis Sanctuary",
          "Pangong Tso",
          "Nubra Dunes"
        ],
        "highlights": [
          "Exclusive dawn chanting ceremony with Thiksey monks before public entry",
          "Private audience and silk khata blessing with a senior incarnate Rinpoche",
          "Stargazing through astronomical telescopes at 14,000 feet by Pangong Lake"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-india",
        "title": "Best time to visit India",
        "summary": "October through March brings cool, dry, and golden sunny days across most of the subcontinent.",
        "details": [
          "The winter window (October to March) is the ideal season for Rajasthan, Delhi, Agra, and Central India, offering crisp blue skies, warm afternoons (22°C to 28°C), and refreshingly cool evenings.",
          "Southern India (Kerala and Tamil Nadu) remains pleasant year-round, with the post-monsoon months (October to February) ideal for backwater sailing, coastal wellness, and lush spice estate visits.",
          "Wildlife safaris in Ranthambore and Central India are at their very best from November through April, when vegetation thins and animals congregate near waterholes."
        ]
      },
      {
        "id": "visiting-heritage-sites",
        "title": "Visiting monument sites without the crowds",
        "summary": "Early-morning timings and quieter side routes where available.",
        "details": [
          "Scheduling monument visits at sunrise or late afternoon helps avoid peak crowds at the Taj Mahal, Amber Fort, and Varanasi ghats.",
          "Regional guides can provide deeper architectural and historical context across major Archaeological Survey of India (ASI) sites."
        ]
      },
      {
        "id": "domestic-connectivity",
        "title": "Domestic flight & overland connectivity",
        "summary": "Practical routing across India's vast geography.",
        "details": [
          "For long distances between Rajasthan, the Ganges, and Kerala, scheduled domestic flights help minimize long road journeys.",
          "For scenic overland sectors, air-conditioned vehicles with experienced regional drivers can be requested."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "taj-mahal-palace",
        "name": "The Taj Mahal Palace & Tower",
        "location": "Colaba Waterfront, Mumbai",
        "reviewScore": "9.9 · HARBORFRONT GRAND RESIDENCE",
        "type": "Grand Royal Heritage Landmark",
        "image": "/images/destinations/maratha_stay_taj_palace.jpg",
        "description": "Legendary 1903 palace overlooking the Gateway of India, combining Moorish, Oriental, and Florentine styles with private Rajput royal suites."
      },
      {
        "id": "rambagh-palace",
        "name": "Rambagh Palace",
        "location": "Jaipur, Rajasthan",
        "reviewScore": "9.9 · THE JEWEL OF JAIPUR",
        "type": "Former Royal Palace Residence",
        "image": "/images/destinations/rajasthan_rambagh.jpg",
        "description": "The former official residence of the Maharaja of Jaipur, built in 1835 amidst 47 acres of manicured Mughal gardens with peacocks and carriage arrivals."
      },
      {
        "id": "taj-lake-palace",
        "name": "Taj Lake Palace",
        "location": "Lake Pichola, Udaipur",
        "reviewScore": "9.9 · FLOATING MARBLE SANCTUARY",
        "type": "Royal Island Summer Palace",
        "image": "/images/destinations/rajasthan_stay_lake_palace.jpg",
        "description": "An 18th-century white marble palace floating on the turquoise waters of Lake Pichola, offering private butler service and royal Mewari hospitality."
      },
      {
        "id": "kumarakom-lake-resort",
        "name": "Kumarakom Lake Resort",
        "location": "Vembanad Lake, Kerala",
        "reviewScore": "9.9 · BACKWATER CANAL SANCTUARY",
        "type": "Heritage Pool Villa Retreat",
        "image": "/images/destinations/kerala_backwater_resort.jpg",
        "description": "Restored 16th-century traditional Kerala wooden manas along emerald water canals with private plunge pools and Ayurvedic wellness sanctuaries."
      },
      {
        "id": "brijrama-palace",
        "name": "BrijRama Palace",
        "location": "Darbhanga Ghat, Varanasi",
        "reviewScore": "9.9 · SACRED RIVER FORTRESS",
        "type": "18th-Century Ghat Palace",
        "image": "/images/destinations/ganges_brijrama.jpg",
        "description": "A dramatic 18th-century stone fortress palace rising directly from the holy Ganges ghats, offering private bajra boat landings and Vedic prayer ceremonies."
      },
      {
        "id": "chamba-camp-thiksey",
        "name": "The Grand Dragon & Luxury Glamping",
        "location": "Leh Valley & Nubra, Ladakh",
        "reviewScore": "9.9 · TRANS-HIMALAYAN ENCAMPMENT",
        "type": "Ultra-Luxury Mountain Retreat",
        "image": "/images/destinations/ladakh_luxury_camp.jpg",
        "description": "Heated colonial safari tents and luxury solar heritage suites beneath snowcapped Karakoram peaks with private views of Thiksey Gompa."
      },
      {
        "id": "fort-jadhavgadh",
        "name": "Fort JadhavGADH Heritage Citadel",
        "location": "Saswad Hills, Pune / Sahyadris",
        "reviewScore": "9.8 · 300-YEAR MARATHA FORTRESS",
        "type": "Heritage Fort Residence",
        "image": "/images/destinations/maratha_stay_jadhavgadh.jpg",
        "description": "Maharashtra's only converted 300-year-old stone fort palace, complete with massive stone ramparts, royal armory museum, and bastion viewpoints."
      }
    ],
    "faqs": [
      {
        "id": "faq-visa",
        "question": "Do I need a visa to travel to India?",
        "answer": "Most international travelers require an Indian e-Visa, which can be applied for online prior to departure. Check official government guidelines for current eligibility and lead times."
      },
      {
        "id": "faq-health",
        "question": "Are vaccinations or health precautions needed?",
        "answer": "Standard travel immunizations (Tetanus, Typhoid, Hepatitis A) are recommended. We advise drinking bottled or filtered water exclusively. All dining included in ELARA expeditions takes place in vetted five-star heritage hotels and trusted culinary establishments."
      },
      {
        "id": "faq-golden-triangle",
        "question": "What is the Golden Triangle, and why is it so famous?",
        "answer": "The Golden Triangle links Delhi (the historic imperial capital), Agra (home of the Taj Mahal), and Jaipur (the pink royal citadel of Rajasthan). It encapsulates three distinctive chapters of Indian heritage — Mughal, British colonial, and Rajput chivalry — within easy driving and flight distances."
      },
      {
        "id": "faq-expense",
        "question": "How are ELARA expeditions priced?",
        "answer": "Itineraries are shaped around your preferred accommodation tier, pacing, overland transport, and sightseeing interests. Indicative estimates are reviewed and confirmed upon inquiry."
      },
      {
        "id": "faq-custom",
        "question": "What if I can't find the right itinerary for me?",
        "answer": "All itineraries displayed on the site are starting outlines that can be adapted around your preferred dates, pacing, and regional interests when you submit a journey inquiry."
      }
    ]
  },
  "japan": {
    "id": "japan",
    "name": "Japan",
    "continentId": "asia",
    "continentName": "Asia",
    "title": "Expeditions to Japan",
    "tagline": "Zen Aesthetics, Shinto Shrines & Feudal Castles",
    "leadParagraph": "From Kyoto's quiet moss-covered temple cloisters to the mist-clad cedar forests of Kumano Kodo, journey through Japan's living craft traditions, tea culture, and historic temple precincts.",
    "extendedText": [
      "Japan balances profound ancient reverence with quiet modern refinement. Curated itineraries highlight centuries-old Zen cloisters and traditional machiya architecture.",
      "Travel aboard private bullet train cars, sleep on fragrant tatami mats in centuries-old hot spring ryokans, and savor multi-course kaiseki banquets prepared by third-generation master chefs who source every ingredient with sacred intention."
    ],
    "coordinates": "35°00'N 135°46'E · HISTORIC KYOTO & KANSAI",
    "collageImages": [
      {
        "url": "https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=800&auto=format&fit=crop",
        "caption": "Historic Gion Machiya at Twilight, Kyoto",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1558862107-d49ef2a04d72?q=80&w=800&auto=format&fit=crop",
        "caption": "Fushimi Inari Taisha Vermilion Torii Gate Path, Kyoto",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=800&auto=format&fit=crop",
        "caption": "Mount Fuji Across Lake Kawaguchi with Pagoda",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "classic-japan-kyoto-tokyo",
        "title": "Classical Japan: Kyoto, Hakone & Tokyo",
        "duration": "12 Days / 11 Nights",
        "category": "Imperial History & Hot Spring Onsens",
        "summary": "Traditional tea ceremonies in Kyoto, mountain hot springs overlooking Mount Fuji, and historic artisan districts in Tokyo.",
        "image": "https://images.unsplash.com/photo-1530789253388-582c481c54b0?q=80&w=800&auto=format&fit=crop",
        "badge": "JAPAN · FULLY CUSTOMISABLE",
        "route": [
          "Tokyo",
          "Hakone Onsen",
          "Kyoto",
          "Nara",
          "Osaka"
        ],
        "highlights": [
          "Private morning access to Daitoku-ji Zen rock gardens",
          "Private stay in traditional Gora Kadan onsen ryokan",
          "Sword smithing masterclass with an imperial sword master"
        ]
      },
      {
        "id": "feudal-nakasendo-trail",
        "title": "The Feudal Nakasendo & Ancient Post Towns",
        "duration": "10 Days / 9 Nights",
        "category": "Samurai Corridors & Alpine Inns",
        "summary": "Walk the paved stone paths of the samurai connecting Edo with Kyoto, sleeping in family-run wooden post town minshukus in Magome and Tsumago.",
        "image": "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop",
        "badge": "JAPAN · FULLY CUSTOMISABLE",
        "route": [
          "Tokyo",
          "Kiso Valley",
          "Tsumago",
          "Takayama",
          "Kyoto"
        ],
        "highlights": [
          "Private luggage transfer so you walk ancient mountain trails unburdened",
          "Hida beef kaiseki dinner paired with rare local mountain sake",
          "Private tour of Takayama's Edo-period merchant houses with municipal curator"
        ]
      },
      {
        "id": "art-islands-seto-inland-sea",
        "title": "Art Islands & Sacred Shinto Trails of Seto Sea",
        "duration": "11 Days / 10 Nights",
        "category": "Contemporary Architecture & Sacred Shinto",
        "summary": "Tadao Ando architecture on Naoshima and Teshima art islands, combined with the sacred floating shrine of Miyajima and Hiroshima.",
        "image": "https://images.unsplash.com/photo-1503152394-c571994fd383?q=80&w=800&auto=format&fit=crop",
        "badge": "JAPAN · FULLY CUSTOMISABLE",
        "route": [
          "Osaka",
          "Naoshima",
          "Teshima",
          "Hiroshima",
          "Miyajima"
        ],
        "highlights": [
          "Staying inside Benesse House Museum surrounded by original master artworks",
          "Private high-speed cruiser across the calm Seto Inland Sea",
          "Private dawn Shinto prayer ritual at Itsukushima Floating Shrine"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-japan",
        "title": "Best time to visit Japan",
        "summary": "Cherry blossoms in spring and blazing red maples in autumn.",
        "details": [
          "Spring (late March to mid-May) brings the famed sakura cherry blossoms and warm, comfortable temperatures across Honshu and Kyushu.",
          "Autumn (October to late November) is widely regarded as the finest travel season, with crisp mountain skies and brilliant crimson maple foliage draping temple eaves.",
          "Winter (December to February) offers tranquil hot spring onsens surrounded by snow in Hakone and the Japanese Alps, with clear views of Mount Fuji."
        ]
      },
      {
        "id": "ryokan-onsen-etiquette",
        "title": "Onsen bathing & traditional ryokan etiquette",
        "summary": "Stepping into centuries of tranquil Japanese hospitality.",
        "details": [
          "Ryokans are living cultural institutions where you exchange shoes for soft slippers at the genkan entrance and sleep on fragrant rush tatami mats.",
          "Hot spring onsen waters are sacred mineral waters: bathers wash thoroughly at sitting stations before stepping into the steaming pools. Most ryokans offer private bookable baths (kashikiri) for couples and families.",
          "Traditional yukata robes are worn comfortably for dinner and strolling through the ryokan gardens."
        ]
      },
      {
        "id": "cuisine-japan",
        "title": "Kaiseki gastronomy & tea philosophy",
        "summary": "Hyper-seasonal cooking honoring the twenty-four micro-seasons.",
        "details": [
          "Kaiseki dining is Japan's highest culinary art form: a succession of exquisitely plated dishes reflecting the subtle transition of the seasons, from spring bamboo shoots to autumn matsutake mushrooms.",
          "In Kyoto, our guests participate in the 'Way of Tea' (Chado) inside historic temple pavilions with senior tea masters who explain the Zen philosophy of 'Ichigo Ichie' — one time, one meeting."
        ]
      },
      {
        "id": "private-zen-access",
        "title": "Private access to sacred Zen gardens",
        "summary": "Experiencing rock gardens in meditative silence before gates open.",
        "details": [
          "World-famous gardens like Ryoan-ji and Daitoku-ji can become crowded during peak daytime hours. Early-morning visits offer a calmer experience of these Zen grounds.",
          "Learn how stone arrangements evoke dry waterfalls and mountain ranges, designed for contemplation and inner stillness."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "aman-kyoto",
        "name": "Aman Kyoto",
        "location": "Kyoto, Japan",
        "reviewScore": "9.9 · FOREST SANCTUARY",
        "type": "Luxury Forest Ryokan",
        "image": "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=800&auto=format&fit=crop",
        "description": "Hidden within 80 acres of mossy cedar forest at the base of Kyoto's sacred mountains, featuring natural onsen waters and minimalist timber pavilions."
      },
      {
        "id": "gora-kadan",
        "name": "Gora Kadan",
        "location": "Hakone National Park",
        "reviewScore": "9.8 · IMPERIAL ONSEN",
        "type": "Traditional Onsen Ryokan",
        "image": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop",
        "description": "The former summer villa of the Imperial Kan'in-no-miya family, set against mountain ravines with private open-air cedar onsen baths and seasonal kaiseki."
      },
      {
        "id": "hoshinoya-kyoto",
        "name": "Hoshinoya Kyoto",
        "location": "Arashiyama, Kyoto",
        "reviewScore": "9.8 · RIVERSIDE RETREAT",
        "type": "Historic Riverside Machiya",
        "image": "https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=800&auto=format&fit=crop",
        "description": "Accessed only by a private wooden boat gliding up the Oi River, this century-old riverside ryokan features delicate woodblock prints and water-drop gardens."
      },
      {
        "id": "benesse-house",
        "name": "Benesse House Museum",
        "location": "Naoshima Art Island",
        "reviewScore": "9.7 · ARCHITECTURAL ICON",
        "type": "Museum Hotel by Tadao Ando",
        "image": "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?q=80&w=800&auto=format&fit=crop",
        "description": "Designed by Pritzker laureate Tadao Ando, where museum galleries and guest quarters merge seamlessly overlooking the tranquil waters of the Seto Inland Sea."
      }
    ],
    "faqs": [
      {
        "id": "faq-japan-best-time",
        "question": "When should I book for cherry blossom season?",
        "answer": "Cherry blossom season (late March to mid-April) experiences peak international demand. We recommend planning your ELARA expedition at least 6 to 9 months in advance to secure top ryokans and private masterclass bookings."
      },
      {
        "id": "faq-japan-shinkansen",
        "question": "How do we travel between cities in Japan?",
        "answer": "We reserve first-class Gran Class or Green Car seats on Shinkansen bullet trains, accompanied by private luggage forwarders (Takkyubin) so your bags travel seamlessly between properties without you needing to carry them."
      },
      {
        "id": "faq-japan-tattoos",
        "question": "Are tattoos permitted in Japanese onsens?",
        "answer": "While traditional public baths have historically restricted visible tattoos, all ryokans selected by ELARA either welcome international guests or feature private en-suite thermal onsens where you have total seclusion."
      },
      {
        "id": "faq-japan-language",
        "question": "Will language be a barrier during the trip?",
        "answer": "Not at all. You will be accompanied by an ELARA private bilingual cultural specialist who navigates all nuances, orders custom dietary meals, and translates intimate conversations with living artisan masters."
      },
      {
        "id": "faq-japan-tipping",
        "question": "What is the etiquette regarding tipping in Japan?",
        "answer": "Tipping is not customary in Japan and can sometimes cause confusion or embarrassment. Excellent service is considered a matter of pride and is already built into the experience."
      },
      {
        "id": "faq-japan-dietary",
        "question": "Can vegetarian or gluten-free diets be accommodated?",
        "answer": "Yes. While traditional dashi stock uses bonito fish flakes, our team coordinates with private chefs well in advance to arrange authentic Shojin Ryori (Buddhist temple cuisine) and tailored plant-based kaiseki menus."
      },
      {
        "id": "faq-japan-currency",
        "question": "Do I need cash in Japan?",
        "answer": "While major hotels and shops accept international credit cards, Japan remains fond of cash for small temple charms, taxi rides, and neighborhood craft ateliers. We assist you with currency conversion upon arrival."
      },
      {
        "id": "faq-japan-customisation",
        "question": "Can we incorporate specialized interests like anime or ceramics?",
        "answer": "Absolutely. Whether you wish to meet Bizen pottery masters, study katana forging with sword smiths, or visit private bonsai gardens in Omiya, every day is tailored to your passions."
      }
    ]
  },
  "cambodia": {
    "id": "cambodia",
    "name": "Cambodia",
    "continentId": "asia",
    "continentName": "Asia",
    "title": "Expeditions to Cambodia",
    "tagline": "Empire of the God-Kings & Sacred Jungle Temples",
    "leadParagraph": "Witness sunrise over Angkor Wat's lotus towers in complete solitude, explore temples consumed by giant banyan roots, and traverse pristine rainforests where conservation protects wild Asian elephants.",
    "extendedText": [
      "The Khmer Empire was one of the grandest architectural civilizations on Earth. At its height, Angkor was home to nearly one million inhabitants, supported by a staggering hydraulic network of reservoirs and moated temple-mountains.",
      "With ELARA, you enter Angkor before public gates open via private archaeologists' clearances. Sail in wooden boats along ancient moat canals, dine by candlelight beside 10th-century stone lions, and stay in secluded luxury tented camps."
    ],
    "coordinates": "13°24'N 103°52'E · ANGKOR ARCHAEOLOGICAL PARK",
    "collageImages": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Angkor_Wat.jpg/1280px-Angkor_Wat.jpg",
        "caption": "Angkor Wat Sacred Reflection Pool at Sunrise",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Ta_Prohm_%28III%29.jpg/1280px-Ta_Prohm_%28III%29.jpg",
        "caption": "Ta Prohm Ancient Stone Galleries & Strangler Figs",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Bayon%2C_Angkor_Thom%2C_Camboya%2C_2013-08-17%2C_DD_37.JPG/1280px-Bayon%2C_Angkor_Thom%2C_Camboya%2C_2013-08-17%2C_DD_37.JPG",
        "caption": "Bayon Temple Monumental Smiling Stone Towers",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Banteay_Srei_full2.jpg/1280px-Banteay_Srei_full2.jpg",
        "caption": "Intricate 10th-Century Pink Sandstone Island Temple, Banteay Srei",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "kingdom-of-angkor-lost-cities",
        "title": "Kingdom of Angkor & The Lost Cities",
        "duration": "9 Days / 8 Nights",
        "category": "Monastic Antiquity & Jungle Temples",
        "summary": "Private dawn entry to Angkor Wat, exploring Beng Mealea deep in the jungle, and blessings by Buddhist monks in active pagodas.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Bengmealea.jpg/1280px-Bengmealea.jpg",
        "badge": "CAMBODIA · FULLY CUSTOMISABLE",
        "route": [
          "Siem Reap",
          "Angkor Thom",
          "Banteay Srei",
          "Koh Ker",
          "Tonle Sap"
        ],
        "highlights": [
          "Private sunrise at Angkor Wat guided by senior UNESCO restoration architects",
          "Helicopter flight over the hidden pyramid temple of Koh Ker",
          "Private cruise through floating stilt villages on Tonle Sap Lake"
        ]
      },
      {
        "id": "cardamom-rainforest-coastal",
        "title": "The Cardamom Rainforest & Coastal Sanctuaries",
        "duration": "10 Days / 9 Nights",
        "category": "Wilderness Safari & Luxury Tented Living",
        "summary": "Zipline into Bill Bensley's Shinta Mani Wild, patrol with anti-poaching wildlife rangers, and unwind on pristine southern coastal islands.",
        "image": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop",
        "badge": "CAMBODIA · FULLY CUSTOMISABLE",
        "route": [
          "Phnom Penh",
          "Cardamom Rainforest",
          "Koh Rong Archipelago"
        ],
        "highlights": [
          "Ziplining arrival over waterfalls into Shinta Mani Wild camp",
          "Foraging river expeditions with private expedition naturalists",
          "Private marine yacht cruising in bio-luminescent plankton waters"
        ]
      },
      {
        "id": "sacred-temples-floating-villages",
        "title": "Sacred Temples & Floating Villages of Tonle Sap",
        "duration": "8 Days / 7 Nights",
        "category": "Living Water Communities & Monastic Arts",
        "summary": "Combine intimate temple exploration in Siem Reap with immersive private boat journeys through the freshwater flood forests of Tonle Sap.",
        "image": "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800&auto=format&fit=crop",
        "badge": "CAMBODIA · FULLY CUSTOMISABLE",
        "route": [
          "Siem Reap",
          "Ta Prohm",
          "Prek Toal Biosphere",
          "Beng Mealea"
        ],
        "highlights": [
          "Birdwatching in Prek Toal sanctuary with resident ornithologists",
          "Private water blessing inside a 12th-century monastery",
          "Torch-lit private Khmer temple banquet with classical Apsara dance"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-cambodia",
        "title": "Best time to visit Cambodia",
        "summary": "November to March for dry, sunny days and gentle temperatures.",
        "details": [
          "The dry season runs from November to April, with November through February offering the most pleasant weather (24°C to 30°C) and clear blue skies.",
          "The green season (June to October) brings brief afternoon tropical showers, revitalizing the moat waters and turning temple jungle mosses vivid emerald green with far fewer visitors."
        ]
      },
      {
        "id": "private-angkor-access",
        "title": "Early-morning visits at Angkor",
        "summary": "Experiencing monumental temples without the crowds.",
        "details": [
          "Our senior archaeologists know the quietest back-gate entries and time slots to ensure you experience temples like Ta Prohm and Bayon in quiet reverence.",
          "We arrange private electric carts and vintage open-top vehicles to navigate between temple complexes shielded by tropical canopy."
        ]
      },
      {
        "id": "temple-dress-code",
        "title": "Temple etiquette & sacred dress code",
        "summary": "Honoring active Buddhist and historic Hindu sanctums.",
        "details": [
          "All temples in the Angkor Archaeological Park are considered sacred ground. Clothing must cover shoulders and knees for both men and women (scarves used as wraps are not permitted by temple guards).",
          "Lightweight linen shirts and loose trousers are ideal for staying cool while honoring sacred protocol."
        ]
      },
      {
        "id": "cuisine-cambodia",
        "title": "Khmer royal cuisine & Kampot pepper",
        "summary": "Subtle lemongrass, kaffir lime, and fragrant river curries.",
        "details": [
          "Khmer gastronomy emphasizes fresh herbs, fragrant lemongrass pastes (kroeung), and delicate steamed fish amok cooked in banana leaves.",
          "We take guests to visit organic plantations in Kampot producing world-renowned Kampot black and flower-of-salt green peppercorns."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "amansara",
        "name": "Amansara",
        "location": "Siem Reap, Cambodia",
        "reviewScore": "9.9 · ROYAL RETREAT",
        "type": "Former Royal Guest Villa",
        "image": "https://images.unsplash.com/photo-1563492065599-3520f775eeed?q=80&w=800&auto=format&fit=crop",
        "description": "The former 1960s French-influenced guest villa of King Norodom Sihanouk, featuring private plunge pool suites and vintage Mercedes transfers."
      },
      {
        "id": "shinta-mani-wild",
        "name": "Shinta Mani Wild",
        "location": "Cardamom National Park",
        "reviewScore": "9.9 · RAINFOREST CONSERVANCY",
        "type": "Luxury Tented Sanctuary",
        "image": "https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?q=80&w=800&auto=format&fit=crop",
        "description": "Designed by Bill Bensley, custom-crafted tents suspended over thundering waterfalls and rushing rivers along an unfragmented wild elephant corridor."
      },
      {
        "id": "phum-baitang",
        "name": "Phum Baitang",
        "location": "Siem Reap, Cambodia",
        "reviewScore": "9.8 · KHMER VILLAGE",
        "type": "Thatched Wooden Stilt Villas",
        "image": "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=800&auto=format&fit=crop",
        "description": "Forty-five standalone wooden stilt villas set across eight acres of lush working paddy fields, offering serene buffalo-ploughed views and spa sanctuaries."
      },
      {
        "id": "jaya-house",
        "name": "Jaya House River Park",
        "location": "Siem Reap, Cambodia",
        "reviewScore": "9.8 · BOUTIQUE ECO OASIS",
        "type": "Riverside Garden Sanctuary",
        "image": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
        "description": "A tranquil riverside retreat dedicated to community tree planting and plastic-free hospitality, featuring silver-tiled pools and ancient hanging banyans."
      }
    ],
    "faqs": [
      {
        "id": "faq-cambodia-visa",
        "question": "Do I need a visa to enter Cambodia?",
        "answer": "Most international travelers can obtain an e-Visa online prior to travel or acquire a visa on arrival at Siem Reap or Phnom Penh international airports. Check official entry requirements before departure."
      },
      {
        "id": "faq-cambodia-currency",
        "question": "What currency is used in Cambodia?",
        "answer": "The US Dollar (USD) and Cambodian Riel (KHR) are used interchangeably throughout the country. Clean, unblemished US currency is accepted everywhere, while cards are standard at luxury hotels."
      },
      {
        "id": "faq-cambodia-walking",
        "question": "How much walking is involved in visiting the temples?",
        "answer": "Visiting Angkor involves walking over stone pathways and ascending ancient staircases. We tailor the walking pace to your preference and provide private air-conditioned vehicle transfers between temples."
      },
      {
        "id": "faq-cambodia-kids",
        "question": "Is Cambodia suitable for family travel?",
        "answer": "Very much so. Children love exploring the 'Tomb Raider' jungle roots at Ta Prohm, taking treasure hunts through stone passages, and learning pottery at local artisan villages."
      },
      {
        "id": "faq-cambodia-duration",
        "question": "How many days should I spend in Siem Reap?",
        "answer": "We recommend at least 4 to 5 days in Siem Reap to properly explore both famous and remote temples without rush, leaving time for spa wellness and rural village encounters."
      },
      {
        "id": "faq-cambodia-health",
        "question": "What health precautions should I take?",
        "answer": "Standard immunizations (Hepatitis A, Typhoid, Tetanus) are advised. In Siem Reap and luxury properties, malaria risk is minimal, but quality insect repellent is provided."
      },
      {
        "id": "faq-cambodia-combine",
        "question": "Can I combine Cambodia with Vietnam or Thailand?",
        "answer": "Yes, seamless short flights link Siem Reap directly with Hanoi, Da Nang, Saigon, Bangkok, and Singapore, making two-country combinations effortless."
      },
      {
        "id": "faq-cambodia-guides",
        "question": "Who will guide us through the temples?",
        "answer": "You will be led by university-educated Khmer historians and conservationists who hold master certificates from the APSARA National Authority."
      }
    ]
  },
  "vietnam": {
    "id": "vietnam",
    "name": "Vietnam",
    "continentId": "asia",
    "continentName": "Asia",
    "title": "Expeditions to Vietnam",
    "tagline": "Ancient Lantern Ports, Karst Seas & Imperial Tombs",
    "leadParagraph": "Navigate the emerald waters of Ha Long Bay aboard private handcrafted wooden junks, cycle through lantern-lit Hoi An, and discover the royal citadel and tomb gardens of Hue.",
    "extendedText": [
      "Vietnam is a nation of dramatic contrasts: from the misty limestone towers rising out of the Gulf of Tonkin to the labyrinthine French colonial boulevards of Hanoi and the lush water mazes of the Mekong Delta.",
      "With ELARA, you bypass the crowded tourist channels aboard private overnight cruise junks into secluded Bai Tu Long Bay, dine inside restored colonial mansions, and meet royal master artists preserving Hue's silk and lacquer heritage."
    ],
    "coordinates": "20°54'N 107°11'E · HA LONG EMERALD KARST SEAS",
    "collageImages": [
      {
        "url": "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800&auto=format&fit=crop",
        "caption": "Ha Long Bay Limestone Karsts & Emerald Waters",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=800&auto=format&fit=crop",
        "caption": "Iconic Golden Hand Bridge at Ba Na Hills, Da Nang",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1557750255-c76072a7aad1?q=80&w=800&auto=format&fit=crop",
        "caption": "Trang An Sacred Floating Pagoda & Karst Valley, Ninh Binh",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1531737212413-667205e1cda7?q=80&w=800&auto=format&fit=crop",
        "caption": "Cascading Terraced Rice Valleys, Sapa",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "grand-indochina-odyssey",
        "title": "Grand Indochina Odyssey: Hanoi to Saigon",
        "duration": "14 Days / 13 Nights",
        "category": "Imperial History, Karsts & Delta Life",
        "summary": "From Hanoi's leafy French quarter and private Ha Long Bay cruising to the imperial palaces of Hue, lantern-lit Hoi An, and the bustling Mekong Delta.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/10549-Hoi-An_%2837621348460%29.jpg/1280px-10549-Hoi-An_%2837621348460%29.jpg",
        "badge": "VIETNAM · FULLY CUSTOMISABLE",
        "route": [
          "Hanoi",
          "Ha Long Bay",
          "Hue",
          "Hoi An",
          "Saigon",
          "Mekong Delta"
        ],
        "highlights": [
          "Wooden junk boat route sailing to quieter corners of Bai Tu Long Bay",
          "Private dinner inside a restored 19th-century royal garden house in Hue",
          "Early-morning market walk and atelier cooking masterclass in Hoi An"
        ]
      },
      {
        "id": "karst-bays-lantern-ports",
        "title": "Karst Bays & Silk Lantern Ports",
        "duration": "10 Days / 9 Nights",
        "category": "Coastal Serenity & Living Craft Guilds",
        "summary": "Focus deeply on northern and central Vietnam's architectural treasures, combining sea caves with ancient merchant trading houses.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/2024_-_M%E1%BB%B9_S%C6%A1n_Group_B%2C_C_and_D_-_img_23.jpg/1280px-2024_-_M%E1%BB%B9_S%C6%A1n_Group_B%2C_C_and_D_-_img_23.jpg",
        "badge": "VIETNAM · FULLY CUSTOMISABLE",
        "route": [
          "Hanoi",
          "Lan Ha Bay",
          "Hoi An",
          "My Son Sanctuary"
        ],
        "highlights": [
          "Kayaking through hidden tidal sea grottos and floating fishing hamlets",
          "Private lantern-making workshop with a master craftsman in Hoi An",
          "Early-morning visit to the ancient Champa ruins of My Son"
        ]
      },
      {
        "id": "imperial-central-vietnam",
        "title": "Imperial Dynasties & Mountain Passes",
        "duration": "8 Days / 7 Nights",
        "category": "Royal Architecture & Coastal Luxury",
        "summary": "Traverse the dramatic Hai Van coastal pass between the Nguyen Dynasty imperial citadel of Hue and the golden beaches of Da Nang.",
        "image": "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=800&auto=format&fit=crop",
        "badge": "VIETNAM · FULLY CUSTOMISABLE",
        "route": [
          "Da Nang",
          "Hoi An",
          "Hai Van Pass",
          "Hue"
        ],
        "highlights": [
          "Private vintage open-air jeep drive over the scenic Hai Van mountain pass",
          "Private historian walkthrough of the Forbidden Purple City in Hue",
          "Evening riverboat release of floral paper lanterns on the Perfume River"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-vietnam",
        "title": "Best time to visit Vietnam",
        "summary": "February to April and September to November offer ideal conditions.",
        "details": [
          "Because Vietnam stretches over 1,600 kilometers, it possesses three distinct micro-climates. Spring (February to April) and Autumn (September to November) provide the best overall weather across both northern Hanoi and southern Saigon.",
          "Central Vietnam (Hoi An and Da Nang) enjoys sunny, dry coastal days from February through August."
        ]
      },
      {
        "id": "private-bay-cruising",
        "title": "Private junk cruising in Bai Tu Long Bay",
        "summary": "Bypassing the tourist day-boats for pristine waters.",
        "details": [
          "While public areas of Ha Long Bay can see heavy maritime traffic, routes into adjacent Bai Tu Long and Lan Ha Bays offer quieter waters around the limestone towers.",
          "Dine under the stars on upper mahogany sundecks and wake to dawn tai chi overlooking mystical sea mist."
        ]
      },
      {
        "id": "culinary-vietnam",
        "title": "Culinary heritage from street to royal court",
        "summary": "Pho, aromatic herbs, and refined Hue palace dishes.",
        "details": [
          "Vietnamese cuisine balances sweet, sour, salty, bitter, and umami. In Hanoi, savor morning Pho Bo at century-old neighborhood broth cauldrons with food historians.",
          "In central Hue, taste refined Royal Court appetizers created historically for emperors, shaped like phoenixes and peacocks using edible garden vegetables."
        ]
      },
      {
        "id": "train-aviation-vietnam",
        "title": "Navigating between north, central and south",
        "summary": "Luxury vintage train cars and premium domestic aviation.",
        "details": [
          "To avoid long road transfers, we utilize short 1-hour premium domestic flights between Hanoi, Da Nang, and Saigon.",
          "For romantic heritage travel, we reserve private compartments on luxury historic train cars like 'The Vietage' connecting Da Nang and Quy Nhon through coastal rice plains."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "sofitel-metropole-hanoi",
        "name": "Sofitel Legend Metropole Hanoi",
        "location": "Hanoi, Vietnam",
        "reviewScore": "9.9 · COLONIAL HERITAGE",
        "type": "Grand Historic Hotel",
        "image": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=800&auto=format&fit=crop",
        "description": "Hanoi's most legendary grand hotel since 1901, where Charlie Chaplin and Graham Greene stayed, featuring private bunker tours and French colonial courtyards."
      },
      {
        "id": "six-senses-ninh-van-bay",
        "name": "Six Senses Ninh Van Bay",
        "location": "Nha Trang, Vietnam",
        "reviewScore": "9.9 · SECLUDED COVE",
        "type": "Private Pool Villa Sanctuary",
        "image": "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=800&auto=format&fit=crop",
        "description": "Accessible only by private speedboat, rustic wooden pool villas nestled into dramatic granite sea boulders overlooking coral reefs and white sandy beaches."
      },
      {
        "id": "the-nam-hai",
        "name": "Four Seasons Resort The Nam Hai",
        "location": "Hoi An, Vietnam",
        "reviewScore": "9.8 · COASTAL LUXURY",
        "type": "Beachfront Villa Cloister",
        "image": "https://images.unsplash.com/photo-1563911302283-d2bc129e7570?q=80&w=800&auto=format&fit=crop",
        "description": "Located along Ha My Beach near Hoi An, inspired by 2,500 years of feng shui architecture with tiered infinity pools and open-concept living pavilions."
      },
      {
        "id": "azerai-la-residence",
        "name": "Azerai La Residence Hue",
        "location": "Hue, Vietnam",
        "reviewScore": "9.7 · ART DECO RETREAT",
        "type": "Governor's Mansion on Perfume River",
        "image": "https://images.unsplash.com/photo-1549294413-26f195200c16?q=80&w=800&auto=format&fit=crop",
        "description": "The former 1930s French Resident Superior's mansion on the banks of the Perfume River, overlooking the historic Flag Tower of the Hue Imperial Citadel."
      }
    ],
    "faqs": [
      {
        "id": "faq-vietnam-visa",
        "question": "Do I need a visa to visit Vietnam?",
        "answer": "Most Western nationalities can easily acquire a 30 to 90-day online e-Visa. Check official government portals for current entry requirements."
      },
      {
        "id": "faq-vietnam-safety",
        "question": "Is Vietnam safe for private travel?",
        "answer": "Vietnam is widely regarded as one of the safest and most hospitable countries in Southeast Asia. Overland transfers and local guides can be arranged upon itinerary confirmation."
      },
      {
        "id": "faq-vietnam-street-food",
        "question": "Can I safely enjoy street food in Vietnam?",
        "answer": "Yes, absolutely. Our private culinary guides escort you only to vetted stalls that have practiced safe, fresh food preparation for generations, or arrange private tastings in boutique courtyard ateliers."
      },
      {
        "id": "faq-vietnam-currency",
        "question": "What currency should I use in Vietnam?",
        "answer": "The Vietnamese Dong (VND) is the official currency. Luxury hotels and restaurants accept cards seamlessly, and ATMs are plentiful across major cities."
      },
      {
        "id": "faq-vietnam-halong",
        "question": "How do we get from Hanoi to Ha Long Bay?",
        "answer": "We arrange private luxury limousine vans via the modern express highway (approx. 2 hours) or private seaplane transfers landing directly on the bay's waters."
      },
      {
        "id": "faq-vietnam-duration",
        "question": "How many days are needed for Vietnam?",
        "answer": "To experience North (Hanoi & Ha Long), Central (Hoi An & Hue), and South (Saigon & Delta), 10 to 14 days is ideal. For shorter trips of 7 to 8 days, focusing on North and Central is recommended."
      },
      {
        "id": "faq-vietnam-tailor",
        "question": "Is it true I can have custom clothes made in Hoi An?",
        "answer": "Yes! Hoi An has been a silk capital for centuries. We introduce you to multi-generational master tailors who create bespoke suits, dresses, and cashmere coats within 48 hours."
      },
      {
        "id": "faq-vietnam-tipping",
        "question": "What are the tipping customs in Vietnam?",
        "answer": "While tipping is not traditionally mandated, it is customary and appreciated to reward private guides, boat crews, and drivers for exceptional hospitality."
      }
    ]
  },
  "bhutan": {
    "id": "bhutan",
    "name": "Bhutan",
    "continentId": "asia",
    "continentName": "Asia",
    "title": "Expeditions to Bhutan",
    "tagline": "The Last Shangri-La & Gross National Happiness",
    "leadParagraph": "Trek to the cliffside monastery of Tiger's Nest, enter colossal fortress-monasteries where prayer wheels turn beside glacier rivers, and experience a kingdom that measures prosperity by happiness.",
    "extendedText": [
      "Bhutan remains one of the world's most guarded cultural sanctuaries. Never colonized, the kingdom has maintained its pristine Buddhist traditions, carbon-negative ecology, and majestic dzong architecture across centuries.",
      "With ELARA, you travel with senior monks and royal conservationists. Receive private blessings in 8th-century temple sanctums, hike through rhododendron forests beneath 7,000-meter peaks, and stay in intimate Amankora and Six Senses lodges."
    ],
    "coordinates": "27°29'N 89°22'E · PARO VALLEY & TIGER'S NEST",
    "collageImages": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Paro_Taktsang%2C_Bhutan_%28edited%29.jpg/1280px-Paro_Taktsang%2C_Bhutan_%28edited%29.jpg",
        "caption": "Paro Taktsang Tiger's Nest Monastery on Granite Cliff",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Punakha_Dzong%2C_Bhutan_02.jpg/1280px-Punakha_Dzong%2C_Bhutan_02.jpg",
        "caption": "Punakha Dzong Fortress at Sacred River Confluence",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Druk_Wangyal_Chortens%2C_Bhutan_01.jpg/1280px-Druk_Wangyal_Chortens%2C_Bhutan_01.jpg",
        "caption": "Dochula Pass 108 Druk Wangyal Chortens with Himalayan Vistas",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800&auto=format&fit=crop",
        "caption": "Phobjikha Glacial Valley & Black-Necked Crane Sanctuary",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "kingdom-of-the-thunder-dragon",
        "title": "Kingdom of the Thunder Dragon",
        "duration": "10 Days / 9 Nights",
        "category": "Sacred Dzongs & High Himalayan Valleys",
        "summary": "The quintessential luxury Bhutanese journey: the fortress-monasteries of Paro and Thimphu, sub-tropical Punakha Valley, and the iconic climb to Tiger's Nest.",
        "image": "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop",
        "badge": "BHUTAN · FULLY CUSTOMISABLE",
        "route": [
          "Paro",
          "Thimphu",
          "Punakha",
          "Dochula Pass",
          "Tiger's Nest"
        ],
        "highlights": [
          "Private blessing from a senior Rinpoche monk inside Punakha Dzong",
          "Early-morning ascent to Paro Taktsang before other hikers arrive",
          "Private traditional hot stone bath infused with wild Himalayan herbs"
        ]
      },
      {
        "id": "hidden-valleys-of-bumthang",
        "title": "The Sacred Valleys of Bumthang",
        "duration": "12 Days / 11 Nights",
        "category": "Spiritual Heartland & Ancient Temples",
        "summary": "Venture beyond the central road into Bumthang, the spiritual cradle of Bhutan, where 7th-century temples house sacred relics and ancient chortens.",
        "image": "https://images.unsplash.com/photo-1498307833015-e7b400441eb8?q=80&w=800&auto=format&fit=crop",
        "badge": "BHUTAN · FULLY CUSTOMISABLE",
        "route": [
          "Paro",
          "Thimphu",
          "Punakha",
          "Phobjikha",
          "Bumthang Valley"
        ],
        "highlights": [
          "Private flight back to Paro over the snow-capped Himalayan crests",
          "Witnessing migratory black-necked cranes in the glacial Phobjikha valley",
          "Private archery atelier with Olympic national Bhutanese archers"
        ]
      },
      {
        "id": "monastic-clearances-trek",
        "title": "High Mountain Monasteries & Forest Lodges",
        "duration": "8 Days / 7 Nights",
        "category": "Unhurried Serenity & Forest Meditation",
        "summary": "An unhurried luxury escape designed around meditation, valley walking, and staying across Amankora's minimalist mountain lodges.",
        "image": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop",
        "badge": "BHUTAN · FULLY CUSTOMISABLE",
        "route": [
          "Paro Valley",
          "Thimphu Kingdom",
          "Punakha Confluence"
        ],
        "highlights": [
          "Private morning silent meditation inside a hillside nunnery",
          "Picnic lunch served on private rugs beside the crystal Mo Chhu river",
          "Evening butter lamp lighting ceremony for good fortune and peace"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-bhutan",
        "title": "Best time to visit Bhutan",
        "summary": "March to May for spring blossoms; September to November for crystal skies.",
        "details": [
          "Autumn (September to November) brings crystal-clear mountain visibility, comfortable daytime hiking weather, and major cultural tshechu festival celebrations.",
          "Spring (March to May) carpets the mountain slopes in wild blooming rhododendrons and magnolias under warm Himalayan sunshine."
        ]
      },
      {
        "id": "understanding-sdf",
        "title": "Understanding the Sustainable Development Fee (SDF)",
        "summary": "How Bhutan's tourism model protects its environment.",
        "details": [
          "Bhutan operates a high-value, low-impact tourism policy. All international travelers pay a government Sustainable Development Fee (currently $100 USD per adult per night), which directly funds free healthcare, education, and carbon-negative environmental conservation for its citizens.",
          "ELARA handles all SDF payments, visa issuances, and logistics seamlessly within your bespoke expedition package."
        ]
      },
      {
        "id": "monastery-dress-etiquette",
        "title": "Monastery protocol & sacred etiquette",
        "summary": "Navigating active dzongs and high sanctums.",
        "details": [
          "Visitors to dzongs and temples must wear long sleeves, collared shirts, and full-length trousers. Shoes are removed at inner temple entrances.",
          "Photography is strictly prohibited inside the sacred inner sanctums to preserve spiritual tranquility, though courtyard photography is permitted."
        ]
      },
      {
        "id": "altitude-bhutan",
        "title": "Altitude acclimatization & physical wellness",
        "summary": "Gentle pacing for mountain valleys.",
        "details": [
          "Paro and Thimphu sit at approximately 2,200 to 2,400 meters, while Punakha is lower and warmer at 1,200 meters. Our itineraries allow gradual altitude adaptation before the Tiger's Nest hike (approx. 3,100 meters).",
          "Ponies can be arranged for the first half of the Tiger's Nest trail if preferred."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "amankora",
        "name": "Amankora (Paro & Punakha)",
        "location": "Paro & Punakha, Bhutan",
        "reviewScore": "9.9 · HIMALAYAN ICON",
        "type": "Luxury Mountain Lodges",
        "image": "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=800&auto=format&fit=crop",
        "description": "Five intimate lodges scattered across Bhutan's valleys, featuring wood-burning stoves (bukhari), minimalist timber architecture, and private spa pavilions."
      },
      {
        "id": "six-senses-bhutan",
        "name": "Six Senses Thimphu",
        "location": "Thimphu Valley, Bhutan",
        "reviewScore": "9.9 · PALACE IN THE SKY",
        "type": "Reflecting Pool Citadel",
        "image": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
        "description": "Nicknamed the 'Palace in the Sky', perched above the Thimphu valley overlooking apple orchards with monumental cantilevered indoor pools."
      },
      {
        "id": "como-uma-paro",
        "name": "COMO Uma Paro",
        "location": "Paro Valley, Bhutan",
        "reviewScore": "9.8 · PINE VALLEY SANCTUARY",
        "type": "Himalayan Villa Resort",
        "image": "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop",
        "description": "Twenty-nine rooms and luxury private villas surrounded by pine trees, featuring authentic Bhutanese craftsmanship and COMO Shambhala wellness."
      },
      {
        "id": "gangtey-lodge",
        "name": "Gangtey Lodge",
        "location": "Phobjikha Valley, Bhutan",
        "reviewScore": "9.8 · GLACIAL VALLEY RETREAT",
        "type": "Luxury Farmhouse Lodge",
        "image": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=800&auto=format&fit=crop",
        "description": "Overlooking the pristine Phobjikha glacial valley with freestanding rolltop bathtubs, roaring fireplaces, and panoramic views of grazing black-necked cranes."
      }
    ],
    "faqs": [
      {
        "id": "faq-bhutan-visa",
        "question": "How do I get a Bhutan visa?",
        "answer": "All international visitors (except Indian nationals) require a visa processed in advance through a licensed tour operator. ELARA manages your complete visa submission and clearance automatically."
      },
      {
        "id": "faq-bhutan-flights",
        "question": "How do we fly into Bhutan?",
        "answer": "Flights into Paro Airport (PBH) are operated by Drukair and Bhutan Airlines from hubs like Bangkok, Delhi, Singapore, Kathmandu, and Kolkata. The flight features jaw-dropping views of Mount Everest."
      },
      {
        "id": "faq-bhutan-tigers-nest",
        "question": "How difficult is the Tiger's Nest hike?",
        "answer": "The hike takes roughly 4 to 5 hours round trip, climbing approximately 700 meters through pine forest. It requires moderate physical fitness, but you set your own leisurely pace."
      },
      {
        "id": "faq-bhutan-food",
        "question": "What is Bhutanese food like?",
        "answer": "Traditional Bhutanese food is famous for its national dish, Ema Datshi (chillies cooked in local cow or yak cheese). Luxury lodges also offer exquisite international, Indian, and continental fine dining."
      },
      {
        "id": "faq-bhutan-currency",
        "question": "What currency is used in Bhutan?",
        "answer": "The Bhutanese Ngultrum (BTN) is pegged 1:1 to the Indian Rupee. Credit cards are accepted at all luxury lodges, and US dollars are widely accepted."
      },
      {
        "id": "faq-bhutan-guide",
        "question": "Are guides mandatory in Bhutan?",
        "answer": "Yes, Bhutanese government policy requires all tourists to be accompanied by a licensed local guide and driver. ELARA provides senior heritage guides who act as cultural interpreters."
      },
      {
        "id": "faq-bhutan-climate",
        "question": "What is the climate like across the valleys?",
        "answer": "Valleys vary greatly: Punakha is subtropical and warm, while Paro and Thimphu are temperate. Layered clothing (fine cashmere, fleece, and rain shells) is recommended."
      },
      {
        "id": "faq-bhutan-festivals",
        "question": "Can we plan our trip around a Tshechu festival?",
        "answer": "Yes, we frequently arrange expeditions to align with the sacred Paro, Thimphu, or Punakha Tshechus, where monks in silk robes perform sacred mask dances."
      }
    ]
  },
  "nepal": {
    "id": "nepal",
    "name": "Nepal",
    "continentId": "asia",
    "continentName": "Asia",
    "title": "Expeditions to Nepal",
    "tagline": "Rooftop of the World & Sacred Pagoda Kingdoms",
    "leadParagraph": "Stand in awe before the snow-capped amphitheater of the high Himalayas, wander through medieval Newari palace squares of the Kathmandu Valley, and track one-horned rhinos in Chitwan.",
    "extendedText": [
      "Nepal is where the sacred earth touches the heavens. For centuries, the Kathmandu Valley was divided into three rival royal Malla kingdoms — Kathmandu, Patan, and Bhaktapur — whose artists built golden pagodas and wood-carved palace squares of staggering beauty.",
      "With ELARA, you experience the Himalayas from private helicopter charters landing on secret high-altitude ridges for champagne breakfasts before the crowds awake, combined with stays in living museum hotels that preserve ancient Newari architecture."
    ],
    "coordinates": "27°42'N 85°20'E · KATHMANDU SACRED VALLEY",
    "collageImages": [
      {
        "url": "https://images.unsplash.com/photo-1516815231560-8f41ec531527?q=80&w=800&auto=format&fit=crop",
        "caption": "Mount Everest Sunrise Panorama over the Himalayas",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Swayambhunath_2018.jpg/1280px-Swayambhunath_2018.jpg",
        "caption": "Swayambhunath Stupa Sacred Buddha Eyes & Prayer Flags",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/View_of_Bhaktapur_Durbar_Square.jpg/1280px-View_of_Bhaktapur_Durbar_Square.jpg",
        "caption": "Bhaktapur Medieval Malla Palace & Stone Pagodas",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Phewa_lake%2C_Pokhara.jpg/1280px-Phewa_lake%2C_Pokhara.jpg",
        "caption": "Phewa Lake Pokhara with Annapurna Range & Fishtail Peak",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "kingdom-of-the-himalayas",
        "title": "Kingdom of the Himalayas: Everest & Kathmandu",
        "duration": "10 Days / 9 Nights",
        "category": "Himalayan Aviation & Living Antiquity",
        "summary": "Private helicopter flight to Everest Base Camp, exploring the medieval pagoda squares of Bhaktapur and Patan, and peaceful retreat in the Pokhara lake valley.",
        "image": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop",
        "badge": "NEPAL · FULLY CUSTOMISABLE",
        "route": [
          "Kathmandu",
          "Everest Helicopter",
          "Bhaktapur",
          "Pokhara",
          "Phewa Lake"
        ],
        "highlights": [
          "Private helicopter landing at Kongde Ri for a champagne breakfast overlooking Everest",
          "Private walkthrough of Patan Museum with its lead architectural conservator",
          "Sunrise boat cruise across Phewa Lake with Mount Machapuchare reflections"
        ]
      },
      {
        "id": "sacred-malla-kingdoms",
        "title": "Sacred Malla Kingdoms of Kathmandu Valley",
        "duration": "8 Days / 7 Nights",
        "category": "Medieval UNESCO Art & Newari Architecture",
        "summary": "Immerse yourself deeply in the art, ancient terracotta palaces, and monastic traditions of Kathmandu, Patan, and Bhaktapur.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/8/89/Patan_durbar_square.jpg",
        "badge": "NEPAL · FULLY CUSTOMISABLE",
        "route": [
          "Kathmandu",
          "Patan",
          "Bhaktapur",
          "Boudhanath",
          "Changu Narayan"
        ],
        "highlights": [
          "Private audience with Newari master woodcarvers and bronze casters",
          "Dawn circumambulation of Boudhanath Stupa alongside Tibetan pilgrims",
          "Staying at the legendary Dwarika's Hotel, a living museum of ancient woodwork"
        ]
      },
      {
        "id": "annapurna-mountain-retreat",
        "title": "Annapurna Sanctum & Jungle Wildlife",
        "duration": "11 Days / 10 Nights",
        "category": "Mountain Trails & Wildlife Conservation",
        "summary": "Combine Himalayan luxury mountain lodge retreats in the Annapurna foothills with private safari tracking of wild Bengal tigers and rhinos in Chitwan.",
        "image": "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=800&auto=format&fit=crop",
        "badge": "NEPAL · FULLY CUSTOMISABLE",
        "route": [
          "Kathmandu",
          "Pokhara",
          "Annapurna Foothills",
          "Chitwan National Park"
        ],
        "highlights": [
          "Gentle scenic walking between luxury mountain lodges with views of Fishtail Peak",
          "Boat safari along the Rapti River tracking gharial crocodiles and rhinos",
          "Private dinner by candlelight in the Tharu indigenous forest courtyards"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-nepal",
        "title": "Best time to visit Nepal",
        "summary": "October to December for sparkling mountain skies; March to April for rhododendrons.",
        "details": [
          "Autumn (October to December) offers the clearest skies of the year with crisp, dry air and magnificent snow-capped mountain views across all elevations.",
          "Spring (March to May) warms the valleys and brings dramatic blooms of pink and scarlet rhododendrons across the foothills."
        ]
      },
      {
        "id": "everest-aviation",
        "title": "Private Everest helicopter expeditions",
        "summary": "Reaching the heights of the world in complete comfort.",
        "details": [
          "Our private Airbus H125 B3e helicopters are operated by senior alpine rescue pilots. You lift off from Kathmandu at dawn, fly along the Himalayan wall, and land at high vantage points for breakfast with unobstructed views of Everest, Lhotse, and Ama Dablam.",
          "Supplemental oxygen systems and precision weather-window monitoring guarantee absolute comfort and safety."
        ]
      },
      {
        "id": "stupa-etiquette",
        "title": "Sacred circumambulation (Kora) protocol",
        "summary": "Walking with reverence in Buddhist and Hindu sanctuaries.",
        "details": [
          "When walking around sacred Buddhist stupas like Boudhanath or Swayambhunath, tradition dictates circling in a clockwise direction (sunwise).",
          "Spin prayer wheels only in a clockwise direction while passing, and dress with modesty in temple courtyards."
        ]
      },
      {
        "id": "newari-woodcraft",
        "title": "Living Newari architectural heritage",
        "summary": "Centuries of intricate brick and wood mastery.",
        "details": [
          "The indigenous Newari craftsmen of the Kathmandu Valley are legendary for their latticed wooden windows, carved strut deities, and terracotta tilework.",
          "At Dwarika's Hotel, thousands of authentic 13th to 18th-century carved wood artifacts were rescued and restored over 30 years to create one of the world's most breathtaking hotels."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "the-dwarikas-hotel",
        "name": "The Dwarika's Hotel",
        "location": "Kathmandu Valley, Nepal",
        "reviewScore": "9.9 · LIVING MUSEUM",
        "type": "Historic Heritage Sanctuary",
        "image": "https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=800&auto=format&fit=crop",
        "description": "A living museum hotel created to preserve Nepal's rich Newari architectural heritage, featuring intricate 14th-century carved wood and royal courtyard pools."
      },
      {
        "id": "the-pavilions-himalayas",
        "name": "The Pavilions Himalayas Lake View",
        "location": "Pokhara, Nepal",
        "reviewScore": "9.8 · ECO LUXURY",
        "type": "Mountain Tented Villas",
        "image": "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=800&auto=format&fit=crop",
        "description": "Accessible by boat across Phewa Lake, eight boutique luxury villas set against organic farmland with direct views of the majestic Annapurna mountain range."
      },
      {
        "id": "tiger-tops-tharu",
        "name": "Tiger Tops Tharu Lodge",
        "location": "Chitwan National Park, Nepal",
        "reviewScore": "9.7 · WILDERNESS LODGE",
        "type": "Eco Wildlife Sanctuary",
        "image": "https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=800&auto=format&fit=crop",
        "description": "A pioneer of ethical Asian elephant conservation and walking safaris, situated in tranquil rural farmland bordering the royal rhinos of Chitwan."
      },
      {
        "id": "the-happy-house",
        "name": "The Happy House",
        "location": "Phaplu, Everest Region",
        "reviewScore": "9.8 · SHERPA HERITAGE",
        "type": "Himalayan Mountain Retreat",
        "image": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800&auto=format&fit=crop",
        "description": "The former mountain home of Sir Edmund Hillary, nestled in the pine-scented Solukhumbu valley, offering intimate Sherpa hospitality and wood fires."
      }
    ],
    "faqs": [
      {
        "id": "faq-nepal-visa",
        "question": "How do I get a visa for Nepal?",
        "answer": "Visas on arrival are available at Tribhuvan International Airport (KTM) in Kathmandu for most nationalities; check current government entry guidelines before travel."
      },
      {
        "id": "faq-nepal-fitness",
        "question": "Do I need to be an experienced hiker to enjoy Nepal?",
        "answer": "Not at all. While Nepal is world-famous for mountaineering, our luxury cultural itineraries focus on heritage cities, private helicopter flights, and leisurely valley walks with no strenuous trekking required."
      },
      {
        "id": "faq-nepal-altitude",
        "question": "Is altitude sickness a concern on cultural trips?",
        "answer": "Kathmandu sits at approximately 1,400 meters and Pokhara at 820 meters, well below any altitude sickness risk. On high-altitude helicopter landings, brief stops with supplemental oxygen ensure total comfort."
      },
      {
        "id": "faq-nepal-domestic-flights",
        "question": "How reliable are domestic flights in Nepal?",
        "answer": "Mountain weather can occasionally cause delays on small domestic flights. For this reason, ELARA utilizes private chartered helicopters and premium private vehicles to ensure predictable scheduling."
      },
      {
        "id": "faq-nepal-currency",
        "question": "What currency is used in Nepal?",
        "answer": "The Nepalese Rupee (NPR) is the local currency. Credit cards are accepted in luxury hotels and fine dining establishments. We assist you with currency conversion for local craft shopping."
      },
      {
        "id": "faq-nepal-cuisine",
        "question": "What is Nepalese cuisine like?",
        "answer": "Nepalese cuisine features flavorful steamed dumplings (Momos), Newari spiced meats, and the traditional Dal Bhat (lentil soup with spiced seasonal vegetables and steamed rice), alongside world-class international cuisine."
      },
      {
        "id": "faq-nepal-combine",
        "question": "Can Nepal be combined with Bhutan or India?",
        "answer": "Yes! Direct flights connect Kathmandu with Delhi, Varanasi, and Paro (Bhutan), making an integrated Himalayan and Indian subcontinent journey seamless."
      },
      {
        "id": "faq-nepal-shopping",
        "question": "What are the best cultural artifacts to bring home?",
        "answer": "Nepal is renowned for genuine hand-spun pashmina shawls, singing bowls, Tibetan thangka scroll paintings, and hand-knotted Himalayan wool carpets."
      }
    ]
  }
};
