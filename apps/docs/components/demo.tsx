import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ComponentType } from "react";
import { ClientOnly } from "./client-only";
import { Code } from "./code";

/** Runs `demos/<name>.tsx` and shows that same file as the code sample. */
export async function Demo({ name }: { name: string }) {
  const [source, module] = await Promise.all([
    readFile(join(process.cwd(), "demos", `${name}.tsx`), "utf8"),
    import(`@/demos/${name}.tsx`) as Promise<{ default: ComponentType }>,
  ]);
  const Example = module.default;
  // Calendars mark today, which is unknown when the site is built.
  const live = name.includes("calendar");

  return (
    <div className="my-6 overflow-hidden rounded-card border border-border bg-background-alt shadow-card">
      <div className="flex min-h-80 items-center justify-center overflow-x-auto px-4 py-12 sm:px-10">
        {live ? (
          <ClientOnly>
            <Example />
          </ClientOnly>
        ) : (
          <Example />
        )}
      </div>
      <div className="border-t border-border">
        <Code code={source} />
      </div>
    </div>
  );
}
