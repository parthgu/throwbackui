"use client";

import { AnchorProvider, TOCItem, type TableOfContents } from "fumadocs-core/toc";

export function Toc({ items }: { items: TableOfContents }) {
  return (
    <AnchorProvider toc={items} single>
      <nav aria-label="On this page">
        <h2 className="mb-2 text-sm text-tb-ink-muted">On this page</h2>
        <ul className="border-l border-tb-line text-sm">
          {items.map((item) => (
            <li key={item.url}>
              <TOCItem
                href={item.url}
                className={`-ml-px block border-l border-transparent py-1 leading-5 text-tb-ink-muted outline-tb-ring hover:text-tb-ink focus-visible:outline-2 data-[active=true]:border-tb-ink data-[active=true]:text-tb-ink ${item.depth > 2 ? "pl-7" : "pl-4"}`}
              >
                {item.title}
              </TOCItem>
            </li>
          ))}
        </ul>
      </nav>
    </AnchorProvider>
  );
}
