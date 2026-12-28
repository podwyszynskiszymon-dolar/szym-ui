"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type ComponentProps, type ReactNode } from "react";
import { focusRing } from "../../lib/recipes";
import { cn } from "../../lib/utils";
import { getPageItems } from "./pages";

export interface PaginationProps extends Omit<ComponentProps<"nav">, "onChange" | "children"> {
  /** Total number of items. */
  count: number;
  /** Items per page. */
  perPage?: number;
  /** Current page, starting at 1 (controlled). */
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** Pages shown on each side of the current one. */
  siblingCount?: number;
  /** Renders links instead of buttons. */
  getPageHref?: (page: number) => string;
  /** Shows "Showing 1 – 10 of 100" below the buttons. */
  showSummary?: boolean;
  labels?: Partial<typeof defaultLabels>;
}

const defaultLabels = {
  nav: "Pagination",
  previous: "Previous page",
  next: "Next page",
  page: (page: number) => `Page ${page}`,
  summary: (from: number, to: number, count: number): ReactNode =>
    `Showing ${from} – ${to} of ${count}`,
};

const item = `inline-flex size-10 cursor-pointer select-none items-center justify-center rounded-input text-[15px] font-medium text-foreground tabular-nums transition-colors hover:bg-muted motion-reduce:transition-none disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground ${focusRing}`;

export function Pagination({
  count,
  perPage = 10,
  page: controlled,
  defaultPage = 1,
  onPageChange,
  siblingCount = 1,
  getPageHref,
  showSummary = false,
  labels,
  className,
  ...props
}: PaginationProps) {
  const text = { ...defaultLabels, ...labels };
  const total = Math.max(1, Math.ceil(count / perPage));
  const [internal, setInternal] = useState(defaultPage);
  const page = Math.min(Math.max(1, controlled ?? internal), total);

  const go = (next: number) => {
    setInternal(next);
    if (next !== page) onPageChange?.(next);
  };

  const control = (target: number, label: string, content: ReactNode, disabled = false) => {
    const common = {
      className: item,
      "aria-label": label,
      "aria-current": content === target && target === page ? ("page" as const) : undefined,
    };
    if (getPageHref) {
      return disabled ? (
        <span {...common} role="link" aria-disabled="true">
          {content}
        </span>
      ) : (
        <a {...common} href={getPageHref(target)} onClick={() => go(target)}>
          {content}
        </a>
      );
    }
    return (
      <button {...common} type="button" disabled={disabled} onClick={() => go(target)}>
        {content}
      </button>
    );
  };

  return (
    <nav aria-label={text.nav} {...props} className={cn("flex flex-col items-center gap-3", className)}>
      <ul className="flex list-none flex-wrap items-center gap-1">
        <li className="mr-2">
          {control(page - 1, text.previous, <ChevronLeft aria-hidden className="size-5" />, page <= 1)}
        </li>
        {getPageItems(page, total, siblingCount).map((entry) =>
          typeof entry === "number" ? (
            <li key={entry}>{control(entry, text.page(entry), entry)}</li>
          ) : (
            <li key={entry} aria-hidden className="w-10 text-center text-muted-foreground">
              …
            </li>
          ),
        )}
        <li className="ml-2">
          {control(page + 1, text.next, <ChevronRight aria-hidden className="size-5" />, page >= total)}
        </li>
      </ul>
      {showSummary && (
        <p className="text-sm text-muted-foreground">
          {text.summary(count === 0 ? 0 : (page - 1) * perPage + 1, Math.min(page * perPage, count), count)}
        </p>
      )}
    </nav>
  );
}
