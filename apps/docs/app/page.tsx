import Link from "next/link";
import { buttonVariants } from "szym-ui";
import { Showcase } from "@/components/showcase";

export default function Home() {
  return (
    <main id="content" className="mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 sm:pt-24">
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
        One set of components for every site I build
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-pretty text-foreground-alt">
        43 styled React components with keyboard control, light and dark themes, and design tokens
        you can change per site.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/docs/getting-started" className={buttonVariants()}>
          Get started
        </Link>
        <Link href="/docs/components/accordion" className={buttonVariants({ variant: "outline" })}>
          Browse components
        </Link>
      </div>
      <section aria-label="Component examples" className="mt-16">
        <Showcase />
      </section>
    </main>
  );
}
