import Link from "next/link";
import release from "@/generated/release.json";
import { sidebar } from "@/lib/components";
import { Logo } from "./logo";
import { REPO } from "./site";

const link =
  "rounded-sm text-tb-ink-muted underline-offset-4 outline-tb-ring hover:text-tb-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-28 max-w-[78.5rem] px-5 text-[0.9375rem] md:mt-40">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-tb-line pt-12 pb-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="max-md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs leading-relaxed text-tb-ink-muted">
            Open source React components, under the MIT license.
            {release.unreleased ? " It is an early preview, so things can still change." : ""}
          </p>
        </div>
        {sidebar
          .filter(({ component }) => !component)
          .map(({ title, items }) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-3 font-medium">{title}</h2>
              <ul className="flex flex-col gap-2">
                {items.map((item) => (
                  <li key={item.url}>
                    <Link href={item.url} className={link}>
                      {item.title}
                    </Link>
                  </li>
                ))}
                {title === "For Agents" ? (
                  <li>
                    <a href={REPO} className={link}>
                      GitHub
                    </a>
                  </li>
                ) : null}
              </ul>
            </nav>
          ))}
      </div>
    </footer>
  );
}
