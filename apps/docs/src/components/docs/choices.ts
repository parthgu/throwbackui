/**
 * A choice that the whole site follows. It lives on <html>, so CSS can show the right samples
 * without a flash. The first option is the default.
 */
function siteChoice<const Options extends readonly [string, ...string[]]>(name: string, options: Options) {
  type Option = Options[number];
  const key = `throwbackui-${name}`;

  return {
    options,
    /** Runs before the page is drawn. */
    script: `try{const choice=localStorage.getItem("${key}");if(${JSON.stringify(options)}.includes(choice))document.documentElement.dataset.${name}=choice}catch{}`,
    current: () => document.documentElement.dataset[name] as Option,
    initial: () => options[0] as Option,
    choose(option: Option) {
      document.documentElement.dataset[name] = option;
      try {
        localStorage.setItem(key, option);
      } catch {
        // Private windows can refuse. The choice still holds for this page.
      }
      window.dispatchEvent(new Event(key));
    },
    subscribe(listener: () => void) {
      window.addEventListener(key, listener);
      return () => window.removeEventListener(key, listener);
    },
  };
}

export const install = siteChoice("install", ["shadcn", "npm"]);
export const manager = siteChoice("manager", ["npm", "pnpm", "yarn", "bun"]);
export type Manager = (typeof manager.options)[number];
