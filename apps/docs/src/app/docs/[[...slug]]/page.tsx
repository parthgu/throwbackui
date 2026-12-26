import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@throwbackui/react/button";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { CopyButton } from "@/components/docs/copy-button";
import { mdxComponents } from "@/components/docs/mdx";
import { PagesMenu } from "@/components/docs/pages-menu";
import { Toc } from "@/components/docs/toc";
import { getComponent, pagesInOrder } from "@/lib/components";
import { source } from "@/lib/source";

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => source.generateParams();

async function getPage({ params }: Props) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();
  return page;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { data, url } = await getPage(props);
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: url, types: { "text/markdown": `${url}.md` } },
    openGraph: { title: data.title, description: data.description, url },
  };
}

export default async function DocsPage(props: Props) {
  const { data, url } = await getPage(props);
  const { body: Body, toc } = await data.load();
  const component = data.component ? getComponent(data.component) : undefined;
  const at = pagesInOrder.findIndex((page) => page.url === url);
  const [previous, next] = [pagesInOrder[at - 1], pagesInOrder[at + 1]];

  return (
    <main id="content" className={data.wide ? "min-w-0" : "min-w-0 xl:grid xl:grid-cols-[minmax(0,1fr)_13rem] xl:gap-12"}>
      <article className={`min-w-0 pt-5 pb-20 md:pt-10 ${data.wide ? "" : "max-w-3xl"}`}>
        <div className="mb-7 md:hidden">
          <PagesMenu title={data.title} />
        </div>
        <h1 className="font-display text-4xl font-medium tracking-[-0.04em] text-balance md:text-5xl">{data.title}</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-tb-ink-muted">{data.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {component ? <CopyButton text={component.prompt} label="Copy prompt" /> : null}
          <a href={`${url}.md`} className={buttonVariants({ variant: "outline", size: "sm" })}>
            View as Markdown
          </a>
        </div>
        <div className="mt-8">
          <Body components={mdxComponents} />
        </div>
        <nav aria-label="Previous and next" className="mt-16 flex justify-between gap-3 border-t border-tb-line pt-6 max-sm:flex-col">
          {previous ? (
            <Link href={previous.url} className={buttonVariants({ variant: "secondary" })}>
              <ArrowLeftIcon />
              {previous.title}
            </Link>
          ) : null}
          {next ? (
            <Link href={next.url} className={buttonVariants({ variant: "secondary", className: "sm:ml-auto" })}>
              {next.title}
              <ArrowRightIcon />
            </Link>
          ) : null}
        </nav>
      </article>
      {data.wide || !toc.length ? null : (
        <div className="sticky top-19 hidden max-h-[calc(100dvh-4.75rem)] self-start overflow-y-auto py-10 xl:block">
          <Toc items={toc} />
        </div>
      )}
    </main>
  );
}
