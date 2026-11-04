export const categories = [
  {
    name: "Groceries & essentials",
    short: "Groceries",
    symbol: "◉",
    description: "Food, beverages and everyday household essentials.",
    tint: "#e8edd8",
  },
  {
    name: "Electronics & mobile",
    short: "Tech",
    symbol: "⌘",
    description: "Phones, audio, computers and everyday accessories.",
    tint: "#e1e8ed",
  },
  {
    name: "Fashion & footwear",
    short: "Fashion",
    symbol: "✳",
    description: "Clothing, shoes and accessories for your next find.",
    tint: "#efdfd6",
  },
  {
    name: "Home & appliances",
    short: "Home",
    symbol: "⌂",
    description: "Furniture, kitchenware and appliances for your space.",
    tint: "#e6e0d3",
  },
  {
    name: "Beauty & personal care",
    short: "Beauty",
    symbol: "✦",
    description: "Skincare, cosmetics and everyday grooming.",
    tint: "#eedfe8",
  },
  {
    name: "Baby & kids",
    short: "Kids",
    symbol: "☀",
    description: "Baby essentials, toys and clothing for little ones.",
    tint: "#f1e8ce",
  },
  {
    name: "Sports & outdoors",
    short: "Outdoors",
    symbol: "♧",
    description: "Fitness gear and equipment for your next adventure.",
    tint: "#dce9dd",
  },
  {
    name: "Automotive essentials",
    short: "Auto",
    symbol: "◎",
    description: "Car care, maintenance essentials and accessories.",
    tint: "#e0e4e6",
  },
];
export type PreviewPromotion = {
  id: string;
  category: string;
  name: string;
  image: string;
  imageAlt: string;
  price: number;
  referencePrice: number;
  saving: number;
  discount: number;
  validity: string;
};
export const previewPromotions: PreviewPromotion[] = [
  {
    id: "tech-headphones",
    category: "Tech",
    name: "Wireless headphones",
    image: "/phones/headphones.webp",
    imageAlt: "Black over-ear wireless headphones",
    price: 799,
    referencePrice: 999,
    saving: 200,
    discount: 20,
    validity: "Illustrative 3-day offer",
  },
  {
    id: "groceries-basket",
    category: "Groceries",
    name: "Everyday grocery basket",
    image: "/phones/groceries.webp",
    imageAlt: "Paper grocery bag with fruit, vegetables and pantry essentials",
    price: 199,
    referencePrice: 249,
    saving: 50,
    discount: 20,
    validity: "Illustrative 3-day offer",
  },
  {
    id: "fashion-hoodie",
    category: "Fashion",
    name: "Everyday pullover hoodie",
    image: "/phones/fashion-hoodie.webp",
    imageAlt: "Dark charcoal pullover hoodie with a front pocket",
    price: 399,
    referencePrice: 499,
    saving: 100,
    discount: 20,
    validity: "Illustrative 3-day offer",
  },
];
