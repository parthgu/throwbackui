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
import { ClockIcon, GiftIcon, MapPinIcon, MenuIcon, XIcon } from "lucide-react";

export default function MobileMenuBasic() {
  return (
    <header className="flex h-16 w-full max-w-sm items-center justify-between rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface ps-5 pe-3">
      <span className="text-lg font-medium">Juniper Bakery</span>
      <MobileMenu>
        <MobileMenuTrigger render={<Button variant="secondary" size="icon" aria-label="Open menu" />}>
          <MenuIcon />
        </MobileMenuTrigger>
        <MobileMenuContent>
          <MobileMenuHeader>
            <MobileMenuTitle>Juniper Bakery</MobileMenuTitle>
            <MobileMenuClose render={<Button variant="secondary" size="icon" aria-label="Close menu" />}>
              <XIcon />
            </MobileMenuClose>
          </MobileMenuHeader>
          <MobileMenuRow>
            <MobileMenuTile size="tall" render={<a href="#bread" />}>
              <TileMedia aria-hidden="true" className="bg-tb-soft">
                <BreadArt />
              </TileMedia>
              <span>
                <TileTitle>Bread</TileTitle>
                <TileDescription>Baked at six</TileDescription>
              </span>
            </MobileMenuTile>
            <div className="grid gap-1.5">
              <MobileMenuTile size="pill" render={<a href="#hours" />}>
                <ClockIcon />
                Hours
              </MobileMenuTile>
              <MobileMenuTile size="pill" render={<a href="#visit" />}>
                <MapPinIcon />
                Visit us
              </MobileMenuTile>
              <MobileMenuTile size="pill" render={<a href="#gifts" />}>
                <GiftIcon />
                Gift cards
              </MobileMenuTile>
            </div>
          </MobileMenuRow>
          <MobileMenuRow>
            <MobileMenuTile render={<a href="#cakes" />}>Cakes</MobileMenuTile>
            <MobileMenuTile render={<a href="#coffee" />}>Coffee</MobileMenuTile>
            <MobileMenuTile render={<a href="#classes" />}>Classes</MobileMenuTile>
          </MobileMenuRow>
          <MobileMenuRow>
            <MobileMenuTile variant="primary" size="pill" className="justify-center" render={<a href="#order" />}>
              Order for pickup
            </MobileMenuTile>
          </MobileMenuRow>
        </MobileMenuContent>
      </MobileMenu>
    </header>
  );
}

function BreadArt() {
  return (
    <svg viewBox="0 0 120 72" fill="none" strokeWidth="4" strokeLinecap="round" className="w-28 size-auto">
      <rect x="10" y="16" width="100" height="42" rx="21" className="fill-tb-surface stroke-tb-link" />
      <path d="M38 28l8 16M56 28l8 16M74 28l8 16" className="stroke-tb-link" />
    </svg>
  );
}
