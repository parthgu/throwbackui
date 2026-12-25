import { createHighlighter, type ThemeRegistrationRaw } from "shiki";
import { CopyButton } from "./copy-button";

const color = (name: string) => `var(--code-${name})`;

/** Almost no color, like the rest of the site. The values are in globals.css. */
const theme: ThemeRegistrationRaw = {
  name: "throwback",
  type: "light",
  fg: color("text"),
  bg: "transparent",
  settings: [
    { settings: { foreground: color("text"), background: "transparent" } },
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: color("quiet") } },
    { scope: ["string", "string.quoted", "constant.other.symbol"], settings: { foreground: color("string") } },
    { scope: ["keyword", "storage", "constant.language", "constant.numeric", "support.type.property-name.css", "variable.css"], settings: { foreground: color("keyword") } },
    { scope: ["entity.other.attribute-name", "punctuation", "meta.brace"], settings: { foreground: color("quiet") } },
    { scope: ["string.quoted punctuation.definition.string"], settings: { foreground: color("string") } },
  ],
};

const highlighter = createHighlighter({ themes: [theme], langs: ["tsx", "css", "bash", "json"] });

const npm = "@throwbackui/react/";
const shadcn = "@/components/ui/";

export async function highlight(code: string, lang: string) {
  const shiki = await highlighter;
  const html = shiki.codeToHtml(code, {
    theme: "throwback",
    lang: shiki.getLoadedLanguages().includes(lang) ? lang : "text",
  });
  // Both import paths are in the page. The install choice decides which one shows, in globals.css.
  return html.replaceAll(
    npm,
    `<span data-install-only="npm">${npm}</span><span data-install-only="shadcn">${shadcn}</span>`,
  );
}

export async function Code({ code, lang = "tsx", bare = false }: { code: string; lang?: string; bare?: boolean }) {
  return (
    <div className={bare ? "relative" : "relative rounded-2xl border border-tb-line bg-tb-surface"}>
      <div
        className="[&_pre]:overflow-x-auto [&_pre]:p-4 [&_pre]:pr-14 [&_pre]:font-mono [&_pre]:text-[0.8125rem] [&_pre]:leading-6 [&_pre]:tracking-normal [&_pre]:outline-offset-[-3px] [&_pre]:outline-tb-ring [&_pre:focus-visible]:outline-2"
        dangerouslySetInnerHTML={{ __html: await highlight(code, lang) }}
      />
      <CopyButton text={code} className="absolute top-2 right-2 bg-tb-surface" />
    </div>
  );
}
