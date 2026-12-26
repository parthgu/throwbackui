import type { ReactNode } from "react";

/** Each material on the shape it is made for. */
export function Materials() {
  return (
    <ul className="tb-dots my-6 grid gap-x-4 gap-y-8 rounded-3xl border border-tb-line p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-3">
      <Item name="tb-gel">
        <span className="tb-gel relative isolate h-12 w-36 rounded-(--tb-radius-control)" />
      </Item>
      <Item name="tb-gel tb-gel-silver">
        <span className="tb-gel tb-gel-silver relative isolate h-12 w-36 rounded-(--tb-radius-control)" />
      </Item>
      <Item name="tb-gel tb-gel-red">
        <span className="tb-gel tb-gel-red relative isolate h-12 w-36 rounded-(--tb-radius-control)" />
      </Item>
      <Item name="tb-glass">
        <span className="tb-glass relative isolate h-24 w-36 rounded-(--tb-radius-tile)" />
      </Item>
      <Item name="tb-satin">
        <span className="tb-satin h-12 w-36 rounded-(--tb-radius-field) border bg-tb-soft text-tb-link" />
      </Item>
      <Item name="tb-track, with tb-raised in it">
        <span className="tb-track flex h-12 w-36 rounded-(--tb-radius-control) p-1">
          <span className="tb-raised w-1/2 rounded-(--tb-radius-control)" />
        </span>
      </Item>
      <Item name="tb-popup">
        <span className="tb-popup h-24 w-36 rounded-(--tb-radius-tile)" />
      </Item>
    </ul>
  );
}

function Item({ name, children }: { name: string; children: ReactNode }) {
  return (
    <li className="flex flex-col items-center gap-3">
      <span aria-hidden="true" className="flex h-24 items-center">
        {children}
      </span>
      <span className="rounded-md bg-tb-canvas px-1.5 text-center font-mono text-xs tracking-normal">{name}</span>
    </li>
  );
}
