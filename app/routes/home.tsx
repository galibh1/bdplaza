import type { Route } from "./+types/home";
import { HeroCarousel } from "../components/landing/HeroCarousel";
import { PopularCategories } from "../components/landing/PopularCategories";
import { ProductGridSection, type ProductCardData } from "../components/landing/ProductGridSection";
import { AboutBdPlaza } from "../components/landing/AboutBdPlaza";
import { FeatureStrip } from "../components/landing/FeatureStrip";
import { getProductImage } from "../lib/images";


export async function loader(_: Route.LoaderArgs) {
  return null;
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "BD Plaza - Bangladesh's Trusted E-Marketplace" },
    {
      name: "description",
      content: "BD Plaza is a trustworthy online stall based e-marketplace for Bangladeshi buyers and sellers."
    }
  ];
}

const recentProducts: ProductCardData[] = [
  { id: "p1", name: "Dram Hose Reel 25mm...", price: "৳ 15000", imageSrc: getProductImage(p => p.recent.dramHoseReel25mm) },
  { id: "p2", name: "Hose Pipe", price: "৳ 500", imageSrc: getProductImage(p => p.recent.hosePipe) },
  { id: "p3", name: "Hose Rack", price: "৳ 8520", imageSrc: getProductImage(p => p.recent.hoseRack) },
  {
    id: "p4",
    name: "Recessed Plate Choram",
    price: "৳ 544.5",
    originalPrice: "৳ 550",
    saveText: "Save ৳ 5.50",
    discountBadge: "-1%",
    imageSrc: getProductImage(p => p.recent.recessedPlateChoram)
  },
  { id: "p5", name: "Sprinkler Head Upright 8.0", price: "৳ 3000", imageSrc: getProductImage(p => p.recent.sprinklerHeadUpright80) }
];

const sections: Array<{ title: string; products: ProductCardData[] }> = [
  {
    title: "Firefighting Accessories Products",
    products: [
      { id: "fa1", name: "Hand Gloves", price: "৳ 1000", imageSrc: getProductImage(p => p.firefightingAccessories.handGloves) },
      { id: "fa2", name: "Exit Light", price: "৳ 1500", imageSrc: getProductImage(p => p.firefightingAccessories.exitLight) }
    ]
  },
  {
    title: "Ventilation Products",
    products: [
      { id: "v1", name: "Industrial Blower", price: "৳ 3000", imageSrc: getProductImage(p => p.ventilation.industrialBlower) },
      { id: "v2", name: "Exhaust Fan 24 Inch", price: "৳ 1999", imageSrc: getProductImage(p => p.ventilation.exhaustFan24) },
      { id: "v3", name: "Exhaust Fan 28 Inch", price: "৳ 2000", imageSrc: getProductImage(p => p.ventilation.exhaustFan28) },
      { id: "v4", name: "Exhaust Fan 30 Inch", price: "৳ 1999", imageSrc: getProductImage(p => p.ventilation.exhaustFan30) },
      { id: "v5", name: "Exhaust Fan 32 Inch", price: "৳ 2799", imageSrc: getProductImage(p => p.ventilation.exhaustFan32) }
    ]
  },
  {
    title: "Firefighting System Products",
    products: Array.from({ length: 5 }).map((_, i) => ({
      id: `fs${i + 1}`,
      name: `Firefighting System Product ${i + 1}`,
      price: "৳ 3320",
      imageSrc: getProductImage(p => p.firefightingSystem[`product${i + 1}` as keyof typeof p.firefightingSystem])
    }))
  },
  {
    title: "Firefighting Extinguisher Products",
    products: Array.from({ length: 5 }).map((_, i) => ({
      id: `fe${i + 1}`,
      name: `Fire Extinguisher ${i + 1}`,
      price: "৳ 3330",
      imageSrc: getProductImage(p => p.firefightingExtinguisher[`product${i + 1}` as keyof typeof p.firefightingExtinguisher])
    }))
  },
  {
    title: "Fire Protection Products",
    products: Array.from({ length: 5 }).map((_, i) => ({
      id: `fp${i + 1}`,
      name: `Fire Protection Product ${i + 1}`,
      price: "৳ 5240",
      imageSrc: getProductImage(p => p.fireProtection[`product${i + 1}` as keyof typeof p.fireProtection])
    }))
  },
  {
    title: "Firefighting Detection Products",
    products: Array.from({ length: 5 }).map((_, i) => ({
      id: `fd${i + 1}`,
      name: `Fire Detection Product ${i + 1}`,
      price: "৳ 7750",
      imageSrc: getProductImage(p => p.firefightingDetection[`product${i + 1}` as keyof typeof p.firefightingDetection])
    }))
  }
];

export default function Home() {
  return (
    <div className="pb-16">
      <HeroCarousel />
      <PopularCategories />

      <ProductGridSection title="Recent Products" products={recentProducts} ctaLabel="All Products →" />

      {sections.map(section => (
        <ProductGridSection key={section.title} title={section.title} products={section.products} />
      ))}

      <AboutBdPlaza />
      <FeatureStrip />
    </div>
  );
}
