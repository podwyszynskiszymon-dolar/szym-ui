"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "szym-ui";
import { components, guides, type Page } from "@/lib/nav";

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname().replace(/\/$/, "");

  const section = (title: string, pages: Page[]) => (
    <div>
      <p className="mb-2 px-2.5 text-sm font-semibold text-muted-foreground">{title}</p>
      <ul>
        {pages.map((page) => {
          const active = pathname === page.href;
          return (
            <li key={page.href}>
              <Link
                href={page.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-9 items-center rounded-item px-2.5 text-sm font-medium outline-primary-text transition-colors hover:bg-muted focus-visible:outline-2",
                  active ? "bg-highlight font-semibold text-primary-text" : "text-foreground-alt",
                )}
              >
                {page.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <nav aria-label="Docs" className="flex flex-col gap-7">
      {section("Guides", guides)}
      {section("Components", components)}
    </nav>
  );
}
