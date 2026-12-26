// DESIGN.md: the look as tokens and rules, in Google's format (https://github.com/google-labs-code/design.md).
// The text is written by hand in apps/docs/content/design.md. The values come from tokens.css.

/** Colors that fill or outline something. The see-through ones only draw the light and shade of a material. */
const isColor = ({ name, value }) => value.startsWith("#") || name === "--tb-overlay";

/** Fills the {{placeholders}} in the text. */
export function designFile(text, groups) {
  const tokens = groups.flatMap(({ tokens }) => tokens);
  const lines = (list, prefix, value) =>
    list.map((token) => `    ${token.name.replace(prefix, "")}: "${value(token)}"`).join("\n");
  const colors = tokens.filter(isColor);
  const light = ({ value }) => value;
  const dark = ({ value, dark = value }) => dark;

  return text.replace(/\{\{([\w-]+)( dark)?\}\}/g, (_, key, theme) => {
    if (key === "light") return lines(colors, "--tb-", light);
    if (key === "dark") return lines(colors, "--tb-", dark);
    if (key === "rounded") {
      const corners = tokens.filter(({ name }) => name.startsWith("--tb-radius-"));
      return lines(corners, "--tb-radius-", light).replace(/^ {2}/gm, "");
    }
    const token = tokens.find(({ name }) => name === `--tb-${key}`);
    if (!token) throw new Error(`DESIGN.md: there is no token called --tb-${key}.`);
    return (theme ? dark : light)(token);
  });
}
