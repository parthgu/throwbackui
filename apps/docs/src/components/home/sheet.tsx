import type { ReactNode } from "react";

/** A flat white page in a frame of glass. */
export function Sheet({ title, className = "", children }: { title?: string; className?: string; children: ReactNode }) {
  return (
    <div
      className={`tb-glass relative isolate flex min-w-0 rounded-(--tb-radius-tile-lg) p-2 [--tb-elevation:var(--tb-shadow-high)] ${className}`}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-5 rounded-[calc(var(--tb-radius-tile-lg)-0.5rem)] border border-tb-line bg-tb-surface p-5 md:p-7">
        {title ? <h3 className="text-xl font-medium tracking-[-0.03em]">{title}</h3> : null}
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
