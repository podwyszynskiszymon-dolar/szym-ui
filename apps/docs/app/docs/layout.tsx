import type { ReactNode } from "react";
import { NavLinks } from "@/components/nav-links";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
      <div className="sticky top-[71px] hidden h-[calc(100vh-71px)] overflow-y-auto border-r border-border px-4 py-5 lg:block">
        <NavLinks />
      </div>
      {children}
    </div>
  );
}
