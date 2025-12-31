import { useState } from "react";
import { Link } from "react-router";
import { Container } from "../layout/Container";

type Item = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={`h-5 w-5 text-green-600 transition-transform ${open ? "rotate-180" : "rotate-0"}`}
      aria-hidden="true"
    >
      <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconShop() {
  return <span className="text-xl">🏪</span>;
}
function IconBuyer() {
  return <span className="text-xl">🛍️</span>;
}
function IconSeller() {
  return <span className="text-xl">💼</span>;
}

const items: Item[] = [
  {
    title: "E-Marketplace",
    description:
      "BD Plaza is a Trustworthy Online Stall based e-Marketplace for Bangladeshi Buyers & Sellers based on the concept of Trade Fair.",
    icon: <IconShop />,
  },
  {
    title: "Buyers",
    description:
      "Buyers can compare products from multiple sellers and can visit the sellers shop along with the online order facility.",
    icon: <IconBuyer />,
  },
  {
    title: "Sellers",
    description: "Sellers can Sell products on BD Plaza and can communicate with the Buyers directly.",
    icon: <IconSeller />,
  },
];

export function AboutBdPlaza() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="mt-20 bg-gradient-to-b from-emerald-50 to-white py-20">
      <Container>
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-5xl font-black tracking-tight text-slate-900">
              What is <span className="text-green-600">BD Plaza</span>?
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Everything you need to know about Bangladesh&apos;s trusted e-marketplace
            </p>
          </div>

          <div className="mt-12 space-y-5">
            {items.map((it, idx) => {
              const open = idx === openIndex;
              return (
                <div
                  key={it.title}
                  className="rounded-xl bg-white shadow-md shadow-emerald-900/5 ring-1 ring-black/5"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="grid h-10 w-10 place-items-center rounded-lg bg-slate-50 ring-1 ring-black/5">
                        {it.icon}
                      </div>
                      <div className="text-2xl font-black text-slate-900">{it.title}</div>
                    </div>
                    <Chevron open={open} />
                  </button>

                  {open ? (
                    <div className="px-6 pb-6">
                      <p className="text-base leading-relaxed text-slate-600">{it.description}</p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <div className="text-lg font-semibold text-slate-900">Still have questions?</div>
            <Link
              to="/contact"
              className="mt-4 inline-flex items-center rounded-lg bg-green-600 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-green-200/60 hover:bg-green-700"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
