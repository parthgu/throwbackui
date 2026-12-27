"use client";

import type { ReactNode } from "react";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { Tile, TileDescription, TileMedia, TileTitle } from "@throwbackui/react/tile";
import { ArrowRightIcon, ChevronDownIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebar } from "@/lib/components";
import { MenuArt, MonthArt } from "./art";

const places = {
  Docs: /^\/docs(?!\/(components|agents))/,
  Components: /^\/docs\/components/,
  "For agents": /^\/docs\/agents/,
};

/** The main menu on a wide screen. A phone gets the one in site-menu.tsx. */
export function SiteNav() {
  const pathname = usePathname();

  return (
    <NavigationMenu.Root aria-label="Main">
      <NavigationMenu.List className="tb-track flex rounded-full p-[3px]">
        <Item name="Docs" here={places.Docs.test(pathname)}>
          <div className="grid w-124 grid-cols-2 gap-1 p-2">
            <Entry href="/docs/quick-start" title="Quick start" text="Install and add a component" />
            <Entry href="/docs/design-principles" title="Design principles" text="How to use color and gloss" />
            <Entry href="/docs/handbook/theming" title="Theming" text="Change colors and corners" />
            <Entry href="/docs/handbook/materials" title="Materials" text="The glass and gloss classes" />
            <Entry href="/docs/frameworks" title="Frameworks" text="Setup for Next.js, Vite and others" />
            <Entry href="/docs/releases" title="Releases" text="What changed in each version" />
          </div>
        </Item>
        <Item name="Components" here={places.Components.test(pathname)}>
          <div className="flex w-3xl gap-2 p-2">
            <div className="site-light grid w-52 shrink-0 gap-1.5 rounded-[20px] p-2.5">
              <Picture href="/docs/components/calendar" title="Calendar" text="And Date Picker" art={<MonthArt />} />
              <Picture href="/docs/components/mobile-menu" title="Mobile Menu" text="Full screen, for phones" art={<MenuArt />} />
            </div>
            <div className="min-w-0 flex-1 py-2">
              <div className="columns-4 gap-0">
                {sidebar
                  .filter(({ component }) => component)
                  .map(({ title, items }) => (
                    <div key={title} className="mb-2.5 break-inside-avoid">
                      <h3 className="px-2.5 pb-0.5 text-xs text-tb-ink-muted">{title}</h3>
                      <ul>
                        {items.map((item) => (
                          <li key={item.url}>
                            <NavigationMenu.Link
                              closeOnClick
                              render={<Link href={item.url} />}
                              className="block rounded-full px-2.5 py-0.75 text-sm font-medium whitespace-nowrap outline-tb-ring hover:bg-tb-track focus-visible:outline-2 focus-visible:-outline-offset-2"
                            >
                              {item.title}
                            </NavigationMenu.Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
              <NavigationMenu.Link
                closeOnClick
                render={<Link href="/docs/components" />}
                className="mx-2.5 inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-tb-link underline-offset-4 outline-tb-ring hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                View all components
                <ArrowRightIcon aria-hidden="true" className="size-3.5" />
              </NavigationMenu.Link>
            </div>
          </div>
        </Item>
        <Item name="For agents" here={places["For agents"].test(pathname)}>
          <div className="grid w-80 gap-1 p-2">
            <Entry href="/docs/agents/skill" title="Agent skill" text="Setup and usage rules for your agent" />
            <Entry href="/docs/agents/mcp" title="MCP server" text="The docs, source and tokens as tools" />
            <Entry href="/docs/agents/design-md" title="DESIGN.md" text="Colors, type and rules in one file" />
            <Entry href="/docs/agents/llms-txt" title="llms.txt" text="The docs in Markdown" />
          </div>
        </Item>
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          // The header stays where it is while the page scrolls, and so does this.
          positionMethod="fixed"
          sideOffset={22}
          collisionPadding={20}
          className="z-40 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-300 ease-[cubic-bezier(0.2,0.9,0.3,1)] data-instant:transition-none motion-reduce:transition-none before:absolute before:inset-x-0 before:-top-6 before:h-6"
        >
          <NavigationMenu.Popup className="h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-[28px] border border-tb-edge bg-tb-surface tracking-(--tb-tracking) text-tb-ink shadow-(--tb-shadow-high) outline-none transition-[opacity,scale,width,height] duration-300 ease-[cubic-bezier(0.2,0.9,0.3,1)] data-ending-style:scale-98 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-98 data-starting-style:opacity-0 motion-reduce:transition-none">
            <NavigationMenu.Viewport className="relative size-full overflow-hidden rounded-[inherit]" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}

function Item({ name, here, children }: { name: string; here: boolean; children: ReactNode }) {
  return (
    <NavigationMenu.Item value={name}>
      <NavigationMenu.Trigger
        className={`flex h-8 cursor-pointer items-center gap-1 rounded-full border border-transparent px-3.5 text-[0.9375rem] font-medium tracking-(--tb-tracking) whitespace-nowrap outline-tb-ring transition-colors duration-120 select-none focus-visible:outline-2 focus-visible:outline-offset-2 data-popup-open:text-tb-ink motion-reduce:transition-none ${
          here ? "tb-raised text-tb-ink" : "text-tb-ink-muted hover:text-tb-ink"
        }`}
      >
        {name}
        <NavigationMenu.Icon className="-mr-0.5 transition-transform duration-200 data-popup-open:rotate-180 motion-reduce:transition-none">
          <ChevronDownIcon aria-hidden="true" className="size-3.5" />
        </NavigationMenu.Icon>
      </NavigationMenu.Trigger>
      <NavigationMenu.Content className="h-full w-max transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none">
        {children}
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  );
}

function Entry({ href, title, text }: { href: string; title: string; text: string }) {
  return (
    <NavigationMenu.Link
      closeOnClick
      render={<Link href={href} />}
      className="block rounded-[20px] px-3.5 py-2.5 outline-tb-ring hover:bg-tb-track focus-visible:outline-2 focus-visible:-outline-offset-2"
    >
      <span className="block text-[0.9375rem] font-medium">{title}</span>
      <span className="block text-sm text-tb-ink-muted">{text}</span>
    </NavigationMenu.Link>
  );
}

function Picture({ href, title, text, art }: { href: string; title: string; text: string; art: ReactNode }) {
  return (
    <Tile size="tall" render={<NavigationMenu.Link closeOnClick render={<Link href={href} />} />}>
      <TileMedia className="bg-tb-soft">{art}</TileMedia>
      <span>
        <TileTitle>{title}</TileTitle>
        <TileDescription>{text}</TileDescription>
      </span>
    </Tile>
  );
}
