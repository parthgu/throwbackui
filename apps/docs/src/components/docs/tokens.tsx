import tokens from "@/generated/tokens.json";

/** One group of tokens.css, with a picture of each value. */
export function Tokens({ group }: { group: string }) {
  const found = tokens.find(({ title }) => title === group);
  if (!found) throw new Error(`There is no group of tokens called ${group}.`);

  return (
    <figure className="my-5">
      <figcaption className="mb-2 text-sm text-tb-ink-muted">{found.title}</figcaption>
      <ul className="overflow-hidden rounded-2xl border border-tb-line bg-tb-surface font-mono text-[0.8125rem] tracking-normal">
        {found.tokens.map(({ name, value }) => (
          <li key={name} className="flex items-center gap-4 border-t border-tb-line px-4 py-2 first:border-t-0">
            <Picture name={name} value={value} />
            <span className="grid min-w-0 flex-1 gap-x-6 sm:grid-cols-2">
              <span className="wrap-anywhere">{name}</span>
              <span className="wrap-anywhere text-tb-ink-muted">{value}</span>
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
