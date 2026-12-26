"use client";

import { useSyncExternalStore } from "react";
import { Button } from "@throwbackui/react/button";
import { Tile } from "@throwbackui/react/tile";
import { MoonIcon, SunIcon } from "lucide-react";
import { chooseTheme, isDark, onThemeChange } from "./theme";

function useToggle() {
  const dark = useSyncExternalStore(onThemeChange, isDark, () => false);
  return { "aria-pressed": dark, onClick: () => chooseTheme(dark ? "light" : "dark") };
}

/** CSS picks the icon, so the right one is there before React is. */
const icon = (
  <>
    <MoonIcon className="size-5 dark:hidden" />
    <SunIcon className="size-5 not-dark:hidden" />
  </>
);

export function ThemeToggle({ className }: { className?: string }) {
  return (
    <Button variant="ghost" size="icon" aria-label="Dark mode" className={className} {...useToggle()}>
      {icon}
    </Button>
  );
}

/** The same button for the menu on a phone. It leaves the menu open, to try both. */
export function ThemeTile() {
  return (
    <Tile size="pill" {...useToggle()}>
      {icon}
      Dark mode
    </Tile>
  );
}
