"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebar } from "@/lib/components";

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Docs" className="flex flex-col gap-7">
      {sidebar.map((section) => (
        <div key={section.title}>
          <h2 className="mb-1.5 px-3 text-sm text-tb-ink-muted">{section.title}</h2>
          <ul>
            {section.items.map(({ title, url }) => {
              const current = pathname === url;
              return (
                <li key={url}>
                  <Link
                    href={url}
                    aria-current={current ? "page" : undefined}
                    onClick={onNavigate}
                    className="block rounded-full border border-transparent px-3 py-1.5 text-[0.9375rem] font-medium outline-tb-ring hover:bg-tb-track focus-visible:outline-2 aria-[current=page]:border-tb-edge aria-[current=page]:bg-tb-surface forced-colors:border-[Canvas] forced-colors:aria-[current=page]:border-[Highlight] max-md:py-2.5 max-md:text-base"
                  >
                    {title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
