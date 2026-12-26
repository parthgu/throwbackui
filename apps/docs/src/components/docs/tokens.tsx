import tokens from "@/generated/tokens.json";

/** One group of tokens.css, with a picture of each value in the theme the page is in. */
export function Tokens({ group }: { group: string }) {
  const groups: { title: string; tokens: { name: string; value: string; dark?: string }[] }[] = tokens;
  const found = groups.find(({ title }) => title === group);
  if (!found) throw new Error(`There is no group of tokens called ${group}.`);

  return (
    <figure className="my-5">
      <figcaption className="mb-2 flex justify-between gap-4 text-sm text-tb-ink-muted">
        {found.title}
        {found.tokens.some(({ dark }) => dark) && (
          <span>
            <span className="dark:hidden">Light theme</span>
            <span className="not-dark:hidden">Dark theme</span>
          </span>
        )}
      </figcaption>
      <ul className="overflow-hidden rounded-2xl border border-tb-line bg-tb-surface font-mono text-[0.8125rem] tracking-normal">
        {found.tokens.map(({ name, value, dark }) => (
          <li key={name} className="flex items-center gap-4 border-t border-tb-line px-4 py-2 first:border-t-0">
            <Picture name={name} value={value} />
            <span className="grid min-w-0 flex-1 gap-x-6 sm:grid-cols-2">
              <span className="wrap-anywhere">{name}</span>
              <span className={`wrap-anywhere text-tb-ink-muted ${dark ? "dark:hidden" : ""}`}>{value}</span>
              {dark && <span className="wrap-anywhere text-tb-ink-muted not-dark:hidden">{dark}</span>}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

function Picture({ name, value }: { name: string; value: string }) {
  if (name.includes("radius")) {
    return (
      <span
        aria-hidden="true"
        className="size-9 shrink-0 border-t border-l border-tb-edge-strong"
        style={{ borderTopLeftRadius: `min(${value}, 36px)` }}
      />
    );
  }
  if (name.includes("shadow")) {
    return (
      <span
        aria-hidden="true"
        className="m-3 size-9 shrink-0 rounded-xl bg-tb-surface"
        style={{ boxShadow: `var(${name})` }}
      />
    );
  }
  if (name.includes("tracking")) {
    return (
      <span aria-hidden="true" className="w-9 shrink-0 text-center font-sans text-lg" style={{ letterSpacing: `var(${name})` }}>
        Aa
      </span>
    );
  }
  // Some colors are see-through, so half of each sits on a darker background.
  return (
    <span aria-hidden="true" className="relative size-9 shrink-0 overflow-hidden rounded-xl border border-tb-edge">
      <span className="absolute inset-y-0 right-0 w-1/2 bg-tb-edge-strong" />
      <span className="absolute inset-0" style={{ background: `var(${name})` }} />
    </span>
  );
}
