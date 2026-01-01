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
  };
  payments: {
    items: Array<{ id: string; label: string }>;
  };
};

// Vite/React Router supports JSON imports, but doesn't automatically infer a useful type.
export const images = rawImages as ImagesJson;

export function getHeroSlides() {
  return images.hero.slides;
}

/**
 * Safe getter so UI doesn't crash if you forget to paste a URL.
 * Falls back to empty string.
 */
export function getProductImage(path: (img: ImagesJson["products"]) => string) {
  try {
    const val = path(images.products);
    return typeof val === "string" ? val : "";
  } catch {
    return "";
  }
}
