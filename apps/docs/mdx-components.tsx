import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentProps, ReactElement } from "react";
import { Code } from "@/components/code";
import { Demo } from "@/components/demo";

const components: MDXComponents = {
  Demo,
  h2: (props: ComponentProps<"h2">) => (
    // oxlint-disable-next-line jsx-a11y/heading-has-content
    <h2 {...props} className="mt-14 mb-4 text-2xl font-semibold tracking-tight" />
  ),
  h3: (props: ComponentProps<"h3">) => (
    // oxlint-disable-next-line jsx-a11y/heading-has-content
    <h3 {...props} className="mt-9 mb-3 text-lg font-semibold tracking-tight" />
  ),
  p: (props: ComponentProps<"p">) => (
    <p {...props} className="my-4 leading-7 text-pretty text-foreground-alt" />
  ),
  ul: (props: ComponentProps<"ul">) => (
    <ul {...props} className="my-4 flex list-disc flex-col gap-2 pl-5 leading-7 text-foreground-alt marker:text-muted-foreground" />
  ),
  ol: (props: ComponentProps<"ol">) => (
    <ol {...props} className="my-4 flex list-decimal flex-col gap-2 pl-5 leading-7 text-foreground-alt marker:text-muted-foreground" />
  ),
  strong: (props: ComponentProps<"strong">) => (
    <strong {...props} className="font-semibold text-foreground" />
  ),
  a: ({ href = "", children }: ComponentProps<"a">) => (
    <Link href={href} className="rounded-mini font-medium text-primary-text underline decoration-primary-text/40 underline-offset-4 outline-primary-text transition-colors hover:decoration-primary-text focus-visible:outline-2">
      {children}
    </Link>
  ),
  code: (props: ComponentProps<"code">) => (
    <code {...props} className="rounded-mini bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground" />
  ),
  pre: ({ children }: ComponentProps<"pre">) => {
    const { className = "", children: code } = (
      children as ReactElement<{ className?: string; children: string }>
    ).props;
    return (
      <div className="my-5 overflow-hidden rounded-card-sm border border-border bg-background-alt shadow-card">
        <Code code={code} lang={className.replace("language-", "") || "text"} />
      </div>
    );
  },
  table: (props: ComponentProps<"table">) => (
    // Focusable so keyboard users can scroll wide tables.
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div role="group" aria-label="Table" tabIndex={0} className="my-5 overflow-x-auto rounded-card-sm border border-border shadow-card outline-primary-text focus-visible:outline-2">
      <table {...props} className="w-full border-collapse text-left text-sm" />
    </div>
  ),
  th: (props: ComponentProps<"th">) => (
    <th {...props} className="border-b border-border bg-muted px-4 py-2.5 font-semibold" />
  ),
  td: (props: ComponentProps<"td">) => (
    <td {...props} className="border-b border-border px-4 py-3 align-top leading-6 text-foreground-alt [tr:last-child_&]:border-0 [&:first-child_code]:whitespace-nowrap" />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
