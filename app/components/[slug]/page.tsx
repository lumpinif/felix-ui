import { readFile } from "node:fs/promises";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ArrowLeft, ArrowRight } from "lucide-react";
import { catalog } from "@/lib/catalog";
import { Contents } from "@/components/contents";
import { ApiReference, basicExample } from "@/components/api-reference";
import { Playground } from "@/components/playground";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => catalog.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: catalog.find((x) => x.slug === slug)?.name };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = catalog.find((x) => x.slug === slug);
  if (!item) notFound();
  const source = await readFile(
    process.cwd() + "/examples/" + item.slug + ".tsx",
    "utf8",
  );
  const index = catalog.indexOf(item);
  const prev = catalog[index - 1],
    next = catalog[index + 1];
  return (
    <main className="doc-body">
      <div className="doc-title">
        <div className="crumb">
          <Link href="/components">Components</Link>
          <ChevronRight size={13} />
          {item.group}
        </div>
        <h1>{item.name}</h1>
        <p>{item.description}</p>
      </div>
      <Contents key={slug} />
      <article className="detail">
        <Playground
          basic={basicExample(item)}
          key={slug}
          source={source
            .trimEnd()
            .replaceAll('from "@/components/ui/', 'from "../ui/')}
          item={item}
        />
        <ApiReference item={item} />
        <nav className="pager" aria-label="Adjacent components">
          {prev && (
            <Link href={"/components/" + prev.slug}>
              <ArrowLeft size={15} />
              {prev.name}
            </Link>
          )}
          {next && (
            <Link className="ml-auto" href={"/components/" + next.slug}>
              {next.name}
              <ArrowRight size={15} />
            </Link>
          )}
        </nav>
      </article>
    </main>
  );
}
