import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { getHeadings } from "@/lib/content";
import { allPages, type Page } from "@/lib/nav";

const pagerLink =
  "flex items-center gap-2 rounded-input border border-border px-4 py-3 text-sm font-medium outline-offset-2 outline-primary-text transition-colors hover:bg-muted focus-visible:outline-2";

export async function DocPage({
  page,
  path,
  children,
}: {
  page: Page;
  path: string;
  children: ReactNode;
}) {
  const headings = await getHeadings(path);
  const index = allPages.indexOf(page);
  const previous = allPages[index - 1];
  const next = allPages[index + 1];

  return (
    <div className="flex gap-12 px-4 py-10 sm:px-10 lg:py-16">
      <main id="content" className="mx-auto w-full max-w-3xl min-w-0">
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {page.title}
        </h1>
        <p className="mt-3 text-lg font-medium text-pretty text-muted-foreground sm:text-xl">
          {page.description}
        </p>
        <article className="mt-8">{children}</article>
        <nav aria-label="Previous and next page" className="mt-16 flex flex-wrap justify-between gap-3">
          {previous && (
            <Link href={previous.href} className={pagerLink}>
              <ArrowLeft aria-hidden className="size-4" />
              {previous.title}
            </Link>
          )}
          {next && (
            <Link href={next.href} className={`ml-auto ${pagerLink}`}>
              {next.title}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          )}
        </nav>
      </main>
      {headings.length > 1 && (
        <aside className="sticky top-[119px] hidden h-fit max-h-[calc(100vh-140px)] w-48 shrink-0 overflow-y-auto xl:block">
          <nav aria-labelledby="toc">
            <p id="toc" className="mb-3 text-sm font-semibold">
              On this page
            </p>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              {headings.map((heading) => (
                <li key={heading.id} className={heading.level === 3 ? "pl-3" : undefined}>
                  <a href={`#${heading.id}`} className="rounded-mini outline-primary-text hover:text-foreground focus-visible:outline-2">
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      )}
    </div>
  );
}
