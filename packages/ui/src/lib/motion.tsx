"use client";

import { useLayoutEffect, useRef } from "react";
import { cn } from "./utils";

// These helpers render one element inside the container they animate and reach
// the container through `parentElement`, so callers keep their own refs.

const useBrowserLayoutEffect = typeof window === "undefined" ? () => {} : useLayoutEffect;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fades elements in one after another. */
function cascade(elements: Iterable<Element>, step: number) {
  if (reducedMotion()) return;
  Array.from(elements).forEach((element, index) => {
    // Moves down into place: starting lower would flash a scrollbar in short popups.
    element.animate?.(
      [{ opacity: 0, translate: "0 -6px" }, { opacity: 1, translate: "0 0" }],
      {
        duration: 260,
        delay: Math.min(index, 12) * step,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      },
    );
  });
}

function offsetWithin(element: HTMLElement, root: HTMLElement) {
  let left = 0;
  let top = 0;
  let node: HTMLElement | null = element;
  while (node && node !== root) {
    left += node.offsetLeft;
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { left, top };
}

const listItems =
  '[role="option"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

export interface GlideProps {
  /** Selector for the element to sit behind. Nothing is drawn unless exactly one matches. */
  match: string;
  /** Also bring list items in one by one when the popup opens. */
  cascadeItems?: boolean;
  className?: string;
}

/**
 * A highlight that slides between items. The container must be `relative isolate`.
 * While it is active the container gets `data-gliding`, which makes the items' own
 * highlight transparent (see `--item-highlight` in theme.css).
 */
export function Glide({ match, cascadeItems, className }: GlideProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useBrowserLayoutEffect(() => {
    const pill = ref.current;
    const root = pill?.parentElement;
    if (!pill || !root) return;

    const place = (jump = false) => {
      const found = root.querySelectorAll<HTMLElement>(match);
      const target = found.length === 1 ? found[0] : undefined;
      if (!target) {
        root.removeAttribute("data-gliding");
        pill.style.opacity = "0";
        return;
      }
      const instant = jump || !root.hasAttribute("data-gliding");
      if (instant) pill.style.transition = "none";
      const { left, top } = offsetWithin(target, root);
      pill.style.translate = `${left}px ${top}px`;
      pill.style.width = `${target.offsetWidth}px`;
      pill.style.height = `${target.offsetHeight}px`;
      pill.style.opacity = "1";
      root.setAttribute("data-gliding", "");
      if (instant) {
        // Apply the position before transitions come back.
        void pill.offsetWidth;
        pill.style.transition = "";
      }
    };

    const reveal = () => {
      const popup = root.closest("[data-open]");
      if (cascadeItems && popup && !popup.hasAttribute("data-instant")) {
        cascade(root.querySelectorAll(listItems), 24);
      }
    };

    place();
    reveal();

    const mutations = new MutationObserver((records) => {
      place();
      // A select can stay mounted while closed, so watch for it opening again.
      if (records.some((r) => r.target === root && r.attributeName === "data-open")) reveal();
    });
    mutations.observe(root, {
      subtree: true,
      childList: true,
      attributeFilter: ["data-highlighted", "data-pressed", "data-open"],
    });
    // Jump on resize: a highlight still shrinking would overflow and flash scrollbars.
    const resize = new ResizeObserver(() => place(true));
    resize.observe(root);
    return () => {
      mutations.disconnect();
      resize.disconnect();
      root.removeAttribute("data-gliding");
    };
  }, [match, cascadeItems]);

  return (
    <span
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-0 left-0 -z-1 rounded-item bg-highlight opacity-0 transition-[translate,width,height,opacity] duration-200 ease-glide motion-reduce:transition-none",
        className,
      )}
    />
  );
}

/** Brings the direct children of a dialog in one by one. */
export function CascadeChildren() {
  const ref = useRef<HTMLSpanElement>(null);
  useBrowserLayoutEffect(() => {
    const root = ref.current?.parentElement;
    if (root) {
      cascade(
        Array.from(root.children).filter((child) => child !== ref.current && !child.hasAttribute("data-dialog-close")),
        45,
      );
    }
  }, []);
  return <span ref={ref} aria-hidden hidden />;
}
