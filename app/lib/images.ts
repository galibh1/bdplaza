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
  payments: {
    items: Array<{ id: string; label: string }>;
  };
};

// Vite/React Router supports JSON imports, but doesn't automatically infer a useful type.
export const images = rawImages as ImagesJson;

export function getHeroSlides() {
  return images.hero.slides;
}
