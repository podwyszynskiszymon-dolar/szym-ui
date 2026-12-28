import Link from "next/link";
import { buttonVariants } from "szym-ui";

export default function NotFound() {
  return (
    <main id="content" className="flex flex-col items-center gap-4 px-4 py-32 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-foreground-alt">This address doesn&apos;t match any page in the docs.</p>
      <Link href="/docs/introduction" className={buttonVariants({ size: "sm" })}>
        Go to the docs
      </Link>
    </main>
  );
}
