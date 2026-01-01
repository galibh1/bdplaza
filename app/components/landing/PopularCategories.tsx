import { Link } from "react-router";
import { Container } from "../layout/Container";

type Category = {
  name: string;
  to: string;
  icon: React.ReactNode;
};

function IconLaptop() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10" aria-hidden="true">
      <path d="M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M6 6h12v9H6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
function IconChip() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10" aria-hidden="true">
      <path d="M8 8h8v8H8z" stroke="currentColor" strokeWidth="2" />
      <path
        d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function IconShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10 text-emerald-500" aria-hidden="true">
      <path
        d="M12 3l7 4v6c0 5-3 8-7 9-4-1-7-4-7-9V7l7-4z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M9 12l2 2 4-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconPlane() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10" aria-hidden="true">
      <path d="M3 12l18-7-7 18-2-8-9-3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
function IconHealth() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10" aria-hidden="true">
      <path
        d="M4 13h4l2 6 4-14 2 8h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function IconCar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10" aria-hidden="true">
      <path d="M5 16l1-4a2 2 0 012-2h8a2 2 0 012 2l1 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 16h16v3H4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M7 19a1 1 0 100-2 1 1 0 000 2zm10 0a1 1 0 100-2 1 1 0 000 2z" fill="currentColor" />
    </svg>
  );
}
function IconSofa() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10" aria-hidden="true">
      <path d="M5 11a2 2 0 012-2h10a2 2 0 012 2v6H5v-6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M4 17v3M20 17v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
function IconBuilding() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10" aria-hidden="true">
      <path d="M4 21V3h16v18" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
function IconBook() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10 text-teal-500" aria-hidden="true">
      <path d="M4 19a2 2 0 012-2h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M6 3h14v16H6a2 2 0 00-2 2V5a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const categories: Category[] = [
  { name: "Computers", to: "/shop", icon: <IconLaptop /> },
  { name: "Electronics", to: "/shop", icon: <IconChip /> },
  { name: "Security", to: "/shop", icon: <IconShield /> },
  { name: "Travel", to: "/shop", icon: <IconPlane /> },
  { name: "Health", to: "/shop", icon: <IconHealth /> },
  { name: "Car &\nBike", to: "/shop", icon: <IconCar /> },
  { name: "Furniture", to: "/shop", icon: <IconSofa /> },
  { name: "Real\nEstate", to: "/shop", icon: <IconBuilding /> },
  { name: "Books", to: "/shop", icon: <IconBook /> },
];

export function PopularCategories() {
  return (
    <section className="mt-10">
      <Container>
        {/* match live: big heading + green underline, button right */}
        <div className="flex items-start justify-between gap-6">
          <div>
            <h2 className="text-[42px] font-black tracking-tight text-slate-900">Popular Categories</h2>
            <p className="mt-2 text-sm text-slate-500">Explore our trending collections</p>
            <div className="mt-4 h-1 w-16 rounded bg-green-600" />
          </div>

          <Link
            to="/shop"
            className="mt-4 hidden shrink-0 items-center rounded-lg bg-green-600 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-green-200/60 hover:bg-green-700 md:inline-flex"
          >
            All Categories →
          </Link>
        </div>

        {/* match live: horizontal scroll row */}
        <div className="mt-8 -mx-4 overflow-x-auto px-4">
          <div className="flex min-w-max gap-6 pb-3">
            {categories.map((c) => (
              <Link
                key={c.name}
                to={c.to}
                className="w-[180px] rounded-2xl bg-white p-6 text-center shadow-md shadow-black/5 ring-1 ring-black/5 transition hover:shadow-lg"
              >
                <div className="mx-auto grid h-16 w-16 place-items-center text-slate-900">{c.icon}</div>
                <div className="mt-3 whitespace-pre-line text-base font-semibold text-slate-800">{c.name}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* mobile button */}
        <div className="mt-4 md:hidden">
          <Link to="/shop" className="inline-flex rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white">
            All Categories →
          </Link>
        </div>
      </Container>
    </section>
  );
}
