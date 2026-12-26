/* Small drawings of components, for tiles. They are made from the same materials. */

/** Three weeks with one day picked. */
export function MonthArt() {
  return (
    <span aria-hidden="true" className="grid grid-cols-6 gap-1.5 py-3">
      {Array.from({ length: 18 }, (_, day) =>
        day === 9 ? (
          <span key={day} className="tb-gel relative isolate -m-[3px] size-4.5 rounded-full text-[0.4rem]" />
        ) : (
          <span key={day} className="size-3 rounded-full bg-tb-surface dark:bg-tb-link/30" />
        ),
      )}
    </span>
  );
}

/** Tiles of mixed sizes. */
export function MenuArt() {
  const tile = "tb-glass relative isolate rounded-lg [--tb-elevation:0_1px_2px_var(--tb-shade)]";
  return (
    <span aria-hidden="true" className="grid w-24 grid-cols-6 gap-0.75 py-3">
      <span className={`${tile} col-span-3 row-span-2`} />
      <span className={`${tile} col-span-3 h-4`} />
      <span className={`${tile} col-span-3 h-4`} />
      <span className={`${tile} col-span-2 h-4`} />
      <span className={`${tile} col-span-2 h-4`} />
      <span className={`${tile} col-span-2 h-4`} />
    </span>
  );
}
