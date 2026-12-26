import { createHighlighter, type ThemeRegistrationRaw } from "shiki";
import { CodeFold } from "./code-fold";
import { CopyButton } from "./copy-button";

const color = (name: string) => `var(--code-${name})`;

/** Ink, gray and one blue, like the rest of the site. The values are in globals.css. */
const theme: ThemeRegistrationRaw = {
  name: "throwback",
  type: "light",
  fg: color("text"),
  bg: "transparent",
  settings: [
    { settings: { foreground: color("text"), background: "transparent" } },
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: color("quiet") } },
    { scope: ["string", "string.quoted", "constant.other.symbol"], settings: { foreground: color("string") } },
    { scope: ["keyword", "storage", "entity.other.attribute-name", "punctuation", "meta.brace"], settings: { foreground: color("quiet") } },
    { scope: ["string.quoted punctuation.definition.string"], settings: { foreground: color("string") } },
  ],
};

const highlighter = createHighlighter({ themes: [theme], langs: ["tsx", "css", "bash", "json", "html"] });

const npm = "@throwbackui/react/";
const shadcn = "@/components/ui/";

export async function highlight(code: string, lang: string) {
  const shiki = await highlighter;
  const html = shiki.codeToHtml(code, {
    theme: "throwback",
    lang: shiki.getLoadedLanguages().includes(lang) ? lang : "text",
  });
  // Both import paths are in the page. The install choice decides which one shows, in globals.css.
  return html.replace(
    /@throwbackui\/react\/(?!styles)/g,
    `<span data-install-only="npm">${npm}</span><span data-install-only="shadcn">${shadcn}</span>`,
  );
}

export async function Code({
  code,
  lang = "tsx",
  bare = false,
  fold = false,
}: {
  code: string;
  lang?: string;
  /** Without a frame, for a sample inside something that has one. */
  bare?: boolean;
  /** Shows the first lines, with a button for the rest. */
  fold?: boolean;
}) {
  const sample = (
    <div
      className="[&_pre]:overflow-x-auto [&_pre]:p-4 [&_pre]:pr-14 [&_pre]:font-mono [&_pre]:text-[0.8125rem] [&_pre]:leading-6 [&_pre]:tracking-normal [&_pre]:outline-offset-[-3px] [&_pre]:outline-tb-ring [&_pre:focus-visible]:outline-2"
      dangerouslySetInnerHTML={{ __html: await highlight(code, lang) }}
    />
  );

  return (
    <div className={`relative overflow-hidden ${bare ? "" : "rounded-2xl border border-tb-line bg-tb-surface"}`}>
      {fold ? <CodeFold>{sample}</CodeFold> : sample}
      {/* Long lines fade out before they reach the button. One pixel over the edge, so none of them shows there. */}
      <div className="pointer-events-none absolute top-0 -right-px bg-linear-to-l from-tb-surface from-70% to-transparent pt-3 pr-[9px] pl-6 *:pointer-events-auto">
        <CopyButton text={code} />
      </div>
    </div>
  );
}
