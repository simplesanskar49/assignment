import type { Product } from "../types";

const NAMES = ["Wireless Speaker", "Leather Bag", "Running Shoes", "Desk Lamp", "Coffee Maker", "Yoga Mat", "Smart Watch", "Sunglasses", "Notebook", "Water Bottle", "Backpack", "Headphones", "Keyboard", "Mouse Pad", "Phone Stand", "Candle Set", "Throw Pillow", "Wall Art", "Plant Pot", "Resistance Band", "Jump Rope", "Foam Roller", "Protein Shaker", "Gym Gloves", "Ankle Weights", "Dumbbell Set", "Cooling Towel", "Sports Bag", "Cycling Gloves", "Swim Goggles"];
const GEN_CATEGORIES = ["Electronics", "Furniture", "Accessories", "Home", "Sports", "Clothing", "Books"];
const STATUSES: ("Active" | "Inactive")[] = ["Active", "Active", "Active", "Active", "Inactive"];
const IMAGES = [
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1601925228003-76cac9f1c6e0?w=80&h=80&fit=crop",
];

function generateProducts(startId: number, count: number): Product[] {
  return Array.from({ length: count }, (_, i) => ({
    id: String(startId + i),
    name: NAMES[i % NAMES.length] + (i >= NAMES.length ? ` ${Math.floor(i / NAMES.length) + 1}` : ""),
    description: "High quality product built for everyday use with premium materials and thoughtful design.",
    category: GEN_CATEGORIES[i % GEN_CATEGORIES.length],
    processingTime: `${(i % 3) + 1}-${(i % 3) + 2} days`,
    price: parseFloat((9.99 + (i % 50) * 5).toFixed(2)),
    rating: (i % 5) + 6,
    status: STATUSES[i % STATUSES.length],
    imageUrl: IMAGES[i % IMAGES.length],
  }));
}

export const mockProducts: Product[] = [
  { id: "1234567", name: "Wireless Noise-Cancelling Headphones", description: "Premium over-ear headphones with active noise cancellation and 30-hour battery life.", category: "Electronics", processingTime: "2-3 days", price: 249.99, rating: 10, status: "Active", imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop" },
  { id: "1234568", name: "Ergonomic Office Chair", description: "Adjustable lumbar support with breathable mesh back for all-day comfort.", category: "Furniture", processingTime: "5-7 days", price: 399.0, rating: 9, status: "Active", imageUrl: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=80&h=80&fit=crop" },
  { id: "1234569", name: "Stainless Steel Water Bottle", description: "Double-wall insulated bottle keeps drinks cold 24 hours, hot 12 hours.", category: "Accessories", processingTime: "1-2 days", price: 34.99, rating: 8, status: "Active", imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=80&h=80&fit=crop" },
  { id: "1234570", name: "Mechanical Keyboard", description: "TKL layout with RGB backlighting and tactile brown switches.", category: "Electronics", processingTime: "2-3 days", price: 129.99, rating: 10, status: "Active", imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=80&h=80&fit=crop" },
  { id: "1234571", name: "Leather Wallet", description: "Slim bifold wallet with RFID blocking and 8 card slots.", category: "Accessories", processingTime: "1-2 days", price: 49.99, rating: 7, status: "Inactive", imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=80&h=80&fit=crop" },
  { id: "1234572", name: "Portable Bluetooth Speaker", description: "360° surround sound with IPX7 waterproof rating and 20-hour playtime.", category: "Electronics", processingTime: "2-3 days", price: 89.99, rating: 9, status: "Active", imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=80&h=80&fit=crop" },
  { id: "1234573", name: "Scented Candle Set", description: "Set of 3 hand-poured soy wax candles in lavender, vanilla, and cedar.", category: "Home", processingTime: "1-2 days", price: 44.99, rating: 8, status: "Inactive", imageUrl: "https://images.unsplash.com/photo-1602523961358-f9f03dd557db?w=80&h=80&fit=crop" },
  { id: "1234574", name: "Yoga Mat Pro", description: "6mm non-slip natural rubber mat with alignment lines and carry strap.", category: "Sports", processingTime: "1-2 days", price: 79.99, rating: 9, status: "Active", imageUrl: "https://images.unsplash.com/photo-1601925228003-76cac9f1c6e0?w=80&h=80&fit=crop" },
  { id: "1234575", name: "Running Shoes", description: "Lightweight mesh upper with responsive foam sole for daily training.", category: "Sports", processingTime: "2-3 days", price: 119.99, rating: 9, status: "Active", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop" },
  { id: "1234576", name: "Ceramic Coffee Mug", description: "12oz hand-glazed ceramic mug, dishwasher and microwave safe.", category: "Home", processingTime: "1-2 days", price: 18.99, rating: 7, status: "Active", imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=80&h=80&fit=crop" },
  { id: "1234577", name: "Smart Watch", description: "Heart rate, GPS, sleep tracking and 7-day battery life.", category: "Electronics", processingTime: "2-3 days", price: 199.99, rating: 10, status: "Active", imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&h=80&fit=crop" },
  { id: "1234578", name: "Linen Throw Blanket", description: "Soft stonewashed linen blanket, 100% natural fibers, 140×200cm.", category: "Home", processingTime: "3-4 days", price: 64.99, rating: 8, status: "Active", imageUrl: "https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?w=80&h=80&fit=crop" },
  { id: "1234579", name: "Wooden Desk Organizer", description: "Bamboo desktop caddy with phone stand, pen holder and cable slot.", category: "Furniture", processingTime: "2-3 days", price: 39.99, rating: 8, status: "Active", imageUrl: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=80&h=80&fit=crop" },
  { id: "1234580", name: "Sunglasses Polarized", description: "UV400 protection with lightweight TR90 frame and polarized lenses.", category: "Accessories", processingTime: "1-2 days", price: 59.99, rating: 8, status: "Active", imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=80&h=80&fit=crop" },
  { id: "1234581", name: "Novel: The Midnight Library", description: "Matt Haig's bestselling novel about life, regret and infinite possibilities.", category: "Books", processingTime: "1-2 days", price: 14.99, rating: 9, status: "Active", imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=80&h=80&fit=crop" },
  ...generateProducts(1234622, 500 - 55),
];

export const PRODUCT_CATEGORIES = [
  "Electronics",
  "Furniture",
  "Accessories",
  "Home",
  "Sports",
  "Clothing",
  "Books",
];
