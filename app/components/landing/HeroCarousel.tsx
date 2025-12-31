import { useEffect, useMemo, useState } from "react";
import { Container } from "../layout/Container";
import { getHeroSlides } from "../../lib/images";

export function HeroCarousel() {
  const slides = useMemo(() => getHeroSlides(), []);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((p) => (p + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [slides.length]);

  const current = slides[active];

  return (
    <section className="pt-6">
      <Container>
        <div className="rounded-2xl shadow-lg">
          {/* Main banner */}
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={current.src}
              alt={current.alt}
              className="h-[220px] w-full object-cover sm:h-[320px] lg:h-[420px]"
              loading="eager"
            />

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Go to ${s.id}`}
                  className={[
                    "h-2.5 w-2.5 rounded-full transition",
                    i === active ? "bg-white" : "bg-white/50 hover:bg-white/70",
                  ].join(" ")}
                />
              ))}
            </div>
          </div>

          {/* Thumbnails */}
          <div className="mt-3 flex items-center justify-center gap-3 pb-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(i)}
                className={[
                  "overflow-hidden rounded-lg border bg-white shadow-sm transition",
                  i === active ? "border-gray-900" : "border-gray-200 hover:border-gray-300",
                ].join(" ")}
              >
                <img src={s.src} alt={s.alt} className="h-14 w-24 object-cover sm:h-16 sm:w-28" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
