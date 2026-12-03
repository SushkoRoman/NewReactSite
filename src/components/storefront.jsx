import formatPrice from "../utils/formatPrice";

export {
  default as StorefrontShell,
  useStorefront,
  StoreContext,
} from "../layouts/StorefrontShell";
export { default as Header, default as StoreHeader } from "./Header/Header";
export { default as Footer, default as StoreFooter } from "./Footer/Footer";
export {
  default as HeroBanner,
  default as StoreHero,
} from "./HeroBanner/HeroBanner";
export {
  default as FeaturesSection,
  default as StoreFeatures,
} from "./FeaturesSection/FeaturesSection";
export {
  default as CatalogSection,
  default as StoreCatalog,
} from "./CatalogSection/CatalogSection";
export {
  default as ProfileSection,
  default as StoreProfile,
} from "./ProfileSection/ProfileSection";
export { default as StoreInspiration } from "../pages/InspirationPage/InspirationPage";

export const products = [
  {
    id: 1,
    title: "Крісло Royal Velvet",
    price: 5600,
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=85",
    category: "Вітальня",
  },
  {
    id: 2,
    title: "Диван Scandi Gray",
    price: 15900,
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=900&q=85",
    category: "Вітальня",
  },
  {
    id: 3,
    title: "Торшер Industrial",
    price: 2400,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=85",
    category: "Освітлення",
  },
  {
    id: 4,
    title: "Стіл Oak Wood",
    price: 8900,
    image:
      "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=900&q=85",
    category: "Столи",
  },
  {
    id: 5,
    title: "Ліжко King Size",
    price: 22000,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&q=85",
    category: "Спальня",
  },
  {
    id: 6,
    title: "Ваза Ceramic Art",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=900&q=85",
    category: "Декор",
  },
];

export { formatPrice };
