export const photoSections: Record<string, string[]> = {
  "room-ideas": ["kitchen", "living-room", "bedroom", "bathroom", "home-office"],
  "style-ideas": ["modern", "scandinavian", "traditional", "industrial", "bohemian"],
  "outdoor-ideas": ["patio", "garden", "poolside"],
};

export type SectionCard = {
  slug: string;
  description: string;
  image: string;
};

export const photoSectionCards: SectionCard[] = [
  {
    slug: "room-ideas",
    description: "Browse curated inspiration by room to kickstart your next makeover.",
    image: "/photos/living_room.png",
  },
  {
    slug: "style-ideas",
    description: "Find looks that match your aesthetic, from modern to timeless.",
    image: "/photos/kitchen.png",
  },
  {
    slug: "outdoor-ideas",
    description: "Discover patios, gardens, and open-air spaces designed to relax.",
    image: "/photos/outdoor-lounge.jpeg",
  },
];

export function formatLabel(value: string): string {
  return value
    .replace(/[-_]+/g, " ")
    .replace(/[^a-zA-Z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function getIdeaImage(section: string, slug: string): string {
  const seeds: Record<string, string> = {
    "living-room": "/photos/living_room.png",
    "kitchen": "/photos/kitchen.png",
    "bedroom": "/photos/bedroom.png",
    "bathroom": "/photos/bathroom.png",
    "home-office": "/photos/home-office.jpeg",
    "bohemian": "/photos/bohemian.jpeg",
  };
  return seeds[slug] || `https://picsum.photos/seed/${encodeURIComponent(`${section}-${slug}`)}/640/420`;
}

export const productCards: SectionCard[] = [
  {
    slug: "furniture",
    description: "Shop seating, tables, storage, and statement furniture pieces.",
    image: "/photos/living_room.png",
  },
  {
    slug: "lighting",
    description: "Layer ambient, task, and accent lighting for every room.",
    image: "https://picsum.photos/seed/products-lighting/640/420",
  },
  {
    slug: "decor",
    description: "Complete your space with textiles, art, and decorative accents.",
    image: "https://picsum.photos/seed/products-decor/640/420",
  },
  {
    slug: "kitchen-dining",
    description: "Find cookware, dining essentials, and everyday kitchen upgrades.",
    image: "/photos/kitchen.png",
  },
  {
    slug: "bath",
    description: "Upgrade bathrooms with fixtures, storage, and spa-inspired details.",
    image: "/photos/bathroom.png",
  },
];

export const productCategories = productCards.map((card) => card.slug);

export const professionalCards: SectionCard[] = [
  {
    slug: "interior-designers",
    description: "Connect with designers to shape layouts, palettes, and finishes.",
    image: "https://picsum.photos/seed/pro-interior-designers/640/420",
  },
  {
    slug: "architects",
    description: "Plan structural changes and custom builds with licensed experts.",
    image: "https://picsum.photos/seed/pro-architects/640/420",
  },
  {
    slug: "general-contractors",
    description: "Find trusted contractors to execute renovations from start to finish.",
    image: "https://picsum.photos/seed/pro-general-contractors/640/420",
  },
  {
    slug: "landscape-designers",
    description: "Design outdoor spaces with planting, hardscape, and lighting plans.",
    image: "https://picsum.photos/seed/pro-landscape-designers/640/420",
  },
];

export const professionalTypes = professionalCards.map((card) => card.slug);

export const storyCards: SectionCard[] = [
  {
    slug: "decorating-guides",
    description: "Step-by-step decorating tips to improve flow, style, and comfort.",
    image: "https://picsum.photos/seed/stories-decorating-guides/640/420",
  },
  {
    slug: "renovation-advice",
    description: "Practical renovation planning advice for timelines and budgets.",
    image: "https://picsum.photos/seed/stories-renovation-advice/640/420",
  },
  {
    slug: "trend-reports",
    description: "Explore the latest interior trends, materials, and color stories.",
    image: "https://picsum.photos/seed/stories-trend-reports/640/420",
  },
  {
    slug: "before-after",
    description: "See transformation stories and design lessons from real homes.",
    image: "https://picsum.photos/seed/stories-before-after/640/420",
  },
];

export const storyTopics = storyCards.map((card) => card.slug);
