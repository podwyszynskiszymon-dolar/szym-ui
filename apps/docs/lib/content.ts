import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import GithubSlugger from "github-slugger";

export interface Heading {
  id: string;
  text: string;
  level: number;
}

/** Reads the h2 and h3 headings of an MDX file for the table of contents. */
export async function getHeadings(path: string): Promise<Heading[]> {
  const source = await readFile(join(process.cwd(), "content", `${path}.mdx`), "utf8");
  const slugger = new GithubSlugger();
  return source
    .replace(/^```[\s\S]*?^```/gm, "")
    .split(/\r?\n/)
    .flatMap((line) => {
      const match = /^(#{2,3}) (.+)$/.exec(line);
      if (!match) return [];
      const text = match[2]!.replaceAll("`", "");
      return [{ id: slugger.slug(text), text, level: match[1]!.length }];
    });
}
