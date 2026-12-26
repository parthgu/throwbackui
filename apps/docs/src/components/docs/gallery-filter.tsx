"use client";

import { useState, type ReactNode } from "react";
import { Input } from "@throwbackui/react/input";
import Link from "next/link";

type Item = { name: string; title: string; group: string; description: string; preview: ReactNode };

export function GalleryFilter({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = items.filter(({ title, group, description }) =>
    words.every((word) => `${title} ${group} ${description}`.toLowerCase().includes(word)),
  );

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <Input
          type="search"
          aria-label="Filter components"
          placeholder="Filter components"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="max-w-xs [&::-webkit-search-cancel-button]:hidden"
        />
        <p role="status" className="text-sm text-tb-ink-muted">
          {found.length ? `${found.length} component${found.length === 1 ? "" : "s"}` : "Nothing found. Try another word."}
        </p>
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {found.map(({ name, title, description, preview }) => (
          <li key={name} className="relative flex flex-col overflow-hidden rounded-3xl border border-tb-line bg-tb-surface">
            <div
              inert
              aria-hidden="true"
              // Something too tall, like a calendar, starts at the top and runs off the bottom.
              className="flex h-60 items-center-safe justify-center overflow-hidden border-b border-tb-line bg-tb-canvas p-6"
            >
              <div className="flex w-full items-center [zoom:0.8] justify-center">{preview}</div>
            </div>
            <div className="p-5">
              <h2 className="font-medium text-tb-ink">
                <Link
                  href={`/docs/components/${name}`}
                  className="outline-none after:absolute after:inset-0 after:rounded-3xl after:outline-offset-[-3px] after:outline-tb-ring focus-visible:after:outline-2"
                >
                  {title}
                </Link>
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-tb-ink-muted">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
