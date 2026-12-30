import type { ReactNode } from "react";

interface FiltersLayoutProps {
  children: ReactNode;
  activeFilters: ReactNode;
}

export default function FiltersLayout({
  children,
  activeFilters,
}: FiltersLayoutProps) {
  return (
    <section className="flex flex-col items-start gap-6">
      <div className="flex flex-1 items-center justify-start gap-2 md:gap-6">
        {children}
      </div>
      {activeFilters}
    </section>
  );
}
