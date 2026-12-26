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
import { CheckIcon, XIcon } from "lucide-react";

const pages = ["Today", "Projects", "Messages", "Invoices"];

export default function MobileMenuCurrentPage() {
  const [current, setCurrent] = useState("Today");

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-2xl font-medium">{current}</p>
      <MobileMenu>
        <MobileMenuTrigger render={<Button variant="secondary" />}>Go to another page</MobileMenuTrigger>
        <MobileMenuContent>
          <MobileMenuHeader>
            <MobileMenuTitle>Pages</MobileMenuTitle>
            <MobileMenuClose render={<Button variant="secondary" size="icon" aria-label="Close menu" />}>
              <XIcon />
            </MobileMenuClose>
          </MobileMenuHeader>
          {pages.map((page) => (
            <MobileMenuRow key={page}>
              <MobileMenuTile
                size="pill"
                className="justify-between"
                aria-current={page === current ? "page" : undefined}
                render={<a href={`#${page.toLowerCase()}`} />}
                onClick={() => setCurrent(page)}
              >
                {page}
                {page === current ? <CheckIcon /> : null}
              </MobileMenuTile>
            </MobileMenuRow>
          ))}
        </MobileMenuContent>
      </MobileMenu>
    </div>
  );
}
