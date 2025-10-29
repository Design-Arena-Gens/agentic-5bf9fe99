import { Collection, Guide, NavigationItem, Product, Project } from "./types";

export const navigation: NavigationItem[] = [
  {
    label: "Collections",
    href: "/collections",
    description: "Curated stories and signature surfaces.",
    highlights: [
      {
        title: "Desert Bloom",
        image:
          "https://images.unsplash.com/photo-1616628182504-71bbcf3ff15d?auto=format&q=80",
        href: "/sahara-slate"
      },
      {
        title: "Metro Form",
        image:
          "https://images.unsplash.com/photo-1600573472591-ee6c8fb493c5?auto=format&q=80",
        href: "/metro-form"
      }
    ]
  },
  {
    label: "Shop",
    href: "/shop",
    description: "Filter by finish, size, application and more."
  },
  {
    label: "Projects",
    href: "/projects",
    description: "Real renovations with detailed material schedules."
  },
  {
    label: "Guides",
    href: "/guides",
    description: "Installation and care knowledge base."
  },
  {
    label: "Calculators",
    href: "/calculators",
    description: "Translate dimensions into cartons, cost and time."
  }
];

export const products: Product[] = [
  {
    handle: "sahara-slate-80",
    title: "Sahara Slate 80x80",
    description:
      "Matte rectified porcelain with soft shading inspired by desert stone.",
    heroMedia:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&q=80",
    media: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1616627560394-c1e9290b73d2?auto=format&q=80",
        alt: "Sahara Slate tile detail"
      },
      {
        type: "video",
        src: "https://cdn.coverr.co/videos/coverr-hotel-hallway-9643/1080p.mp4",
        alt: "Space with Sahara Slate tiles"
      },
      {
        type: "model",
        src: "https://assets.agentic-tiles.com/models/sahara-slate.glb",
        alt: "3D tile pattern"
      }
    ],
    variants: [
      {
        id: "sahara-80-matte",
        label: "80x80 Matte",
        finish: "Matte",
        size: "80x80",
        price: 92,
        inStock: true,
        sampleAvailable: true
      },
      {
        id: "sahara-40-matte",
        label: "40x80 Matte",
        finish: "Matte",
        size: "40x80",
        price: 84,
        inStock: false,
        sampleAvailable: true
      }
    ],
    specs: {
      "Size (cm)": "80 x 80",
      Thickness: "9",
      "Qty / Carton": 3,
      "Coverage / Carton": "1.92",
      Weight: "34kg",
      "Wear Rating (PEI)": "4",
      "Slip Rating": "R11",
      "Water Absorption": "E ≤ 0.5%",
      Edge: "Rectified"
    },
    badges: ["Sample available", "Outdoor safe"],
    collection: "Desert Bloom",
    price: 92,
    rating: 4.8,
    reviewsCount: 126,
    finish: ["Matte"],
    size: ["80x80", "40x80"],
    color: ["Warm Grey"],
    material: ["Porcelain"],
    slipRating: "R11"
  },
  {
    handle: "metro-form-60",
    title: "Metro Form 60x120",
    description:
      "Graphite concrete look tile with subtle brass inlay geometry.",
    heroMedia:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&q=80",
    media: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1616627952501-0b5dd01cf15f?auto=format&q=80",
        alt: "Metro Form tile detail"
      },
      {
        type: "video",
        src: "https://cdn.coverr.co/videos/coverr-modern-office-8738/1080p.mp4",
        alt: "Modern lobby with Metro Form tiles"
      }
    ],
    variants: [
      {
        id: "metro-60-honed",
        label: "60x120 Honed",
        finish: "Honed",
        size: "60x120",
        price: 118,
        inStock: true,
        sampleAvailable: true
      },
      {
        id: "metro-60-textured",
        label: "60x120 Textured",
        finish: "Textured",
        size: "60x120",
        price: 126,
        inStock: true,
        sampleAvailable: false
      }
    ],
    specs: {
      "Size (cm)": "60 x 120",
      Thickness: "10",
      "Qty / Carton": 2,
      "Coverage / Carton": "1.44",
      Weight: "32kg",
      "Wear Rating (PEI)": "5",
      "Slip Rating": "R12",
      "Water Absorption": "E ≤ 0.1%",
      Edge: "Rectified"
    },
    badges: ["New arrival", "Commercial grade"],
    collection: "Metro Form",
    price: 118,
    rating: 4.9,
    reviewsCount: 95,
    finish: ["Honed", "Textured"],
    size: ["60x120"],
    color: ["Charcoal"],
    material: ["Porcelain"],
    slipRating: "R12"
  },
  {
    handle: "calacatta-vein-60",
    title: "Calacatta Vein 60x60",
    description:
      "Polished stone-effect ceramic with luminous brass veining for signature spaces.",
    heroMedia:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&q=80",
    media: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1600607687920-4e2a09cfb58b?auto=format&q=80",
        alt: "Calacatta tile installation"
      }
    ],
    variants: [
      {
        id: "calacatta-60-polished",
        label: "60x60 Polished",
        finish: "Gloss",
        size: "60x60",
        price: 132,
        inStock: true,
        sampleAvailable: true
      }
    ],
    specs: {
      "Size (cm)": "60 x 60",
      Thickness: "9",
      "Qty / Carton": 4,
      "Coverage / Carton": "1.44",
      Weight: "28kg",
      "Wear Rating (PEI)": "4",
      "Slip Rating": "R9",
      "Water Absorption": "E ≤ 0.2%",
      Edge: "Rectified"
    },
    badges: ["Sample available", "Underfloor heating ready"],
    collection: "Luxe Residence",
    price: 132,
    rating: 4.6,
    reviewsCount: 56,
    finish: ["Gloss"],
    size: ["60x60"],
    color: ["Ivory"],
    material: ["Ceramic"],
    slipRating: "R9"
  }
];

export const collections: Collection[] = [
  {
    slug: "desert-bloom",
    title: "Desert Bloom",
    summary:
      "Sculpted by wind, softened by light. Desert Bloom translates arid landscapes into welcoming interiors.",
    moodboard:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&q=80",
    video: "https://cdn.coverr.co/videos/coverr-earthy-interior-1080p.mp4",
    inspiration: [
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&q=80",
      "https://images.unsplash.com/photo-1462536943532-57a629f6cc60?auto=format&q=80",
      "https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?auto=format&q=80"
    ],
    styles: ["Modern", "Minimal", "Outdoor"],
    heroMedia:
      "https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?auto=format&q=80",
    description:
      "Earthen neutrals paired with technical performance. Desert Bloom balances warm stone textures with UV-stable pigments for indoor-outdoor continuity."
  },
  {
    slug: "metro-form",
    title: "Metro Form",
    summary:
      "Industrial rigor with tactile nuance. Metro Form is built for high-traffic hospitality and residential lofts.",
    moodboard:
      "https://images.unsplash.com/photo-1600573472503-527fedfb1d9d?auto=format&q=80",
    inspiration: [
      "https://images.unsplash.com/photo-1600573472501-95b333d53df0?auto=format&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&q=80",
      "https://images.unsplash.com/photo-1549187774-b4e9b0445b41?auto=format&q=80"
    ],
    styles: ["Industrial", "Commercial", "Loft"],
    heroMedia:
      "https://images.unsplash.com/photo-1582719478148-9ff3a51b1f3c?auto=format&q=80",
    description:
      "High-density porcelain with brass-infused detailing and modular formats to support adaptive reuse projects."
  }
];

export const guides: Guide[] = [
  {
    slug: "slip-resistance-guide",
    title: "Choosing the Right Slip Resistance",
    excerpt:
      "Understand R-ratings and when to specify structured finishes for wet zones.",
    contentHtml:
      "<h1>Slip Resistance Guide</h1><p>Slip ratings define the suitability of tile surfaces for different environments. R9 works for low-traffic dry interiors, while R10 to R11 is recommended for entrance halls. Wet rooms and pool surrounds benefit from R12+, especially when combined with structured finishes.</p>",
    category: "Specification",
    readingTime: "6 min",
    seo: {
      title: "Slip Resistance Guide | Agentic Tiles",
      description:
        "Learn how to choose the right slip resistance rating for residential and commercial projects."
    }
  },
  {
    slug: "pattern-configurator",
    title: "Pattern Configurator Playbook",
    excerpt:
      "Herringbone, chevron and offset patterns with ordering shortcuts.",
    contentHtml:
      "<h1>Pattern Configurator</h1><p>Use the configurator to simulate herringbone, chevron, grid and one-third offset layouts. Each pattern adjusts carton counts and cutting waste automatically.</p>",
    category: "Design",
    readingTime: "8 min",
    seo: {
      title: "Pattern Configurator | Agentic Tiles",
      description:
        "Simulate tile layouts and understand ordering impacts before installation."
    }
  }
];

export const projects: Project[] = [
  {
    slug: "alborz-residence",
    title: "Alborz Residence Revitalization",
    summary:
      "Mountain retreat with geothermal heating and indoor-outdoor continuity.",
    heroImage:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&q=80",
    spaces: ["Kitchen", "Living", "Terrace"],
    palette: ["#F2E9E4", "#C2A878", "#2F3E46"],
    details: [
      { label: "Architect", value: "Studio Parastoo" },
      { label: "Collection", value: "Desert Bloom" },
      { label: "Square Meters", value: "312" }
    ]
  },
  {
    slug: "urban-atrium",
    title: "Urban Atrium Hospitality Concept",
    summary:
      "High-traffic hospitality hub with acoustic dampening and anti-slip walkways.",
    heroImage:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&q=80",
    spaces: ["Lobby", "Restaurant", "Exterior"],
    palette: ["#212121", "#A58146", "#F1F1EF"],
    details: [
      { label: "Architect", value: "Linea Collective" },
      { label: "Collection", value: "Metro Form" },
      { label: "Square Meters", value: "980" }
    ]
  }
];

export const filters = {
  size: ["40x80", "60x60", "60x120", "80x80"],
  color: ["Ivory", "Warm Grey", "Charcoal"],
  finish: ["Matte", "Gloss", "Textured", "Honed"],
  material: ["Porcelain", "Ceramic"],
  slipRating: ["R9", "R10", "R11", "R12", "R13"],
  pei: ["PEI 3", "PEI 4", "PEI 5"],
  waterAbsorption: ["E ≤ 0.5%", "E ≤ 0.1%"],
  use: ["Indoor", "Outdoor", "Humid", "Commercial"],
  heating: ["Compatible", "Not Compatible"],
  brand: ["Agentic Tiles"],
  stock: ["In Stock", "Pre-order"]
} as const;
