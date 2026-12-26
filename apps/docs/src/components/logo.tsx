/** A small piece of the blue material. The same drawing is the site icon. */
export function LogoMark({ className = "size-6.5" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`tb-gel relative isolate shrink-0 rounded-[32%] [--tb-elevation:0_1px_2px_var(--tb-shade)] before:inset-x-[14%] before:top-[7%] before:h-[34%] ${className}`}
    />
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-xl font-semibold tracking-[-0.035em]">Throwback UI</span>
    </span>
  );
}
