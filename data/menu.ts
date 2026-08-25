export type CategoryId = "matcha-classics" | "matcha-specials" | "cold-brew" | "no-caffeine";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  flavors: string[];
  description?: string;
}

export interface MenuCategory {
  id: CategoryId;
  title: string;
  tagline: string;
  items: MenuItem[];
}

export const OATMILK_UPGRADE = 35;

export const OATMILK_APPLICABLE = new Set<CategoryId>([
  "matcha-classics",
  "matcha-specials",
  "cold-brew",
]);

export const menu: MenuCategory[] = [
  {
    id: "matcha-classics",
    title: "Matcha",
    tagline: "Matcha Classics — pure, honest, everyday.",
    items: [
      {
        id: "matcha-latte",
        name: "Matcha Latte",
        price: 140,
        flavors: ["pure umami", "earthy", "smooth"],
        description: "Ceremonial-grade matcha whisked into velvety milk, unsweetened.",
      },
      {
        id: "spanish-matcha-latte",
        name: "Spanish Matcha Latte",
        price: 150,
        flavors: ["sweet cream", "rich matcha", "balanced"],
        description: "Matcha meets sweet condensed cream for a rich, balanced pour.",
      },
      {
        id: "vanilla-matcha-latte",
        name: "Vanilla Matcha Latte",
        price: 160,
        flavors: ["aromatic vanilla", "creamy", "subtle sweet"],
        description: "Aromatic vanilla folded into a creamy, gently sweet matcha.",
      },
      {
        id: "coconut-matcha-americano",
        name: "Coconut Matcha Americano",
        price: 160,
        flavors: ["refreshing coconut", "crisp", "vegetal"],
        description: "Refreshing coconut with crisp, vegetal matcha over ice.",
      },
    ],
  },
  {
    id: "matcha-specials",
    title: "Matcha Specials",
    tagline: "The Cloud Series — layered salted foam over matcha.",
    items: [
      {
        id: "purple-ube-cloud",
        name: "Purple Ube Cloud",
        price: 170,
        flavors: ["taro/ube sweetness", "velvety foam", "matcha body"],
        description: "Velvety ube cloud layered over a smooth matcha body.",
      },
      {
        id: "salted-vanilla-cloud",
        name: "Salted Vanilla Cloud",
        price: 170,
        flavors: ["salted cream", "bourbon vanilla", "rich"],
        description: "Rich salted cream and bourbon vanilla over matcha.",
      },
      {
        id: "yellow-mango-cloud",
        name: "Yellow Mango Cloud",
        price: 175,
        flavors: ["tropical mango", "tangy sweet", "ceremonial green"],
        description: "Tropical, tangy-sweet mango cloud over ceremonial green.",
      },
      {
        id: "red-strawberry-cloud",
        name: "Red Strawberry Cloud",
        price: 175,
        flavors: ["fresh berry puree", "sweet cream", "umami"],
        description: "Fresh berry puree and sweet cream over an umami matcha base.",
      },
      {
        id: "green-coconut-matcha-cloud",
        name: "Green Coconut Matcha Cloud",
        price: 185,
        flavors: ["layered coconut", "ultra-creamy", "deep matcha"],
        description: "Layered coconut, ultra-creamy, over a deep matcha pour.",
      },
    ],
  },
  {
    id: "cold-brew",
    title: "Cold Brew Coffee",
    tagline: "Slow-brewed cold, served crisp.",
    items: [
      {
        id: "americano",
        name: "Americano",
        price: 90,
        flavors: ["bold dark roast", "crisp", "cacao"],
        description: "Bold dark roast, crisp and clean with a cacao finish.",
      },
      {
        id: "vanilla-americano",
        name: "Vanilla Americano",
        price: 110,
        flavors: ["vanilla bean", "bright", "smooth coffee"],
        description: "Bright vanilla bean against a smooth coffee base.",
      },
      {
        id: "vanilla-latte",
        name: "Vanilla Latte",
        price: 120,
        flavors: ["silky milk", "sweet vanilla", "caramel"],
        description: "Silky milk, sweet vanilla, and a whisper of caramel.",
      },
      {
        id: "spanish-latte",
        name: "Spanish Latte",
        price: 125,
        flavors: ["condensed milk richness", "sweet", "full body"],
        description: "Condensed-milk richness with a sweet, full body.",
      },
      {
        id: "salted-vanilla-cloud-americano",
        name: "Salted Vanilla Cloud Americano",
        price: 145,
        flavors: ["salted cold foam", "sweet vanilla", "deep coffee"],
        description: "Salted cold foam and sweet vanilla over deep coffee.",
      },
    ],
  },
  {
    id: "no-caffeine",
    title: "No Caffeine",
    tagline: "Salted foam specials with zero caffeine.",
    items: [
      {
        id: "strawberry-milk-salted-foam",
        name: "Strawberry Milk Salted Foam",
        price: 140,
        flavors: ["strawberry preserve", "savory cream", "creamy milk"],
        description: "Strawberry preserve with a savory, creamy salted foam.",
      },
      {
        id: "mango-milk-salted-foam",
        name: "Mango Milk Salted Foam",
        price: 140,
        flavors: ["ripe mango puree", "salted cloud", "refreshing"],
        description: "Ripe mango puree under a refreshing salted cloud.",
      },
      {
        id: "ube-milk-salted-foam",
        name: "Ube Milk Salted Foam",
        price: 130,
        flavors: ["creamy ube", "sweet milk", "salted finish"],
        description: "Creamy ube and sweet milk with a salted finish.",
      },
    ],
  },
];

export function formatPhp(amount: number): string {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(amount);
}