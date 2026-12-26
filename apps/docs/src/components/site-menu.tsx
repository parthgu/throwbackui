"use client";

import type { ComponentProps, ComponentType, ReactElement } from "react";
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
import { Tile, TileDescription, TileMedia, TileTitle, type TileProps } from "@throwbackui/react/tile";
import { BotIcon, DownloadIcon, LayoutGridIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { REPO } from "./site";

type RowComponent = ComponentType<ComponentProps<"div">>;

/** The rows are shared by the real menu and the picture of it on wide screens. */
function MenuRows({ Row, Item }: { Row: RowComponent; Item: ComponentType<TileProps> }) {
  const page = (name: string) => <Link href={`/docs/${name}`} />;

  return (
    <>
      <Row>
        <Item size="tall" render={page("components/calendar")}>
          <TileMedia className="bg-tb-soft">
            <MonthArt />
          </TileMedia>
          <span>
            <TileTitle>Calendar</TileTitle>
            <TileDescription>And Date Picker</TileDescription>
          </span>
        </Item>
        <div className="grid gap-1.5">
          <Item size="pill" render={page("quick-start")}>
            <DownloadIcon />
            Get started
          </Item>
          <Item size="pill" render={page("components")}>
            <LayoutGridIcon />
            Browse all
          </Item>
          <Item size="pill" render={page("agents/skill")}>
            <BotIcon />
            For agents
          </Item>
        </div>
      </Row>
      <Row>
        <Item render={page("components/button")}>Button</Item>
        <Item render={page("components/dialog")}>Dialog</Item>
      </Row>
      <Row>
        <Item render={page("components/input")}>Input</Item>
        <Item render={page("components/bubble")}>Bubble</Item>
        <Item render={page("components/tile")}>Tile</Item>
      </Row>
      <Row>
        <Item size="pill" className="justify-center" render={<a href={REPO} />}>
          View on GitHub
        </Item>
      </Row>
    </>
  );
}

/** Three weeks with one day picked. */
function MonthArt() {
  return (
    <span aria-hidden="true" className="grid grid-cols-6 gap-1.5 py-3">
      {Array.from({ length: 18 }, (_, day) =>
        day === 9 ? (
          <span key={day} className="tb-gel relative isolate -m-[3px] size-4.5 text-[0.4rem] rounded-full" />
        ) : (
          <span key={day} className="size-3 rounded-full bg-tb-surface" />
        ),
      )}
    </span>
  );
}

export function SiteMenu({ trigger }: { trigger: ReactElement }) {
  return (
    <MobileMenu>
      <MobileMenuTrigger render={trigger} />
      <MobileMenuContent>
        <MobileMenuHeader>
          <MobileMenuTitle>Throwback UI</MobileMenuTitle>
          <MobileMenuClose render={<Button variant="secondary" size="icon" aria-label="Close menu" />}>
            <XIcon />
          </MobileMenuClose>
        </MobileMenuHeader>
        <MenuRows Row={MobileMenuRow} Item={MobileMenuTile} />
      </MobileMenuContent>
    </MobileMenu>
  );
}

const StillRow: RowComponent = (props) => (
  <div className="grid auto-cols-fr grid-flow-col gap-1.5" {...props} />
);

/** The same menu, drawn in place so it can be seen without a phone. */
export function MenuPicture() {
  return (
    <div
      inert
      aria-hidden="true"
      className="tb-dots flex w-full max-w-90 flex-col gap-1.5 rounded-[40px] border border-tb-line bg-tb-canvas p-5"
    >
      <div className="mb-1.5 flex items-center justify-between pl-1">
        <span className="text-lg font-medium">Throwback UI</span>
        <Button variant="secondary" size="icon" tabIndex={-1}>
          <XIcon />
        </Button>
      </div>
      <MenuRows Row={StillRow} Item={Tile} />
    </div>
  );
}
