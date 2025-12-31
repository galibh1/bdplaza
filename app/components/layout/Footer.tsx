import { Link } from "react-router";
import { Container } from "./Container";
import { images } from "../../lib/images";

const shoppingLinks = [
  { to: "/stall-list", label: "Stall List" },
  { to: "/shopping-mall", label: "Shopping Mall" },
  { to: "/brand", label: "Brand" },
  { to: "/new-arrivals", label: "New Arrivals" },
  { to: "/best-sellers", label: "Best Sellers" },
] as const;

const knowledgeLinks = [
  { to: "/blog", label: "Blog" },
  { to: "/faq", label: "FAQ" },
  { to: "/how-to-buy", label: "How to Buy" },
  { to: "/shipping-info", label: "Shipping Info" },
] as const;

const infoLinks = [
  { to: "/contact", label: "Contact Us" },
  { to: "/sell", label: "Sell on BDPlaza" },
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms & Conditions" },
  { to: "/return-policy", label: "Return Policy" },
] as const;

function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid h-11 w-11 place-items-center rounded-lg bg-slate-200/10 text-slate-100 ring-1 ring-white/10 transition hover:bg-slate-200/15">
      {children}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-0 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-slate-200">
      <Container>
        <div className="grid gap-10 py-16 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="text-4xl font-black tracking-tight text-sky-300">{images.brand.name}</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Your trusted marketplace for quality products. Shop with confidence and enjoy seamless shopping
              experience with us.
            </p>

            <div className="mt-8">
              <div className="text-base font-bold text-white">Subscribe to Newsletter</div>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex w-full items-center gap-3 rounded-lg bg-white/10 px-4 py-3 ring-1 ring-white/10">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-slate-300" aria-hidden="true">
                    <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                  <input
                    placeholder="Enter your email"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-400"
                  />
                </div>
                <button
                  type="button"
                  className="grid h-12 w-14 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-sm"
                  aria-label="Subscribe"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                    <path
                      d="M3 11l18-8-8 18-2-7-8-3z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mt-8 space-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <span className="opacity-80">📞</span> +880 123-456-7890
              </div>
              <div className="flex items-center gap-3">
                <span className="opacity-80">✉️</span> support@BDPlaza.com
              </div>
              <div className="flex items-center gap-3">
                <span className="opacity-80">📍</span> Dhaka, Bangladesh
              </div>
            </div>
          </div>

          <div>
            <div className="text-lg font-black text-white underline decoration-sky-400 decoration-2 underline-offset-8">
              Shopping
            </div>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              {shoppingLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-lg font-black text-white underline decoration-sky-400 decoration-2 underline-offset-8">
              Knowledge Base
            </div>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              {knowledgeLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-lg font-black text-white underline decoration-sky-400 decoration-2 underline-offset-8">
              Information
            </div>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              {infoLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="text-sm text-slate-300">
              © 2025 BDPlaza. All rights reserved. Made with <span className="text-red-400">❤</span> in Bangladesh
            </div>

            <div className="flex items-center gap-3">
              <SocialIcon>
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M13 22v-8h3l1-4h-4V7c0-1 .5-2 2-2h2V1h-3c-3 0-5 2-5 5v4H8v4h3v8h2z" />
                </svg>
              </SocialIcon>
              <SocialIcon>
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm10 2H7a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm-5 4a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm6-2a1 1 0 110 2 1 1 0 010-2z" />
                </svg>
              </SocialIcon>
              <SocialIcon>
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M10 15l6-3-6-3v6z" />
                  <path d="M21 7a3 3 0 00-2-2c-2-.5-5-.5-7-.5s-5 0-7 .5a3 3 0 00-2 2 31 31 0 000 10 3 3 0 002 2c2 .5 5 .5 7 .5s5 0 7-.5a3 3 0 002-2 31 31 0 000-10z" />
                </svg>
              </SocialIcon>
              <SocialIcon>
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 14.5v-5H11V9h2V7.8c0-2 1.2-3.1 3-3.1.9 0 1.7.1 1.7.1v2h-1c-1 0-1.3.6-1.3 1.3V9h2.2l-.3 2.5H15v5H13z" />
                </svg>
              </SocialIcon>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-300">
              <span>We Accept:</span>
              <div className="flex items-center gap-2">
                {images.payments.items.map((p) => (
                  <span
                    key={p.id}
                    className="rounded-md bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100 ring-1 ring-white/10"
                  >
                    {p.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
