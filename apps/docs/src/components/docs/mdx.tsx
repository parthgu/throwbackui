import type { ComponentProps, ReactElement } from "react";
import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Code } from "./code";
import { Commands } from "./commands";
import { Example } from "./example";
import { Gallery } from "./gallery";
import { Install, Unreleased } from "./install";
import { InstallSwitch } from "./install-switch";
import { Materials } from "./materials";
import { hasCommands } from "./package-manager";
import { PropsTable } from "./props-table";
import { Tokens } from "./tokens";

function Heading({ as: Tag, id, children, ...props }: ComponentProps<"h2"> & { as: "h2" | "h3" }) {
  return (
    <Tag id={id} {...props}>
      <a href={`#${id}`} className="group/anchor rounded-md outline-offset-4 outline-tb-ring focus-visible:outline-2">
        {children}
        <span aria-hidden="true" className="ml-2 text-tb-ink-muted opacity-0 group-hover/anchor:opacity-100">
          #
        </span>
      </a>
    </Tag>
  );
}

export const mdxComponents: MDXComponents = {
  h2: (props) => <Heading as="h2" className="mt-14 mb-4 text-2xl font-medium text-tb-ink" {...props} />,
  h3: (props) => <Heading as="h3" className="mt-10 mb-3 text-lg font-medium text-tb-ink" {...props} />,
  p: (props) => <p className="my-4 leading-7 text-pretty" {...props} />,
  ul: (props) => <ul className="my-4 list-disc space-y-2 pl-5 leading-7 marker:text-tb-edge-strong" {...props} />,
  ol: (props) => <ol className="my-4 list-decimal space-y-2 pl-5 leading-7 marker:text-tb-ink-muted" {...props} />,
  a: ({ href = "", ...props }) => {
    // Pages are linked by path. A full address can be a file on this site, which Link would try to load as a page.
    const Tag = href.startsWith("http") ? "a" : Link;
    return (
      <Tag
        href={href}
        className="rounded-sm text-tb-link underline decoration-tb-link/30 underline-offset-4 outline-offset-2 outline-tb-ring hover:decoration-current focus-visible:outline-2"
        {...props}
      />
    );
  },
  code: (props) => (
    <code
      // In one piece, because names are there to be copied. Only one that is wider than the page breaks.
      className="inline-block max-w-full rounded-md border border-tb-line bg-tb-surface px-1.5 py-0.5 font-mono text-[0.8125em] leading-[1.4] tracking-normal wrap-break-word"
      {...props}
    />
  ),
  pre: ({ children }) => {
    const { className = "", children: text } = (children as ReactElement<ComponentProps<"code">>).props;
    const code = String(text).trim();
    const lang = className.replace("language-", "");
    return (
      <div className="my-5">
        {lang === "bash" && hasCommands(code) ? <Commands code={code} /> : <Code code={code} lang={lang} />}
      </div>
    );
  },
  table: (props) => (
    <div className="my-5 overflow-x-auto rounded-2xl border border-tb-line bg-tb-surface">
      <table className="w-full text-left text-sm [&_code]:whitespace-nowrap" {...props} />
    </div>
  ),
  // The corner above the row names is empty, and an empty header is read out as one.
  th: (props) =>
    props.children ? <th className="px-4 py-2.5 font-medium text-tb-ink" {...props} /> : <td />,
  td: (props) => <td className="border-t border-tb-line px-4 py-2.5 align-top leading-6" {...props} />,
  Example: (props) => (
    <div className="my-5">
      <Example {...props} />
    </div>
  ),
  Install,
  InstallSwitch,
  Unreleased,
  Tokens,
  Materials,
  Props: PropsTable,
  Gallery,
};
