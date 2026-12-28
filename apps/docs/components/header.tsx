import Link from "next/link";
import { buttonVariants } from "szym-ui";
import { MobileNav } from "./mobile-nav";
import { Search } from "./search";
import { ThemeToggle } from "./theme-toggle";

export const repoUrl = "https://github.com/podwyszynskiszymon-dolar/szym-ui";

export function Header() {
  return (
    <header className="sticky top-0 z-40 flex h-[71px] items-center gap-3 border-b border-border bg-background px-4 sm:px-6">
      <MobileNav />
      <Link
        href="/"
        className="flex items-center gap-2.5 rounded-mini text-lg font-semibold tracking-tight outline-offset-4 outline-primary-text focus-visible:outline-2 lg:w-[210px]"
      >
        <svg aria-hidden viewBox="0 0 20 20" className="size-5 fill-primary-text">
          <rect width="12" height="5.5" x="8" rx="2" />
          <rect width="20" height="5.5" y="7.25" rx="2" opacity=".55" />
          <rect width="12" height="5.5" y="14.5" rx="2" />
        </svg>
        szym-ui
      </Link>
      <Search />
      <div className="ml-auto flex items-center gap-1">
        <a href={repoUrl} className={buttonVariants({ variant: "ghost", size: "sm", className: "max-sm:hidden" })}>
          GitHub
        </a>
        <ThemeToggle />
      </div>
    </header>
  );
}
