import type { Route } from "./+types/home";
import { HeroCarousel } from "../components/landing/HeroCarousel";
import { PopularCategories } from "../components/landing/PopularCategories";
import { ProductGridSection, type ProductCardData } from "../components/landing/ProductGridSection";
import { AboutBdPlaza } from "../components/landing/AboutBdPlaza";
import { FeatureStrip } from "../components/landing/FeatureStrip";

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
    imageSrc: "https://images.unsplash.com/photo-1615486364462-ef6363ad4a10?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p2",
    name: "Hose Pipe",
    price: "৳ 500",
    imageSrc: "https://images.unsplash.com/photo-1581579185169-7f38f7cfe11b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p3",
    name: "Hose Rack",
    price: "৳ 8520",
    imageSrc: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p4",
    name: "Recessed Plate Choram",
    price: "৳ 544.5",
    originalPrice: "৳ 550",
    saveText: "Save ৳ 5.50",
    discountBadge: "-1%",
    imageSrc: "https://images.unsplash.com/photo-1581092334651-ddf26d9b3aa2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p5",
    name: "Sprinkler Head Upright 8.0",
    price: "৳ 3000",
    imageSrc: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=80",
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
        imageSrc: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=900&q=80",
      },
      {
        id: "fa2",
        name: "Exit Light",
        price: "৳ 1500",
        imageSrc: "https://images.unsplash.com/photo-1582719478250-04d1f8f9b3f7?auto=format&fit=crop&w=900&q=80",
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
        imageSrc: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=900&q=80",
      },
      {
        id: "v2",
        name: "exhaust fan 24 inch...",
        price: "৳ 1999.99",
        imageSrc: "https://images.unsplash.com/photo-1614064641767-64b0e4d700dd?auto=format&fit=crop&w=900&q=80",
      },
      {
        id: "v3",
        name: "exhaust fan 28 inch...",
        price: "৳ 2000",
        imageSrc: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=900&q=80",
      },
      {
        id: "v4",
        name: "exhaust fan 30 inch...",
        price: "৳ 1999.99",
        imageSrc: "https://images.unsplash.com/photo-1582719478185-2f5d9f65fb8d?auto=format&fit=crop&w=900&q=80",
      },
      {
        id: "v5",
        name: "exhaust fan 32 inch...",
        price: "৳ 2799.99",
        imageSrc: "https://images.unsplash.com/photo-1621905251189-08b4b7e2a7b4?auto=format&fit=crop&w=900&q=80",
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
