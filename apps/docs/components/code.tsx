import { codeToHtml } from "shiki";
import { CopyButton } from "./copy-button";

export async function Code({ code, lang = "tsx" }: { code: string; lang?: string }) {
  const source = code.trimEnd();
  const html = await codeToHtml(source, {
    lang,
    themes: { light: "github-light-default", dark: "github-dark-default" },
    transformers: [
      {
        pre(node) {
          node.properties["aria-label"] = "Code sample";
          node.properties.role = "group";
        },
      },
    ],
  });
  return (
    <div className="relative">
      <div
        className="[&_pre]:max-h-[32rem] [&_pre]:overflow-auto [&_pre]:p-5 [&_pre]:pr-14 [&_pre]:font-mono [&_pre]:text-[13px] [&_pre]:leading-relaxed [&_pre]:-outline-offset-2 [&_pre]:outline-primary-text"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <CopyButton text={source} />
    </div>
  );
}
