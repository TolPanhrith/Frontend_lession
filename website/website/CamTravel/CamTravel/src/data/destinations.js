// This file stores content separately from the design.
// Add another object here to create another destination card.
const destinations = [
  {
    id: 1,
    name: "Angkor Wat",
    location: "Siem Reap",
    description: "Explore the magnificent temple complex and its rich history.",
    image:
      "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 2,
    name: "Koh Rong",
    location: "Preah Sihanouk",
    description:
      "Enjoy soft white sand, clear water, and a peaceful island escape.",
    image:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 3,
    name: "Kampot",
    location: "Kampot",
    description:
      "Relax by the river and discover the charm of the countryside.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 4,
    name: "Kep",
    location: "Kep",
    description:
      "Enjoy coastal views, fresh seafood, and a quiet seaside town.",
    image:
      "https://i.pinimg.com/736x/ec/31/d3/ec31d3ef68acff920e2b97f792fbc967.jpg",
    popular: true,
  },
  {
    id: 5,
    name: "Bokor Mountain",
    location: "Kampot",
    description: "See mountain scenery, cool air, and beautiful viewpoints.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 6,
    name: "Tonle Sap",
    location: "Siem Reap",
    description: "Learn about life around one of Southeast Asia’s great lakes.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },

  {
    id: 7,
    name: "Royal Palace",
    location: "Phnom Penh",
    description:
      "Discover Cambodia's royal architecture and beautiful gardens.",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 8,
    name: "Independence Monument",
    location: "Phnom Penh",
    description:
      "Visit an iconic monument celebrating Cambodia's independence.",
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85",
    popular: false,
  },
  {
    id: 9,
    name: "Koh Rong Samloem",
    location: "Preah Sihanouk",
    description:
      "Experience a tropical island with peaceful beaches and clear water.",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 10,
    name: "Koh Ta Kiev",
    location: "Preah Sihanouk",
    description: "Escape to a quiet island surrounded by tropical nature.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85",
    popular: false,
  },
  {
    id: 11,
    name: "Preah Vihear Temple",
    location: "Preah Vihear",
    description:
      "Explore an ancient Khmer temple on a dramatic mountain ridge.",
    image:
      "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 12,
    name: "Banteay Srei",
    location: "Siem Reap",
    description:
      "Admire detailed pink sandstone carvings at this historic temple.",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 13,
    name: "Ta Prohm",
    location: "Siem Reap",
    description:
      "Discover ancient temple ruins surrounded by giant tree roots.",
    image:
      "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 14,
    name: "Bayon Temple",
    location: "Siem Reap",
    description: "See the famous stone faces carved into the temple towers.",
    image:
      "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 15,
    name: "Phnom Kulen",
    location: "Siem Reap",
    description: "Enjoy waterfalls, forests, and sacred historical sites.",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 16,
    name: "Kbal Chhay Waterfall",
    location: "Preah Sihanouk",
    description:
      "Relax beside a beautiful waterfall surrounded by green forest.",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=85",
    popular: false,
  },
  {
    id: 17,
    name: "Koh Thmei",
    location: "Preah Sihanouk",
    description: "Explore a quiet island known for its natural coastal beauty.",
    image:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=85",
    popular: false,
  },
  {
    id: 18,
    name: "Cardamom Mountains",
    location: "Koh Kong",
    description:
      "Discover tropical rainforests, wildlife, and mountain scenery.",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 19,
    name: "Tatai Waterfall",
    location: "Koh Kong",
    description:
      "Experience a peaceful waterfall surrounded by lush rainforest.",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=85",
    popular: false,
  },
  {
    id: 20,
    name: "Kirirom National Park",
    location: "Kampong Speu",
    description: "Enjoy pine forests, fresh air, and beautiful mountain views.",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85",
    popular: false,
  },
  {
    id: 21,
    name: "Sambor Prei Kuk",
    location: "Kampong Thom",
    description:
      "Explore remarkable pre-Angkorian temples hidden in the forest.",
    image:
      "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=1000&q=85",
    popular: false,
  },
  {
    id: 22,
    name: "Phnom Sampeau",
    location: "Battambang",
    description:
      "Discover hilltop temples, caves, and beautiful countryside views.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 23,
    name: "Battambang Bamboo Train",
    location: "Battambang",
    description: "Enjoy a unique ride through Cambodia's countryside.",
    image:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=85",
    popular: false,
  },
  {
    id: 24,
    name: "Kratie Mekong River",
    location: "Kratie",
    description:
      "Enjoy riverside scenery and look for rare Irrawaddy dolphins.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85",
    popular: false,
  },
  {
    id: 25,
    name: "Mondulkiri",
    location: "Mondulkiri",
    description:
      "Explore green hills, waterfalls, and Cambodia's natural highlands.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
    popular: true,
  },
  {
    id: 26,
    name: "Ratanakiri Yeak Laom Lake",
    location: "Ratanakiri",
    description: "Relax beside a beautiful volcanic lake surrounded by forest.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85",
    popular: false,
  },
];

export default destinations;
