import { Link } from "react-router";
import { Container } from "../layout/Container";
import type { ReactNode } from "react";

export type ProductCardData = {
  id: string;
  name: string;
  price: string;
  imageSrc: string;
  originalPrice?: string;
  discountBadge?: string; // e.g. "-1%"
  saveText?: string; // e.g. "Save ৳ 5.50"
};

function HeartIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 21s-7-4.4-9.2-8.4C1.1 9.1 3.2 6 6.7 6c1.8 0 3.2 0.9 3.9 2 0.7-1.1 2.1-2 3.9-2 3.5 0 5.6 3.1 3.9 6.6C19 16.6 12 21 12 21z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EyeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function ProductCard({ p }: { p: ProductCardData }) {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-lg">
      <div className="relative">
        <div className="h-[220px] w-full bg-gray-100">
          <img src={p.imageSrc} alt={p.name} className="h-full w-full object-cover" loading="lazy" />
        </div>

        {p.discountBadge ? (
          <div className="absolute left-3 top-3 rounded-md bg-pink-500 px-2 py-1 text-xs font-bold text-white">
            {p.discountBadge}
          </div>
        ) : null}

        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition group-hover:opacity-100">
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-lg bg-white shadow-sm ring-1 ring-black/10 hover:bg-gray-50"
            aria-label="Add to wishlist"
          >
            <HeartIcon className="h-5 w-5 text-gray-700" />
          </button>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-lg bg-white shadow-sm ring-1 ring-black/10 hover:bg-gray-50"
            aria-label="Quick view"
          >
            <EyeIcon className="h-5 w-5 text-gray-700" />
          </button>
        </div>
      </div>

      <div className="px-5 pb-5 pt-4">
        <div className="line-clamp-2 min-h-[44px] text-[15px] font-semibold text-slate-900">{p.name}</div>

        <div className="mt-2 flex items-end gap-2">
          <div className="text-lg font-extrabold text-green-600">{p.price}</div>
          {p.originalPrice ? <div className="text-sm text-gray-400 line-through">{p.originalPrice}</div> : null}
        </div>

        {p.saveText ? <div className="mt-1 text-xs text-green-600">{p.saveText}</div> : null}

        <div className="mt-4">
          <Link
            to="/shop"
            className="inline-flex w-full items-center justify-center rounded-md bg-gradient-to-r from-emerald-400 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:from-emerald-500 hover:to-indigo-600"
          >
            View Details
          </Link>
        </div>
      </div>

      <div className="h-1 w-full bg-transparent transition group-hover:bg-gradient-to-r group-hover:from-emerald-400 group-hover:to-indigo-500" />
    </div>
  );
}

export function ProductGridSection({
  title,
  products,
  ctaLabel = "All Products→",
  ctaTo = "/shop",
  showContainer = true,
}: {
  title: string;
  products: ProductCardData[];
  ctaLabel?: string;
  ctaTo?: string;
  showContainer?: boolean;
}) {
  const Wrapper = showContainer ? Container : (({ children }: { children: ReactNode }) => <>{children}</>);

  const parts = title.trim().split(" ");
  const last = parts.pop() ?? "";
  const left = parts.join(" ");

  return (
    <section className="mt-16">
      <Wrapper>
        <div className="flex items-start justify-between gap-6">
          <div>
            <h3 className="text-4xl font-black tracking-tight text-slate-900">
              {left} <span className="text-green-600">{last}</span>
            </h3>
            <div className="mt-3 h-1 w-16 rounded bg-green-600" />
          </div>
          <Link
            to={ctaTo}
            className="mt-2 inline-flex shrink-0 items-center rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-green-200/60 hover:bg-green-700"
          >
            {ctaLabel}
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </Wrapper>
    </section>
  );
}
