// Central business info + image registry.
// Swap any image URL below to replace it site-wide.

export const BUSINESS = {
  name: "Amaze Furnitures",
  tagline: "Crafted for Comfort, Built for Life.",
  subTagline: "Premium living, redefined.",
  location: "Near Zetech University, Ruiru, Kenya",
  phone: "0795 158 333",
  whatsapp: "254795158333", // international format, no +
  email: "amazefurniture48@gmail.com",
  instagram: "https://www.instagram.com/amaze__furnitures",
  hours: [
    { day: "Mon – Sat", time: "8:30 AM – 6:30 PM" },
    { day: "Sunday", time: "10:00 AM – 4:00 PM" },
  ],
};

export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/products" },
  { label: "Contact", path: "/contact" },
];

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1800&q=80&auto=format&fit=crop",
  aboutStrip: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1200&q=80&auto=format&fit=crop",
};

export const PRODUCTS = [
  { id: "sofa-chester-5", name: "Chester 5-Seater Sofa", category: "Sofas", price: 145000,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80&auto=format&fit=crop" },
  { id: "sofa-lshape", name: "L-Shaped Corner Sofa", category: "Sofas", price: 168000,
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=900&q=80&auto=format&fit=crop" },
  { id: "sofa-recliner", name: "Recliner Lounge Sofa", category: "Sofas", price: 132000,
    image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=900&q=80&auto=format&fit=crop" },
  { id: "bed-walnut-king", name: "Walnut King Bed Frame", category: "Bedroom", price: 98000,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&q=80&auto=format&fit=crop" },
  { id: "bed-set-storage", name: "Storage Bedroom Set", category: "Bedroom", price: 124000,
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=900&q=80&auto=format&fit=crop" },
  { id: "dining-6seat", name: "6-Seater Dining Set", category: "Dining", price: 115000,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=900&q=80&auto=format&fit=crop" },
  { id: "coffee-table-oak", name: "Oak Coffee Table", category: "Tables", price: 32000,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900&q=80&auto=format&fit=crop" },
  { id: "tv-unit-walnut", name: "Walnut TV Entertainment Unit", category: "Living", price: 54000,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80&auto=format&fit=crop" },
];

export const CATEGORIES = ["Sofas", "Bedroom", "Dining", "Tables", "Living"];

export function formatKES(amount) {
  return "KES " + amount.toLocaleString("en-KE");
}
