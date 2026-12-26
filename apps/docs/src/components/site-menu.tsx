"use client";

import type { ReactElement } from "react";
import { Button } from "@throwbackui/react/button";
import {
  MobileMenu,
  MobileMenuClose,
  MobileMenuContent,
  MobileMenuHeader,
  MobileMenuRow,
  MobileMenuTile,
  MobileMenuTitle,
  MobileMenuTrigger,
} from "@throwbackui/react/mobile-menu";
import { TileDescription, TileMedia, TileTitle } from "@throwbackui/react/tile";
import { BotIcon, DownloadIcon, LayoutGridIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { MonthArt } from "./art";
import { GitHubIcon } from "./github-icon";
import { Logo } from "./logo";
import { REPO } from "./site";
import { ThemeTile } from "./theme-toggle";

const page = (name: string) => <Link href={`/docs/${name}`} />;

/** The menu on a phone. A wide screen has the one in site-nav.tsx. */
export function SiteMenu({ trigger }: { trigger: ReactElement }) {
  return (
    <MobileMenu>
      <MobileMenuTrigger render={trigger} />
      <MobileMenuContent>
        {/* As tall as the bar with the space above it, so the close button is where the menu button was. */}
        <MobileMenuHeader className="mb-0 h-21 pr-0.75 pl-2.25">
          <MobileMenuTitle>
            <Logo />
          </MobileMenuTitle>
          <MobileMenuClose render={<Button variant="secondary" size="icon" aria-label="Close menu" />}>
            <XIcon />
          </MobileMenuClose>
        </MobileMenuHeader>
        <MobileMenuRow>
          <MobileMenuTile size="tall" render={page("components/calendar")}>
            <TileMedia className="bg-tb-soft">
              <MonthArt />
            </TileMedia>
            <span>
              <TileTitle>Calendar</TileTitle>
              <TileDescription>And Date Picker</TileDescription>
            </span>
          </MobileMenuTile>
          <div className="grid gap-1.5">
            <MobileMenuTile size="pill" render={page("quick-start")}>
              <DownloadIcon />
              Get started
            </MobileMenuTile>
            <MobileMenuTile size="pill" render={page("components")}>
              <LayoutGridIcon />
              Components
            </MobileMenuTile>
            <MobileMenuTile size="pill" render={page("agents/skill")}>
              <BotIcon />
              For agents
            </MobileMenuTile>
          </div>
        </MobileMenuRow>
        <MobileMenuRow>
          <MobileMenuTile render={page("components/button")}>Button</MobileMenuTile>
          <MobileMenuTile render={page("components/dialog")}>Dialog</MobileMenuTile>
        </MobileMenuRow>
        <MobileMenuRow>
          <MobileMenuTile render={page("components/input")}>Input</MobileMenuTile>
          <MobileMenuTile render={page("components/bubble")}>Bubble</MobileMenuTile>
          <MobileMenuTile render={page("components/tile")}>Tile</MobileMenuTile>
        </MobileMenuRow>
        <MobileMenuRow>
          <MobileMenuTile size="pill" render={<a href={REPO} />}>
            <GitHubIcon />
            GitHub
          </MobileMenuTile>
          <ThemeTile />
        </MobileMenuRow>
      </MobileMenuContent>
    </MobileMenu>
  );
}
