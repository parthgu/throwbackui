import { getComponent } from "@/lib/components";

/** Rows on a wide screen, stacked on a phone, so nothing scrolls sideways. */
export function PropsTable({ component, part }: { component: string; part: string }) {
  const props = getComponent(component)?.parts.find(({ name }) => name === part)?.props ?? [];

  return (
    <dl className="overflow-hidden rounded-2xl border border-tb-line bg-tb-surface text-sm">
      {props.map((prop) => (
        <div
          key={prop.name}
          className="grid gap-x-6 gap-y-1.5 border-t border-tb-line px-4 py-3 first:border-t-0 sm:grid-cols-[minmax(8rem,11rem)_1fr]"
        >
          <dt className="font-mono text-[0.8125rem] font-medium tracking-normal wrap-anywhere">
            {prop.name}
            {prop.required ? <span className="font-sans font-normal text-tb-ink-muted"> required</span> : null}
          </dt>
          <dd className="flex min-w-0 flex-col gap-1.5">
            {prop.description ? <Inline text={prop.description} /> : null}
            <span className="font-mono text-xs leading-5 tracking-normal wrap-anywhere text-tb-ink-muted">
              {prop.type}
              {"default" in prop && prop.default ? (
                <span className="font-sans tracking-(--tb-tracking)">
                  , <span className="sr-only">by default </span>
                  <span aria-hidden="true">default </span>
                  <code className="font-mono tracking-normal text-tb-ink">{prop.default}</code>
                </span>
              ) : null}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Descriptions come from comments in the source, where code is in backticks. */
function Inline({ text }: { text: string }) {
  return (
    <span className="leading-relaxed">
      {text.split(/`([^`]*)`/).map((part, index) =>
        index % 2 ? (
          <code key={index} className="font-mono text-[0.8125rem] tracking-normal">
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </span>
  );
}
