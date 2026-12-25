import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { examples } from "@/generated/examples";

type Props = { params: Promise<{ component: string; example: string }> };

export const metadata: Metadata = { title: "Preview", robots: { index: false } };
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(examples).map((key) => {
    const [component, example] = key.split("/") as [string, string];
    return { component, example };
  });

/** One example with nothing around it, for tests and screenshots. */
export default async function PreviewPage({ params }: Props) {
  const { component, example } = await params;
  const found = examples[`${component}/${example}`];
  if (!found) notFound();
  const { default: Example } = await found.load();

  return (
    <main className="flex min-h-dvh items-center justify-center p-5 sm:p-10">
      <h1 className="sr-only">{`${component}, ${found.title}`}</h1>
      <Example />
    </main>
  );
}
