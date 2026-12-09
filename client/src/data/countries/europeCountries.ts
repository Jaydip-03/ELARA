import type { CountryData } from "./types";

export const EUROPE_COUNTRIES: Record<string, CountryData> = {
  "italy": {
    "id": "italy",
    "name": "Italy",
    "continentId": "europe",
    "continentName": "Europe",
    "title": "Expeditions to Italy",
    "tagline": "Roman Antiquity, Renaissance Palazzos & Amalfi Terraces",
    "leadParagraph": "Stand alone beneath the dome of the Pantheon before Rome awakens, unlock private Medici archives in Florence with senior Renaissance art historians, and cruise the cliffs of Amalfi aboard private Riva yachts.",
    "extendedText": [
      "Italy is the crucible of Western art and classical architecture. Beyond the grand public piazzas lies an intimate private world: noble palazzos owned by the same Venetian patrician families for six hundred years, subterranean Roman aqueducts, and vineyard monasteries perched over the Tyrrhenian Sea.",
      "Experience Rome's classical monuments, quiet evening walks overlooking the Roman Forum, and stays in restored historic cloisters."
    ],
    "coordinates": "41°53'N 12°29'E · ROME IMPERIAL CORRIDOR",
    "collageImages": [
      {
        "url": "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800&auto=format&fit=crop",
        "caption": "The Monumental Colosseum & Roman Forum at Sunrise",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1543429776-2782fc8e1acd?q=80&w=800&auto=format&fit=crop",
        "caption": "Brunelleschi's Renaissance Duomo Dome, Florence",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop",
        "caption": "Vertical Pastel Palazzos & Sea Cliffs of Positano",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?q=80&w=800&auto=format&fit=crop",
        "caption": "Gondolas Moored along the Grand Canal, Venice",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "grand-tour-rome-florence-venice",
        "title": "The Grand Renaissance Tour: Rome, Florence & Venice",
        "duration": "12 Days / 11 Nights",
        "category": "Classical Antiquity & Renaissance Masters",
        "summary": "Early-morning Sistine Chapel visits, guided walkthroughs of the Uffizi Gallery, and quiet palazzo canals in Venice.",
        "image": "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?q=80&w=800&auto=format&fit=crop",
        "badge": "ITALY · FULLY CUSTOMISABLE",
        "route": [
          "Rome",
          "Tuscany Val d'Orcia",
          "Florence",
          "Venice"
        ],
        "highlights": [
          "Early-morning entry to the Vatican Museums and Sistine Chapel",
          "Private wine blending atelier at a medieval Chianti castle estate",
          "Private mahogany water taxi and hidden garden walking tour in Venice"
        ]
      },
      {
        "id": "amalfi-capri-coastal-odyssey",
        "title": "Amalfi Coast, Capri & Pompeii Antiquity",
        "duration": "9 Days / 8 Nights",
        "category": "Cliffside Glamour & Roman Excavations",
        "summary": "Cruise the Faraglioni rocks of Capri on a private Riva yacht, walk the preserved Roman streets of Pompeii with lead archaeologists, and stay in cliffside Ravello.",
        "image": "https://images.unsplash.com/photo-1516550893923-42d28e5677af?q=80&w=800&auto=format&fit=crop",
        "badge": "ITALY · FULLY CUSTOMISABLE",
        "route": [
          "Naples",
          "Pompeii",
          "Positano",
          "Ravello",
          "Capri Island"
        ],
        "highlights": [
          "Private access to locked Roman villas and frescoed baths at Pompeii",
          "Full-day wooden boat excursion around Capri and the Blue Grotto",
          "Private classical piano recital in the cliffside gardens of Villa Rufolo, Ravello"
        ]
      },
      {
        "id": "sicily-norman-baroque",
        "title": "Sicily: Ancient Greek Temples & Norman Palaces",
        "duration": "10 Days / 9 Nights",
        "category": "Ancient Magna Graecia & Sicilian Baroque",
        "summary": "Stand before the golden Doric temples of Agrigento, explore the gilded Byzantine mosaics of Monreale, and stay in converted aristocratic wine fiefdoms beneath Mount Etna.",
        "image": "https://images.unsplash.com/photo-1527838832700-5059252407fa?q=80&w=800&auto=format&fit=crop",
        "badge": "ITALY · FULLY CUSTOMISABLE",
        "route": [
          "Palermo",
          "Monreale",
          "Valley of the Temples",
          "Taormina",
          "Mount Etna"
        ],
        "highlights": [
          "Private torch-lit evening walk through the Valley of the Temples in Agrigento",
          "Helicopter flight over the active volcanic craters of Mount Etna",
          "Private cooking atelier hosted by a Sicilian Duchess inside her seaside palace"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-italy",
        "title": "Best time to visit Italy",
        "summary": "April to June and September to October offer mild weather and vibrant harvests.",
        "details": [
          "Spring (April to June) and Autumn (September to October) are the most glorious seasons in Italy, with comfortable touring temperatures (18°C to 24°C), blooming gardens, and autumn truffle and wine harvests.",
          "Summer (July and August) is wonderful for coastal yachting and seaside retreats in Amalfi, Capri, and Sardinia."
        ]
      },
      {
        "id": "after-hours-vatican",
        "title": "Early-morning visits at the Vatican",
        "summary": "Experiencing Michelangelo's frescoes in serene silence.",
        "details": [
          "During public hours, the Vatican Museums welcome up to 25,000 visitors daily. Booking early-morning timed entries helps experience the galleries and Sistine Chapel with fewer crowds."
        ]
      },
      {
        "id": "italian-gastronomy-terroir",
        "title": "Hyper-regional culinary philosophies",
        "summary": "From Piedmont white truffles to Campania buffalo mozzarella.",
        "details": [
          "Italian food is fiercely regional: Roman carbonara and cacio e pepe; Tuscan bistecca alla fiorentina; Emilian Parmigiano Reggiano aged 36 months; and southern coastal crudo drizzled with extra virgin olive oil. We arrange private dining with Michelin-starred chefs in historical palace cellars."
        ]
      },
      {
        "id": "high-speed-rail",
        "title": "Frecciarossa executive class rail travel",
        "summary": "Effortless city-to-city travel between historic centers.",
        "details": [
          "Italy's high-speed rail connects central Rome to Florence in just 90 minutes, and Florence to Venice in two hours. We reserve Executive Class carriages featuring private leather swivel armchairs and station porter luggage transfers."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "villa-deste",
        "name": "Villa d'Este",
        "location": "Lake Como, Italy",
        "reviewScore": "9.9 · RENAISSANCE GRANDEUR",
        "type": "16th-Century Cardinal's Palace",
        "image": "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop",
        "description": "Built in 1568 as the summer residence of Cardinal Tolomeo Gallio, set amidst 25 acres of Renaissance gardens on Lake Como with a floating swimming pool."
      },
      {
        "id": "hotel-de-russie",
        "name": "Hotel de Russie",
        "location": "Rome, Italy",
        "reviewScore": "9.8 · SECRET ROMAN GARDEN",
        "type": "Neoclassical Palazzo",
        "image": "https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?q=80&w=800&auto=format&fit=crop",
        "description": "Located between the Spanish Steps and Piazza del Popolo, famous for its terraced Secret Garden designed by Giuseppe Valadier and private garden dining."
      },
      {
        "id": "belmond-hotel-caruso",
        "name": "Belmond Hotel Caruso",
        "location": "Ravello, Amalfi Coast, Italy",
        "reviewScore": "9.9 · CLIFFTOP CITADEL",
        "type": "11th-Century Restored Palace",
        "image": "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=800&auto=format&fit=crop",
        "description": "Perched 350 meters above the Tyrrhenian Sea in Ravello, featuring original frescoed ceilings, marble colonnades, and an infinity pool that seems to float in the sky."
      },
      {
        "id": "aman-venice",
        "name": "Aman Venice",
        "location": "Grand Canal, Venice, Italy",
        "reviewScore": "9.9 · PATRICIAN PALAZZO",
        "type": "16th-Century Palazzo Papadopoli",
        "image": "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop",
        "description": "Set inside Palazzo Papadopoli with original Tiepolo frescoes, gilded mirrors, and rare private water gardens along the Grand Canal."
      }
    ],
    "faqs": [
      {
        "id": "faq-italy-visa",
        "question": "Do I need a visa to enter Italy?",
        "answer": "Italy is part of the European Schengen Area. US, UK, Canadian, and Australian passport holders can travel visa-free for up to 90 days within any 180-day period."
      },
      {
        "id": "faq-italy-dress-code",
        "question": "What is the dress code for Italian churches and cathedrals?",
        "answer": "Shoulders and knees must be covered when entering Catholic basilicas and churches (including St. Peter's and Florence's Duomo). A light shawl or linen scarf is recommended."
      },
      {
        "id": "faq-italy-crowds",
        "question": "How does ELARA avoid crowds in popular cities like Rome and Florence?",
        "answer": "Timed early-morning tickets and guided routes help navigate the Vatican, Colosseum, and Uffizi Gallery outside peak midday crowds."
      },
      {
        "id": "faq-italy-currency",
        "question": "What currency is used in Italy?",
        "answer": "The Euro (€) is the official currency. Major credit cards (Visa, Mastercard, Amex) are accepted almost everywhere."
      },
      {
        "id": "faq-italy-driving",
        "question": "Should I rent a car to explore Tuscany or Amalfi?",
        "answer": "In historical cities and narrow cliffside coastal roads like Amalfi, driving can be stressful due to restricted traffic zones (ZTL) and steep terrain. Chauffeur transfers are a practical alternative."
      },
      {
        "id": "faq-italy-tipping",
        "question": "What are tipping customs in Italy?",
        "answer": "Tipping is not strictly required as a service charge (coperto or servizio) is often included. Leaving 5% to 10% in cash for exceptional service at fine dining restaurants is customary and appreciated."
      },
      {
        "id": "faq-italy-wine-shipping",
        "question": "Can I ship wine back home from private vineyard tastings?",
        "answer": "Yes. All private estates we partner with in Montalcino, Chianti, and Barolo manage temperature-controlled international door-to-door shipping and customs clearance for your cellar."
      },
      {
        "id": "faq-italy-duration",
        "question": "How long should I spend in Italy?",
        "answer": "A classic Rome, Tuscany, and Florence trip takes 9 to 10 days. Adding Venice or the Amalfi Coast creates a comprehensive 12 to 14-day itinerary."
      }
    ]
  },
  "greece": {
    "id": "greece",
    "name": "Greece",
    "continentId": "europe",
    "continentName": "Europe",
    "title": "Expeditions to Greece",
    "tagline": "Acropolis Antiquities, Aegean Archipelagos & Cliff Cloisters",
    "leadParagraph": "Stand at dawn before the sunlit Pentelic marble columns of the Parthenon in Athens, sail through the secluded coves of the Cyclades aboard private yachts, and visit the monasteries of Meteora.",
    "extendedText": [
      "Greece is the birthplace of philosophy, drama, and classical democracy. From the high sacred terrace of Delphi overlooking olive-carpeted valleys to the volcanic cliffside whitewashed architecture of Santorini, its heritage is etched into stone and sea.",
      "With ELARA, you explore ancient Mycenaean citadels with senior classical archaeologists, dock in hidden coves accessible only by sea, and dine under the stars with private sommeliers pouring ancient Assyrtiko vintages."
    ],
    "coordinates": "37°58'N 23°43'E · ATHENS ACROPOLIS MONUMENT",
    "collageImages": [
      {
        "url": "https://images.unsplash.com/photo-1555993539-1732b0258235?q=80&w=800&auto=format&fit=crop",
        "caption": "The Parthenon Temple atop the Sacred Rock of the Acropolis",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800&auto=format&fit=crop",
        "caption": "Iconic Blue-Domed Whitewashed Churches, Oia, Santorini",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=800&auto=format&fit=crop",
        "caption": "Meteora Byzantine Monasteries atop Towering Stone Pillars",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800&auto=format&fit=crop",
        "caption": "Mount Parnassus Valley & The Sacred Oracle Sanctuary of Delphi",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "classical-athens-cyclades",
        "title": "Classical Antiquity & The Cycladic Islands",
        "duration": "11 Days / 10 Nights",
        "category": "Ancient Archaeology & Aegean Luxury",
        "summary": "Private dawn tour of the Acropolis, private catamaran sailing through hidden coves of Milos and Paros, and cliffside sunsets in Santorini.",
        "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop",
        "badge": "GREECE · FULLY CUSTOMISABLE",
        "route": [
          "Athens",
          "Milos",
          "Paros",
          "Santorini"
        ],
        "highlights": [
          "Private sunrise walking tour of the Acropolis with lead restoration scholars",
          "Private catamaran charter exploring the sea caves of Kleftiko in Milos",
          "Private volcanic wine tasting at an amphitheater vineyard in Santorini"
        ]
      },
      {
        "id": "sacred-sanctuaries-meteora-delphi",
        "title": "The Oracle of Delphi & Monasteries of Meteora",
        "duration": "8 Days / 7 Nights",
        "category": "Mountain Mythology & Byzantine Antiquity",
        "summary": "Ascend to the navel of the ancient world at Delphi, hike between the suspended monasteries of Meteora, and stay in mountain chalets.",
        "image": "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?q=80&w=800&auto=format&fit=crop",
        "badge": "GREECE · FULLY CUSTOMISABLE",
        "route": [
          "Athens",
          "Delphi",
          "Meteora",
          "Pelion Coast"
        ],
        "highlights": [
          "Private morning access to the Temple of Apollo and ancient amphitheater in Delphi",
          "Private sunset tour of the monastic hermitage caves of Meteora",
          "Organic olive oil harvesting masterclass in the ancient groves of Amfissa"
        ]
      },
      {
        "id": "peloponnese-mycenae-sparta",
        "title": "The Peloponnese: Mycenae, Epidaurus & Byzantine Mystras",
        "duration": "9 Days / 8 Nights",
        "category": "Homeric Citadels & Venetian Fortresses",
        "summary": "Pass through the Lion Gate of Mycenae, test the acoustics of Epidaurus theater, and wander the medieval ghost city of Mystras.",
        "image": "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=800&auto=format&fit=crop",
        "badge": "GREECE · FULLY CUSTOMISABLE",
        "route": [
          "Athens",
          "Nafplio",
          "Mycenae",
          "Epidaurus",
          "Monemvasia"
        ],
        "highlights": [
          "Private acoustics demonstration inside the 4th-century BC theater of Epidaurus",
          "Private exploration of the medieval fortress rock island of Monemvasia",
          "Stay at Amanzoe with private beach cabanas overlooking the Aegean"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-greece",
        "title": "Best time to visit Greece",
        "summary": "May to June and September to October for warm seas and uncrowded ruins.",
        "details": [
          "Late spring (May to June) and early autumn (September to October) provide ideal Mediterranean conditions: warm Aegean waters for swimming, pleasant temperatures for exploring ancient ruins, and fewer crowds.",
          "Summer (July and August) brings festive island energy and warm breezes (the Meltemi wind), perfect for private yacht charters."
        ]
      },
      {
        "id": "island-hopping-yachting",
        "title": "Private yacht charters vs public ferries",
        "summary": "Reaching untouched bays and secluded Aegean ports.",
        "details": [
          "While high-speed ferries connect major islands, private motor yachts or catamarans allow you to anchor in deserted emerald coves, swim into sea caves, and dock at quiet island ports without baggage lines."
        ]
      },
      {
        "id": "greek-gastronomy-wine",
        "title": "The Aegean culinary tradition & volcanic wines",
        "summary": "Cold-pressed extra virgin oils, grilled seafood, and ancient grape varieties.",
        "details": [
          "Greek gastronomy is founded on hyper-fresh Mediterranean ingredients: wild mountain greens (horta), fresh octopus grilled over olive wood embers, and aged barrel feta.",
          "In Santorini, the volcanic soil produces mineral-rich Assyrtiko wines from basket-pruned vines (kouloura) that have grown in the ash for four centuries."
        ]
      },
      {
        "id": "acropolis-preservation",
        "title": "Visiting the Acropolis at dawn",
        "summary": "Bypassing the heat and daytime lines with senior scholars.",
        "details": [
          "The Acropolis can become intensely hot and crowded by midday. Our private tours enter at 8:00 AM sharp as the morning light illuminates the marble columns, accompanied by university historians who explain the optical refinements of the Parthenon."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "amanzoe",
        "name": "Amanzoe",
        "location": "Porto Heli, Peloponnese, Greece",
        "reviewScore": "9.9 · MODERN ACROPOLIS",
        "type": "Hilltop Colonnaded Pavilions",
        "image": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800&auto=format&fit=crop",
        "description": "Designed by Ed Tuttle, drawing inspiration from classical Greek temple architecture with soaring marble colonnades, private pool pavilions, and panoramic 360-degree Aegean views."
      },
      {
        "id": "mystique-santorini",
        "name": "Mystique, a Luxury Collection Hotel",
        "location": "Oia, Santorini, Greece",
        "reviewScore": "9.8 · CALDERA RETREAT",
        "type": "Cliffside Cycladic Cave Suites",
        "image": "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop",
        "description": "Carved into the rugged caldera cliffs of Oia, featuring curved whitewashed stone architecture, secluded private infinity plunge pools, and open-air sunset dining."
      },
      {
        "id": "hotel-grande-bretagne",
        "name": "Hotel Grande Bretagne",
        "location": "Syntagma Square, Athens, Greece",
        "reviewScore": "9.8 · HISTORIC LANDMARK",
        "type": "19th-Century Neoclassical Palace",
        "image": "https://images.unsplash.com/photo-1565182999561-18d7dc61c393?q=80&w=800&auto=format&fit=crop",
        "description": "Athens' most storied luxury hotel since 1874, offering rooftop restaurant views directly facing the illuminated Parthenon across the city skyline."
      },
      {
        "id": "canaves-oia-epitome",
        "name": "Canaves Oia Epitome",
        "location": "Ammoudi Bay, Santorini, Greece",
        "reviewScore": "9.8 · MODERN CYCLADIC",
        "type": "Luxury Stone Villa Resort",
        "image": "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800&auto=format&fit=crop",
        "description": "Perched above the picturesque fishing village of Ammoudi Bay, constructed from dark volcanic stone and bleached timber with private horizon pools."
      }
    ],
    "faqs": [
      {
        "id": "faq-greece-visa",
        "question": "Do I need a visa for Greece?",
        "answer": "Greece is a member of the Schengen Area. US, UK, Canadian, and Australian passport holders can enter without a visa for stays up to 90 days within any 180-day period."
      },
      {
        "id": "faq-greece-ferries",
        "question": "What is the best way to travel between Greek islands?",
        "answer": "For maximum comfort and flexibility, we arrange private helicopter transfers or private chartered yachts. For longer distances, business-class hydrofoils or short domestic flights are utilized."
      },
      {
        "id": "faq-greece-walking-acropolis",
        "question": "Is the Acropolis accessible for travelers with mobility concerns?",
        "answer": "The Acropolis features marble stairs that can be slippery. There is an elevator available for visitors with mobility impairments, and our private guides ensure a gentle, assisted pace."
      },
      {
        "id": "faq-greece-currency",
        "question": "What currency is accepted in Greece?",
        "answer": "The Euro (€) is the currency of Greece. Credit cards are accepted widely, but having some cash is helpful for small island seaside tavernas."
      },
      {
        "id": "faq-greece-weather-heat",
        "question": "How hot does it get in summer?",
        "answer": "In July and August, temperatures in Athens and mainland ruins can reach 35°C to 38°C. On the islands, coastal breezes keep the air cooler. We schedule all historical explorations during morning and twilight hours."
      },
      {
        "id": "faq-greece-meteora-dress",
        "question": "What is the dress code for Meteora monasteries?",
        "answer": "Active monasteries enforce a strict dress code: men must wear long trousers, and women must wear long skirts (available as wraps at the monastery entrance) and have covered shoulders."
      },
      {
        "id": "faq-greece-combine",
        "question": "Can Greece be combined with Italy or Turkey?",
        "answer": "Yes! Direct flights connect Athens with Rome, Milan, and Istanbul in under two hours, making multi-country ancient world itineraries very popular."
      },
      {
        "id": "faq-greece-duration",
        "question": "How many days should I allocate for Greece?",
        "answer": "We recommend 10 to 12 days to comfortably combine Athens with two or three distinct Cycladic islands or a mainland tour through Delphi and Meteora."
      }
    ]
  },
  "spain": {
    "id": "spain",
    "name": "Spain",
    "continentId": "europe",
    "continentName": "Europe",
    "title": "Expeditions to Spain",
    "tagline": "Moorish Palaces, Gothic Citadels & Gaudí Masterpieces",
    "leadParagraph": "Walk beneath the intricate carved stucco arches of the Alhambra by moonlight, immerse yourself in Antoni Gaudí's monumental Sagrada Família, and discover the flamenco courtyards of Seville.",
    "extendedText": [
      "Spain's cultural heritage is a luminous convergence of Islamic, Christian, and Jewish history. In Andalusia, eight centuries of Moorish al-Andalus architecture left behind courtyards with trickling fountains and intricate geometric arabesques.",
      "With ELARA, you enter the Alhambra's Nasrid Palaces after public gates close, tour private Rioja wine cellars with fourth-generation marquises, and savor private tapas tours guided by resident food historians through the historic quarters of Madrid and San Sebastián."
    ],
    "coordinates": "37°10'N 03°35'W · ALHAMBRA MOORISH PALACE",
    "collageImages": [
      {
        "url": "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?q=80&w=800&auto=format&fit=crop",
        "caption": "Intricate Moorish Arches in the Court of the Lions, Alhambra",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=800&auto=format&fit=crop",
        "caption": "Plaza de España & Royal Alcázar Ceramic Terraces, Seville",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1583422409516-2895a77efded?q=80&w=800&auto=format&fit=crop",
        "caption": "Gaudí's Modernisme Spire Facades of Sagrada Família, Barcelona",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?q=80&w=800&auto=format&fit=crop",
        "caption": "Medieval Stone Bridges & Alcázar Fortress of Toledo",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "andalusian-moorish-legacy",
        "title": "The Moorish Legacy: Seville, Córdoba & Granada",
        "duration": "10 Days / 9 Nights",
        "category": "Islamic Architecture & Flamenco Heritage",
        "summary": "Evening visits to the Alhambra's Nasrid Palaces, the horseshoe arches of Córdoba's Mezquita, and traditional flamenco in Seville.",
        "image": "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=800&auto=format&fit=crop",
        "badge": "SPAIN · FULLY CUSTOMISABLE",
        "route": [
          "Madrid",
          "Córdoba",
          "Seville",
          "Ronda",
          "Granada"
        ],
        "highlights": [
          "Guided evening visit to the Alhambra's Court of the Lions",
          "Private flamenco atelier inside a private 17th-century courtyard in Seville's Triana",
          "Architectural study of Córdoba's 856 jasper and onyx columns in the Mezquita"
        ]
      },
      {
        "id": "barcelona-gaudi-basque-country",
        "title": "Modernisme Architecture to Basque Gastronomy",
        "duration": "10 Days / 9 Nights",
        "category": "Avant-Garde Design & Michelin Gastronomy",
        "summary": "Explore Gaudí's private residential commissions in Barcelona before traveling to San Sebastián for pintxo crawls and private Michelin masterclasses.",
        "image": "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?q=80&w=800&auto=format&fit=crop",
        "badge": "SPAIN · FULLY CUSTOMISABLE",
        "route": [
          "Barcelona",
          "Rioja Wine Region",
          "San Sebastián",
          "Bilbao"
        ],
        "highlights": [
          "Private morning access to Casa Batlló and Sagrada Família before public crowds",
          "Private architectural tour of Frank Gehry's Guggenheim Museum in Bilbao",
          "Exclusive entry into an invitation-only private Basque gastronomic cooking society (Txoko)"
        ]
      },
      {
        "id": "royal-castile-toledo-madrid",
        "title": "Imperial Castile: Madrid, Toledo & Segovia",
        "duration": "8 Days / 7 Nights",
        "category": "Royal Habsburg Palaces & Roman Aqueducts",
        "summary": "Discover the Prado Museum with private art historians, the medieval walled citadels of Toledo, and the towering Roman aqueduct of Segovia.",
        "image": "https://images.unsplash.com/photo-1518638150340-f706e86654de?q=80&w=800&auto=format&fit=crop",
        "badge": "SPAIN · FULLY CUSTOMISABLE",
        "route": [
          "Madrid",
          "El Escorial",
          "Toledo",
          "Segovia"
        ],
        "highlights": [
          "Private morning viewing of Velázquez's Las Meninas in the Prado Museum",
          "Walking the intact medieval ramparts of Ávila and Segovia's fairytale Alcázar",
          "Private tasting of acorn-fed Jamón Ibérico de Bellota with master carvers"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-spain",
        "title": "Best time to visit Spain",
        "summary": "March to June and September to November offer pleasant temperatures.",
        "details": [
          "Spring (April to June) brings vibrant festivals like Seville's Feria de Abril and ideal weather across Andalusia and central Spain.",
          "Autumn (September to November) brings comfortable touring weather, wine grape harvests in Rioja and Priorat, and uncrowded coastal towns."
        ]
      },
      {
        "id": "after-hours-alhambra",
        "title": "Private evening access to the Alhambra",
        "summary": "The sound of water fountains under the Andalusian stars.",
        "details": [
          "The Alhambra receives millions of visitors annually. ELARA reserves exclusive nocturnal admissions to the Nasrid Palaces, where you walk through dimly lit carved archways accompanied only by the sound of trickling Moorish fountains and your private scholar."
        ]
      },
      {
        "id": "spanish-dining-hours",
        "title": "Adapting to the Spanish rhythm & dining hours",
        "summary": "Understanding the afternoon paseo and late dinners.",
        "details": [
          "Spain operates on its own relaxed schedule: lunch is the main meal of the day (served 1:30 PM to 4:00 PM), while dinner rarely begins before 8:30 PM or 9:00 PM. Our guides help you seamlessly embrace the afternoon aperitivo and evening tapas crawl."
        ]
      },
      {
        "id": "ave-high-speed-spain",
        "title": "AVE high-speed rail connections",
        "summary": "Crossing Spain smoothly at 310 km/h.",
        "details": [
          "Spain boasts Europe's longest high-speed rail network. Traveling from Madrid to Barcelona takes just 2.5 hours, and Madrid to Seville under 2.5 hours aboard quiet, comfortable Preferente carriages."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "finca-cortesin",
        "name": "Finca Cortesin",
        "location": "Casares, Andalusia, Spain",
        "reviewScore": "9.9 · ANDALUSIAN PALACE",
        "type": "Traditional Courtyard Resort",
        "image": "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?q=80&w=800&auto=format&fit=crop",
        "description": "Built in traditional Andalusian manor style around two grand courtyards with centuries-old terracotta tiles, manicured gardens, and Michelin-starred dining."
      },
      {
        "id": "mandarin-oriental-ritz-madrid",
        "name": "Mandarin Oriental Ritz, Madrid",
        "location": "Golden Triangle of Art, Madrid",
        "reviewScore": "9.8 · BELLE ÉPOQUE GRANDEUR",
        "type": "Historic Luxury Palace",
        "image": "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?q=80&w=800&auto=format&fit=crop",
        "description": "Commissioned by King Alfonso XIII in 1910, adjacent to the Prado Museum, beautifully restored with soaring glass canopy ceilings and classical dining."
      },
      {
        "id": "cotton-house-barcelona",
        "name": "Cotton House Hotel",
        "location": "Eixample, Barcelona, Spain",
        "reviewScore": "9.7 · NEOCLASSICAL BOUTIQUE",
        "type": "19th-Century Cotton Guild Guildhouse",
        "image": "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?q=80&w=800&auto=format&fit=crop",
        "description": "The former headquarters of the Cotton Textile Foundation, featuring a dramatic 1950s spiral staircase suspended from the ceiling and leafy courtyards."
      },
      {
        "id": "parador-de-granada",
        "name": "Parador de Granada",
        "location": "Alhambra Complex, Granada, Spain",
        "reviewScore": "9.8 · INSIDE THE ALHAMBRA",
        "type": "15th-Century Catholic Monastery",
        "image": "https://images.unsplash.com/photo-1509233725247-49e657c54213?q=80&w=800&auto=format&fit=crop",
        "description": "Located directly within the Alhambra palace grounds in a 15th-century convent built by the Catholic Monarchs on a former Nasrid palace, overlooking the Generalife gardens."
      }
    ],
    "faqs": [
      {
        "id": "faq-spain-visa",
        "question": "Do I need a visa to visit Spain?",
        "answer": "Spain is in the European Schengen Zone. US, UK, Canadian, and Australian citizens do not need a visa for tourist visits under 90 days in any 180-day period."
      },
      {
        "id": "faq-spain-alhambra-tickets",
        "question": "How difficult is it to get tickets for the Alhambra?",
        "answer": "Alhambra tickets frequently sell out months in advance due to strict daily visitor limits. With ELARA, your private access and tickets are secured the moment your journey is confirmed."
      },
      {
        "id": "faq-spain-rail",
        "question": "Is high-speed rail better than domestic flights in Spain?",
        "answer": "Yes, significantly so. Spain's AVE high-speed trains travel city-center to city-center at 300 km/h with spacious seating and no airport security lines."
      },
      {
        "id": "faq-spain-flamenco",
        "question": "Where is the most authentic flamenco found?",
        "answer": "The cradle of flamenco is in Andalusia, specifically Seville, Jerez de la Frontera, and Granada. We arrange intimate performances in private historic palazzos rather than tourist tablaos."
      },
      {
        "id": "faq-spain-currency",
        "question": "What currency is used in Spain?",
        "answer": "The Euro (€) is the official currency. Contactless card payments are accepted almost everywhere, including taxis and market stalls."
      },
      {
        "id": "faq-spain-siesta",
        "question": "Does everything close during afternoon siesta?",
        "answer": "Major monuments, luxury department stores, and hotels remain open throughout the day. However, independent boutiques and small shops in smaller Andalusian towns often close between 2:00 PM and 5:00 PM."
      },
      {
        "id": "faq-spain-food",
        "question": "Can dietary restrictions be accommodated on tapas tours?",
        "answer": "Yes. Our private culinary guides curate custom tastings for gluten-free, pescatarian, or vegetarian preferences, ensuring you enjoy authentic Spanish flavors comfortably."
      },
      {
        "id": "faq-spain-duration",
        "question": "How many days should I plan for Spain?",
        "answer": "A classic itinerary combining Madrid, Andalusia (Seville and Granada), and Barcelona takes approximately 10 to 12 days. Adding the Basque country (San Sebastián) extends the trip to 14 days."
      }
    ]
  },
  "france": {
    "id": "france",
    "name": "France",
    "continentId": "europe",
    "continentName": "Europe",
    "title": "Expeditions to France",
    "tagline": "Loire Royal Châteaux, Mont-Saint-Michel & Provençal Terroir",
    "leadParagraph": "Walk through the gilded Hall of Mirrors at Versailles in private silence, explore fairytale moated châteaux of the Loire Valley, and witness the tidal abbey of Mont-Saint-Michel rising from the sea.",
    "extendedText": [
      "France is an empire of taste, architecture, and intellectual freedom. From the Gothic flying buttresses of centuries-old cathedrals to the renaissance estates of French royalty along the riverbanks of the Loire, history lives within every limestone wall.",
      "With ELARA, you enter the royal apartments of Versailles after the public gates have closed, enjoy private tastings inside legendary Premier Grand Cru cellars in Bordeaux, and stay in authentic luxury châteaux surrounded by private woodlands."
    ],
    "coordinates": "48°48'N 02°07'E · CHÂTEAU DE VERSAILLES PALACE",
    "collageImages": [
      {
        "url": "https://images.unsplash.com/photo-1549144511-f099e773c147?q=80&w=800&auto=format&fit=crop",
        "caption": "The Gilded Hall of Mirrors in the Royal Palace of Versailles",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop",
        "caption": "Château de Chambord Renaissance Roofline & Double-Helix Stairs",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1584646098378-0874589d76b1?q=80&w=800&auto=format&fit=crop",
        "caption": "Mont-Saint-Michel Tidal Abbey Island Rising from the Sea",
        "aspectRatio": "aspect-[4/5]"
      },
      {
        "url": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800&auto=format&fit=crop",
        "caption": "Lavender Fields & Sunlit Roman Aqueducts of Provence",
        "aspectRatio": "aspect-[4/5]"
      }
    ],
    "itineraries": [
      {
        "id": "versailles-loire-valley-chateaux",
        "title": "Royal Châteaux of the Loire & Versailles",
        "duration": "10 Days / 9 Nights",
        "category": "Royal Palaces & Renaissance Gardens",
        "summary": "Guided visits to Versailles, Loire Valley châteaux routes, and historic countryside estates.",
        "image": "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop",
        "badge": "FRANCE · FULLY CUSTOMISABLE",
        "route": [
          "Paris",
          "Versailles",
          "Chambord",
          "Chenonceau",
          "Amboise"
        ],
        "highlights": [
          "Private candlelit evening walkthrough of the Hall of Mirrors at Versailles",
          "Private boat cruise beneath the arches of Château de Chenonceau spanning the Cher River",
          "Tasting Vouvray and Chinon wines in limestone troglodyte cellars with resident aristocrats"
        ]
      },
      {
        "id": "normandy-mont-saint-michel",
        "title": "Normandy Heritage & Mont-Saint-Michel",
        "duration": "8 Days / 7 Nights",
        "category": "Tidal Medieval Monasteries & Coastal History",
        "summary": "Cross the tidal sands to Mont-Saint-Michel at low tide, explore the 1,000-year-old Bayeux Tapestry, and walk the D-Day landing beaches.",
        "image": "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=800&auto=format&fit=crop",
        "badge": "FRANCE · FULLY CUSTOMISABLE",
        "route": [
          "Paris",
          "Giverny",
          "Bayeux",
          "Omaha Beach",
          "Mont-Saint-Michel"
        ],
        "highlights": [
          "Private barefoot walking across the quicksand tidal bay to Mont-Saint-Michel with certified guides",
          "Private dawn visit to Claude Monet's waterlily gardens at Giverny before public hours",
          "Private historian analysis of the D-Day cliff fortifications at Pointe du Hoc"
        ]
      },
      {
        "id": "provence-cote-dazur",
        "title": "Provence Hilltop Villages to the French Riviera",
        "duration": "11 Days / 10 Nights",
        "category": "Provençal Terroir & Mediterranean Elegance",
        "summary": "Wander through purple lavender fields in the Luberon, discover Roman monuments in Arles, and cruise the dramatic calanques of the Mediterranean coast.",
        "image": "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=800&auto=format&fit=crop",
        "badge": "FRANCE · FULLY CUSTOMISABLE",
        "route": [
          "Avignon",
          "Gordes",
          "Saint-Rémy",
          "Aix-en-Provence",
          "Cannes",
          "Monaco"
        ],
        "highlights": [
          "Private truffle hunting in the oak woodlands of the Luberon with trained dogs",
          "Private boat excursion to the dramatic limestone sea cliffs of the Calanques National Park",
          "Private perfume formulation masterclass at a historic atelier in Grasse"
        ]
      }
    ],
    "planningItems": [
      {
        "id": "best-time-france",
        "title": "Best time to visit France",
        "summary": "May to June and September to October offer mild temperatures and grape harvests.",
        "details": [
          "Spring (May to June) and Autumn (September to October) provide the most pleasant weather for touring Paris, the Loire Valley, and wine regions, avoiding summer heatwaves.",
          "For the purple lavender bloom in Provence, mid-June to mid-July is the essential window."
        ]
      },
      {
        "id": "private-versailles-clearance",
        "title": "Timed visits to Versailles",
        "summary": "Experiencing the royal sun king palace in solitude.",
        "details": [
          "During normal hours, Versailles can see thousands of visitors in every gallery. Booking early timed slots helps experience the state apartments with fewer crowds."
        ]
      },
      {
        "id": "terroir-wine-classification",
        "title": "The French concept of Terroir",
        "summary": "Understanding the soul of French gastronomy.",
        "details": [
          "Terroir describes the combination of soil, slope, sunlight, and artisanal tradition that makes a wine or cheese unique to its specific hillside. Our private journeys connect you directly with winemakers who have tended the same vines for five generations."
        ]
      },
      {
        "id": "tgv-first-class",
        "title": "TGV inOUI First Class rail travel",
        "summary": "Connecting Paris to the provinces in under two hours.",
        "details": [
          "France's TGV network whisks you from central Paris to the Loire Valley (Tours) in 1 hour, to Bordeaux in 2 hours, and to Avignon (Provence) in 2.5 hours, with quiet first-class seating and door-to-door luggage handling."
        ]
      }
    ],
    "sanctuaries": [
      {
        "id": "les-sources-de-cheverny",
        "name": "Les Sources de Cheverny",
        "location": "Loire Valley, France",
        "reviewScore": "9.9 · WOODLAND CHÂTEAU",
        "type": "Château & Caudalie Wine Spa",
        "image": "https://images.unsplash.com/photo-1575517111478-7f6afd0973db?q=80&w=800&auto=format&fit=crop",
        "description": "A 18th-century noble château set within a 110-acre private forest and vineyard estate in the Loire Valley, featuring Caudalie vinotherapy spa treatments."
      },
      {
        "id": "la-bastide-de-gordes",
        "name": "Airelles Gordes, La Bastide",
        "location": "Gordes, Luberon, France",
        "reviewScore": "9.9 · PROVENÇAL PALACE",
        "type": "Hilltop Stone Palace",
        "image": "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=800&auto=format&fit=crop",
        "description": "Perched dramatically on the cliffside village of Gordes overlooking the Luberon valley, with 18th-century antique furnishings and olive grove terraces."
      },
      {
        "id": "le-meurice-paris",
        "name": "Le Meurice",
        "location": "Rue de Rivoli, Paris, France",
        "reviewScore": "9.8 · PALACE HOTEL",
        "type": "Opposite the Tuileries Garden",
        "image": "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=800&auto=format&fit=crop",
        "description": "The first palace hotel in Paris since 1835, where Salvador Dalí resided for months at a time, featuring Philippe Starck design and Alain Ducasse cuisine."
      },
      {
        "id": "auberge-saint-pierre",
        "name": "Auberge Saint-Pierre",
        "location": "Mont-Saint-Michel, France",
        "reviewScore": "9.7 · HISTORIC INN",
        "type": "14th-Century Half-Timbered House",
        "image": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop",
        "description": "Located within the fortified ramparts of Mont-Saint-Michel itself, offering atmospheric half-timbered rooms and direct access to empty medieval streets at night."
      }
    ],
    "faqs": [
      {
        "id": "faq-france-visa",
        "question": "Do I need a visa to travel to France?",
        "answer": "France belongs to the Schengen Area. US, UK, Canadian, and Australian passport holders do not need a visa for tourist trips up to 90 days within any 180-day period."
      },
      {
        "id": "faq-france-language",
        "question": "Will I encounter language barriers outside Paris?",
        "answer": "Not with ELARA. You are accompanied by a private bilingual heritage chauffeur-guide who translates, coordinates reservations, and ensures seamless interactions with local vineyard owners."
      },
      {
        "id": "faq-france-museum-lines",
        "question": "How do we bypass crowds at the Louvre and Orsay?",
        "answer": "Advance timed museum entries and guided walkthroughs help reduce waiting times at major national galleries."
      },
      {
        "id": "faq-france-currency",
        "question": "What currency is used in France?",
        "answer": "The Euro (€) is the currency of France. Credit cards with chip-and-PIN or contactless capabilities are universally accepted."
      },
      {
        "id": "faq-france-trains",
        "question": "Is high-speed train travel convenient in France?",
        "answer": "The French TGV network is world-class. It is faster, more scenic, and far more comfortable to travel by train between Paris, Bordeaux, Lyon, and Provence than flying."
      },
      {
        "id": "faq-france-mont-saint-michel-tides",
        "question": "Can Mont-Saint-Michel become cut off by the tide?",
        "answer": "During major spring super-tides, the sea completely surrounds the mount for approximately 2 hours, turning it into a true island. We plan arrivals around tidal timetables to experience this phenomenon safely."
      },
      {
        "id": "faq-france-culinary",
        "question": "Can private food allergies or dietary needs be catered to?",
        "answer": "Yes. Our private chefs and partner restaurants in France accommodate vegetarian, gluten-free, and specific allergy preferences with refinement."
      },
      {
        "id": "faq-france-duration",
        "question": "How long should a bespoke French itinerary be?",
        "answer": "A classic itinerary combining Paris with either the Loire Valley or Normandy takes 8 to 10 days. For an extensive tour adding Provence or the Riviera, 12 to 14 days is ideal."
      }
    ]
  }
};
