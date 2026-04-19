import type { StoreItem } from "../types";

export const mockStoreItems: StoreItem[] = [
  {
    id: "si-001",
    name: "AirMax Runner Pro",
    price: 21,
    originalPrice: 31,
    vendor: "Amazon",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    thumbnails: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=80&h=80&fit=crop",
      "https://images.unsplash.com/photo-1539185441755-769473a23570?w=80&h=80&fit=crop",
      "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=80&h=80&fit=crop",
    ],
    description:
      "Engineered with breathable mesh upper and responsive SmithFoam sole, the AirMax Runner Pro delivers perfect athletic performance for every stride. Features a reinforced heel counter and dynamic lacing system for a secure, customized fit.",
    colors: ["#F5C518", "#E74C3C"],
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
    category: "Running",
  },
  {
    id: "si-002",
    name: "Urban Stride Classic",
    price: 45,
    originalPrice: 60,
    vendor: "Nike",
    imageUrl: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop",
    thumbnails: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=80&h=80&fit=crop",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop",
    ],
    description:
      "A timeless street shoe with premium leather upper and cushioned insole. Perfect for everyday wear with a clean, minimalist aesthetic.",
    colors: ["#2C3E50", "#FFFFFF"],
    sizes: ["US 7", "US 8", "US 9", "US 10"],
    category: "Sneakers",
  },
  {
    id: "si-003",
    name: "TrailBlaze Hiker",
    price: 89,
    originalPrice: 110,
    vendor: "Adidas",
    imageUrl: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=400&fit=crop",
    thumbnails: [
      "https://images.unsplash.com/photo-1539185441755-769473a23570?w=80&h=80&fit=crop",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop",
    ],
    description:
      "Rugged outdoor hiking shoe with Gore-Tex waterproof membrane and Vibram outsole for superior grip on any terrain.",
    colors: ["#795548", "#4CAF50"],
    sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
    category: "Hikers",
  },
  {
    id: "si-004",
    name: "CloudWalk Loafer",
    price: 55,
    originalPrice: 75,
    vendor: "Amazon",
    imageUrl: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=400&h=400&fit=crop",
    thumbnails: [
      "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=80&h=80&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=80&h=80&fit=crop",
    ],
    description:
      "Slip-on comfort with memory foam insole and flexible rubber outsole. The go-to loafer for work-from-office or casual Fridays.",
    colors: ["#1A1A2E", "#8B6914"],
    sizes: ["US 7", "US 8", "US 9"],
    category: "Loafers",
  },
];

export const STORE_CATEGORIES = ["Sneakers", "Loafers", "Hikers", "Casual", "Running"];
export const STORE_VENDORS = ["Amazon", "Nike", "Adidas", "Puma", "Reebok"];
export const PRICE_RANGE_MAX = 200;
