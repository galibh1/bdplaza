import { Container } from "../layout/Container";

type Feature = {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
};

function FeatureIconBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-sm">
      {children}
    </div>
  );
}

const features: Feature[] = [
  {
    title: "Free Shipping",
    subtitle: "On orders over $50",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path d="M3 7h11v10H3z" stroke="currentColor" strokeWidth="2" />
        <path d="M14 10h4l3 3v4h-7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M7 19a1 1 0 100-2 1 1 0 000 2zm10 0a1 1 0 100-2 1 1 0 000 2z" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Secure Payment",
    subtitle: "100% Protected",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path d="M7 11V8a5 5 0 0110 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M6 11h12v10H6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Easy Returns",
    subtitle: "30 Day Guarantee",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path d="M7 7h10v10H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M7 12H3m0 0l2-2M3 12l2 2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "24/7 Support",
    subtitle: "Always Here to Help",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path d="M4 12a8 8 0 0116 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M4 12v4a2 2 0 002 2h1v-6H6a2 2 0 00-2 2z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M20 12v4a2 2 0 01-2 2h-1v-6h1a2 2 0 012 2z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function FeatureStrip() {
  return (
    <section className="mt-24">
      <div className="bg-gradient-to-b from-emerald-50 to-slate-900 py-10">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-xl bg-slate-800/70 p-6 shadow-sm ring-1 ring-white/10 backdrop-blur"
              >
                <div className="flex items-center gap-4">
                  <FeatureIconBox>{f.icon}</FeatureIconBox>
                  <div>
                    <div className="text-base font-black text-white">{f.title}</div>
                    <div className="text-sm text-slate-300">{f.subtitle}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
