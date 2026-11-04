export const market = {
  name: "South Africa",
  locale: "en-ZA",
  currency: "ZAR",
  mark: "linear-gradient(145deg,#e94542 22%,white 23% 28%,#008765 29% 54%,#ffc844 55% 62%,#101817 63% 76%,#2854cf 77%)",
};
export const money = (value: number) =>
  new Intl.NumberFormat(market.locale, {
    style: "currency",
    currency: market.currency,
    maximumFractionDigits: 0,
  }).format(value);
export const products = [
  {
    name: "Wireless headphones",
    category: "Electronics",
    icon: "🎧",
    price: 799,
  },
  { name: "House blend coffee", category: "Groceries", icon: "☕", price: 119 },
  { name: "Stoneware planter", category: "Home", icon: "🪴", price: 149 },
  { name: "55″ Smart TV", category: "Electronics", icon: "📺", price: 7999 },
];
export const stores = [
  { name: "Market Lane", km: 2.3, markup: 0, stock: "Available" },
  { name: "Corner Collective", km: 4.1, markup: 0.08, stock: "Low stock" },
  { name: "Parkside Goods", km: 5.6, markup: 0.12, stock: "Available" },
];
export const featuredProduct = products[0];
