import rawImages from "../data/images.json";

export type ImagesJson = {
  brand: {
    name: string;
    tagline: string;
  };
  hero: {
    slides: Array<{
      id: string;
      src: string;
      alt: string;
    }>;
  };
  products: {
    recent: {
      dramHoseReel25mm: string;
      hosePipe: string;
      hoseRack: string;
      recessedPlateChoram: string;
      sprinklerHeadUpright80: string;
    };
    firefightingAccessories: {
      handGloves: string;
      exitLight: string;
    };
    ventilation: {
      industrialBlower: string;
      exhaustFan24: string;
      exhaustFan28: string;
      exhaustFan30: string;
      exhaustFan32: string;
    };

    
    firefightingSystem: {
      product1: string;
      product2: string;
      product3: string;
      product4: string;
      product5: string;
    };
    firefightingExtinguisher: {
      product1: string;
      product2: string;
      product3: string;
      product4: string;
      product5: string;
    };
    fireProtection: {
      product1: string;
      product2: string;
      product3: string;
      product4: string;
      product5: string;
    };
    firefightingDetection: {
      product1: string;
      product2: string;
      product3: string;
      product4: string;
      product5: string;
    };
  };
  payments: {
    items: Array<{ id: string; label: string }>;
  };
};


export const images = rawImages as ImagesJson;

export function getHeroSlides() {
  return images.hero.slides;
}


const FALLBACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-size='24' font-family='Arial'%3EImage%20missing%3C/text%3E%3C/svg%3E";

export function getProductImage(getter: (p: ImagesJson["products"]) => string) {
  try {
    const val = getter(images.products);
    if (!val || typeof val !== "string") return FALLBACK;
    if (val.startsWith("PASTE_")) return FALLBACK;
    return val;
  } catch {
    return FALLBACK;
  }
}
