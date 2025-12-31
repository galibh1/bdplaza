import { Link } from "react-router";
import { useMemo, useState } from "react";
import { Container } from "./Container";

type TopAction = {
  to: string;
  label: string;
  variant: "primary" | "warning";
  icon: React.ReactNode;
  badge?: number;
};

function ChevronDownIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M21 21l-4.3-4.3m1.8-5.2a7 7 0 11-14 0 7 7 0 0114 0z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StoreIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 10V20h16V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M3 10l2-7h14l2 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M9 20v-6h6v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CartIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 6h15l-1.5 9h-12z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M6 6l-1-3H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M9 20a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
        fill="currentColor"
      />
    </svg>
  );
}

function TrophyIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M8 4h8v3a4 4 0 01-8 0V4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M6 7H4a2 2 0 000 4h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 7h2a2 2 0 010 4h-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 11v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M9 21h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M10 15h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function LoginIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M10 17l5-5-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M21 3v18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function BrandMark() {
  // Inline SVG logo mark (not a hardcoded image path).
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-md text-blue-600">
        <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
          <path d="M10 42V14l14-8 14 8v28" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          <path d="M18 42V26h12v16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          <path d="M14 20h20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
      <div className="leading-tight">
        <div className="text-[20px] font-black tracking-[0.12em] text-blue-600">BDPLAZA</div>
        <div className="text-[10px] font-semibold tracking-[0.26em] text-blue-500">YOUR ONLINE MARKET</div>
      </div>
    </div>
  );
}

function ActionButton({ action }: { action: TopAction }) {
  const base =
    "relative inline-flex h-[40px] items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold shadow-sm transition";
  const styles =
    action.variant === "warning"
      ? "bg-orange-500 text-white hover:bg-orange-600"
      : "bg-blue-600 text-white hover:bg-blue-700";

  return (
    <Link to={action.to} className={`${base} ${styles}`}>
      <span className="grid place-items-center">{action.icon}</span>
      <span>{action.label}</span>
      {typeof action.badge === "number" ? (
        <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-red-600 text-[11px] font-extrabold text-white">
          {action.badge}
        </span>
      ) : null}
    </Link>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const actions = useMemo<TopAction[]>(
    () => [
      { to: "/sell", label: "Sell", variant: "primary", icon: <StoreIcon className="h-5 w-5" /> },
      { to: "/cart", label: "Cart", variant: "primary", icon: <CartIcon className="h-5 w-5" />, badge: 0 },
      { to: "/shop", label: "Points", variant: "warning", icon: <TrophyIcon className="h-5 w-5" />, badge: 0 },
      { to: "/login", label: "Sign In", variant: "primary", icon: <LoginIcon className="h-5 w-5" /> },
    ],
    [],
  );

  const categories = useMemo(
    () => [
      "Firefighting Accessories",
      "Ventilation",
      "Firefighting System",
      "Firefighting Extinguisher",
      "Fire Protection",
      "Firefighting Detection",
    ],
    [],
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Top header */}
      <div className="border-b border-gray-100">
        <Container>
          <div className="flex items-center gap-4 py-4">
            <div className="shrink-0">
              <Link to="/" aria-label="BDPlaza home">
                <BrandMark />
              </Link>
            </div>

            {/* Search */}
            <div className="hidden flex-1 md:block">
              <div className="relative mx-auto max-w-[680px]">
                <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  className="h-[44px] w-full rounded-full border border-gray-200 bg-white pl-11 pr-5 text-sm shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500"
                  placeholder="Search for products, brands and more..."
                />
              </div>
            </div>

            {/* Actions */}
            <div className="ml-auto hidden items-center gap-3 md:flex">
              {actions.map((a) => (
                <ActionButton key={a.label} action={a} />
              ))}
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="ml-auto inline-flex items-center justify-center rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 md:hidden"
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>

          {/* Mobile search + actions */}
          {mobileOpen ? (
            <div className="pb-4 md:hidden">
              <div className="relative">
                <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  className="h-[44px] w-full rounded-full border border-gray-200 bg-white pl-11 pr-5 text-sm shadow-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500"
                  placeholder="Search for products, brands and more..."
                />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {actions.map((a) => (
                  <ActionButton key={a.label} action={a} />
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </div>

      {/* Gradient category bar */}
      <div className="bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400">
        <Container>
          <div className="flex h-12 items-center justify-center gap-8 overflow-x-auto whitespace-nowrap px-2">
            {categories.map((c) => (
              <Link
                key={c}
                to="/shop"
                className="flex items-center gap-1 text-sm font-semibold text-white drop-shadow-sm hover:underline underline-offset-4"
              >
                {c}
                <ChevronDownIcon className="h-4 w-4 opacity-90" />
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </header>
  );
}
