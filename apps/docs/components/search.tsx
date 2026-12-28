"use client";

import { Search as SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Command } from "szym-ui";
import { components, guides, type Page } from "@/lib/nav";

const groups = [
  { value: "Guides", items: guides },
  { value: "Components", items: components },
];

export function Search() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-10 cursor-pointer items-center gap-2.5 rounded-input bg-muted px-2.5 text-sm text-muted-foreground outline-offset-2 outline-primary-text transition-colors hover:text-foreground focus-visible:outline-2 sm:w-72 sm:px-3.5"
      >
        <SearchIcon aria-hidden className="size-5" />
        <span className="sr-only sm:not-sr-only">Search docs</span>
        <kbd className="ml-auto hidden rounded-mini border border-border bg-background px-1.5 py-0.5 font-sans text-xs sm:block">
          Ctrl K
        </kbd>
      </button>
      <Command.Dialog open={open} onOpenChange={setOpen} label="Search docs">
        <Command.Root<Page>
          items={groups}
          itemToString={(page) => `${page.title} ${page.description}`}
        >
          <Command.Input placeholder="Search docs" aria-label="Search docs" />
          <Command.Empty>No pages match. Try a shorter word.</Command.Empty>
          <Command.List className="max-h-[min(24rem,60vh)]">
            {(group: (typeof groups)[number]) => (
              <Command.Group key={group.value} items={group.items}>
                <Command.GroupLabel>{group.value}</Command.GroupLabel>
                <Command.Collection>
                  {(page: Page) => (
                    <Command.Item
                      key={page.href}
                      value={page}
                      onClick={() => {
                        setOpen(false);
                        router.push(page.href);
                      }}
                    >
                      <span className="shrink-0">{page.title}</span>
                      <span className="truncate font-normal text-muted-foreground max-sm:hidden">
                        {page.description}
                      </span>
                    </Command.Item>
                  )}
                </Command.Collection>
              </Command.Group>
            )}
          </Command.List>
        </Command.Root>
      </Command.Dialog>
    </>
  );
}
