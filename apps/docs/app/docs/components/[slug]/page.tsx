import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocPage } from "@/components/doc-page";
import { components } from "@/lib/nav";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return components.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = components.find((entry) => entry.slug === slug);
  return { title: page?.title, description: page?.description };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = components.find((entry) => entry.slug === slug);
  if (!page) notFound();

  const { default: Content } = await import(`@/content/components/${slug}.mdx`);
  return (
    <DocPage page={page} path={`components/${slug}`}>
      <Content />
    </DocPage>
  );
}
