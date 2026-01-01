import { useEffect, useMemo, useState } from "react";
import { Container } from "../layout/Container";
import { getHeroSlides } from "../../lib/images";

function ArrowButton({
  dir,
  onClick,
}: {
  dir: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "left" ? "Previous slide" : "Next slide"}
      className={[
        "absolute top-1/2 z-20 -translate-y-1/2",
        dir === "left" ? "left-5 sm:left-6" : "right-5 sm:right-6",
        "grid h-11 w-11 sm:h-12 sm:w-12 place-items-center rounded-lg bg-white/90 text-slate-900",
        "shadow-lg ring-1 ring-black/10 transition hover:bg-white",
      ].join(" ")}
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        {dir === "left" ? (
          <path
            d="M14 6l-6 6 6 6"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M10 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  );
}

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

  const prev = () => setActive((p) => (p - 1 + slides.length) % slides.length);
  const next = () => setActive((p) => (p + 1) % slides.length);

  return (
    <section className="pt-6">
      <Container>
        <div className="rounded-2xl shadow-xl ring-1 ring-black/5">
          {/* Main banner */}
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={current.src}
              alt={current.alt}
              className="h-[260px] w-full object-cover sm:h-[360px] lg:h-[460px]"
              loading="eager"
            />

            {/* Arrows (like live site) */}
            {slides.length > 1 ? (
              <>
                <ArrowButton dir="left" onClick={prev} />
                <ArrowButton dir="right" onClick={next} />
              </>
            ) : null}

            {/* Bottom preview pill (like live site) */}
            {slides.length > 1 ? (
              <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2">
                <div className="rounded-xl bg-black/35 px-3 py-2 backdrop-blur-sm ring-1 ring-white/15">
                  <div className="flex items-center gap-3">
                    {slides.slice(0, 3).map((s, i) => {
                      const isActive = i === active;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setActive(i)}
                          className={[
                            "relative overflow-hidden rounded-lg transition",
                            isActive
                              ? "ring-2 ring-amber-300"
                              : "ring-1 ring-white/25 hover:ring-white/40",
                          ].join(" ")}
                          aria-label={`Go to slide ${i + 1}`}
                        >
                          <img
                            src={s.src}
                            alt={s.alt}
                            className="h-10 w-20 object-cover sm:h-12 sm:w-24"
                            loading="lazy"
                          />
                          {isActive ? (
                            <div className="absolute -bottom-1 left-2 right-2 h-2 rounded bg-yellow-300/90" />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
