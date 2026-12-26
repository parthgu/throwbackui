"use client";

import { useState } from "react";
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
import { Tile } from "@throwbackui/react/tile";
import { MinusIcon, PlusIcon, XIcon } from "lucide-react";

export default function MobileMenuStayOpen() {
  const [size, setSize] = useState(16);

  return (
    <MobileMenu>
      <MobileMenuTrigger render={<Button variant="secondary" />}>Reading options</MobileMenuTrigger>
      <MobileMenuContent>
        <MobileMenuHeader>
          <MobileMenuTitle>Reading options</MobileMenuTitle>
          <MobileMenuClose render={<Button variant="secondary" size="icon" aria-label="Close menu" />}>
            <XIcon />
          </MobileMenuClose>
        </MobileMenuHeader>
        <MobileMenuRow>
          <Tile onClick={() => setSize(Math.max(12, size - 1))}>
            <MinusIcon />
            Smaller
          </Tile>
          <Tile onClick={() => setSize(Math.min(24, size + 1))}>
            <PlusIcon />
            Larger
          </Tile>
        </MobileMenuRow>
        <p role="status" className="py-4 text-center" style={{ fontSize: size }}>
          Text is {size} pixels
        </p>
        <MobileMenuRow>
          <MobileMenuTile size="pill" className="justify-center">
            Back to the article
          </MobileMenuTile>
        </MobileMenuRow>
      </MobileMenuContent>
    </MobileMenu>
  );
}
