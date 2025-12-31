import type { PropsWithChildren } from "react";

export function Container({ children }: PropsWithChildren) {
  // Reference design uses a slightly wider container than Tailwind's 7xl (1280px).
  // Keep this single source-of-truth so every section aligns.
  return <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">{children}</div>;
}
