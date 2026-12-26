import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@throwbackui/react/button";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="mx-auto max-w-[78.5rem] px-5 py-20 md:py-28">
        <h1 className="font-display text-4xl font-medium tracking-[-0.04em] text-balance md:text-5xl">This page doesn’t exist</h1>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-pretty text-tb-ink-muted">
          The address may have a typo, or the page has moved.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/docs/components" className={buttonVariants()}>
            See all components
          </Link>
          <Link href="/" className={buttonVariants({ variant: "secondary" })}>
            Go to the home page
          </Link>
        </div>
      </main>
    </>
  );
}
