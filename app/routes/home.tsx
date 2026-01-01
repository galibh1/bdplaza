import type { Route } from "./+types/home";
import { HeroCarousel } from "../components/landing/HeroCarousel";
import { PopularCategories } from "../components/landing/PopularCategories";
import { ProductGridSection, type ProductCardData } from "../components/landing/ProductGridSection";
import { AboutBdPlaza } from "../components/landing/AboutBdPlaza";
import { FeatureStrip } from "../components/landing/FeatureStrip";
import { getProductImage } from "../lib/images";

// ✅ REQUIRED in framework/data mode to handle GET "/"
export async function loader(_: Route.LoaderArgs) {
  return null;
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "BD Plaza - Bangladesh's Trusted E-Marketplace" },
    {
      name: "description",
      content: "BD Plaza is a trustworthy online stall based e-marketplace for Bangladeshi buyers and sellers.",
    },
  ];
}

// NOTE: UI placeholders (replace with API later)
const recentProducts: ProductCardData[] = [
  {
    id: "p1",
    name: "Dram Hose Reel 25mm...",
    price: "৳ 15000",
    imageSrc: getProductImage((p) => p.recent.dramHoseReel25mm),
  },
  {
    id: "p2",
    name: "Hose Pipe",
    price: "৳ 500",
    imageSrc: getProductImage((p) => p.recent.hosePipe),
  },
  {
    id: "p3",
    name: "Hose Rack",
    price: "৳ 8520",
    imageSrc: getProductImage((p) => p.recent.hoseRack),
  },
  {
    id: "p4",
    name: "Recessed Plate Choram",
    price: "৳ 544.5",
    originalPrice: "৳ 550",
    saveText: "Save ৳ 5.50",
    discountBadge: "-1%",
    imageSrc: getProductImage((p) => p.recent.recessedPlateChoram),
  },
  {
    id: "p5",
    name: "Sprinkler Head Upright 8.0",
    price: "৳ 3000",
    imageSrc: getProductImage((p) => p.recent.sprinklerHeadUpright80),
  },
];

const sections: Array<{ title: string; products: ProductCardData[] }> = [
  {
    title: "Firefighting Accessories Products",
    products: [
      {
        id: "fa1",
        name: "Hand Gloves",
        price: "৳ 1000",
        imageSrc: getProductImage((p) => p.firefightingAccessories.handGloves),
      },
      {
        id: "fa2",
        name: "Exit Light",
        price: "৳ 1500",
        imageSrc: getProductImage((p) => p.firefightingAccessories.exitLight),
      },
    ],
  },
  {
    title: "Ventilation Products",
    products: [
      {
        id: "v1",
        name: "Industrial Blower",
        price: "৳ 3000",
        imageSrc: getProductImage((p) => p.ventilation.industrialBlower),
      },
      {
        id: "v2",
        name: "exhaust fan 24 inch...",
        price: "৳ 1999.99",
        imageSrc: getProductImage((p) => p.ventilation.exhaustFan24),
      },
      {
        id: "v3",
        name: "exhaust fan 28 inch...",
        price: "৳ 2000",
        imageSrc: getProductImage((p) => p.ventilation.exhaustFan28),
      },
      {
        id: "v4",
        name: "exhaust fan 30 inch...",
        price: "৳ 1999.99",
        imageSrc: getProductImage((p) => p.ventilation.exhaustFan30),
      },
      {
        id: "v5",
        name: "exhaust fan 32 inch...",
        price: "৳ 2799.99",
        imageSrc: getProductImage((p) => p.ventilation.exhaustFan32),
      },
    ],
  },
];

export default function Home() {
  return (
    <div className="pb-16">
      <HeroCarousel />
      <PopularCategories />

      <ProductGridSection title="Recent Products" products={recentProducts} ctaLabel="All Products →" />

      {sections.map((s) => (
        <ProductGridSection key={s.title} title={s.title} products={s.products} />
      ))}

      <AboutBdPlaza />
      <FeatureStrip />
    </div>
  );
}
