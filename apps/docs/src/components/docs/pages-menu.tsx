"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import {
  MobileMenu,
  MobileMenuClose,
  MobileMenuContent,
  MobileMenuHeader,
  MobileMenuTitle,
  MobileMenuTrigger,
} from "@throwbackui/react/mobile-menu";
import { ListIcon, XIcon } from "lucide-react";
import { Sidebar } from "./sidebar";

/** The sidebar on a phone. */
export function PagesMenu({ title }: { title: string }) {
  const [open, setOpen] = useState(false);

  return (
    <MobileMenu open={open} onOpenChange={setOpen}>
      <MobileMenuTrigger render={<Button variant="outline" size="sm" className="max-w-full" />}>
        <ListIcon />
        <span className="truncate">{title}</span>
        <span className="sr-only">, open all pages</span>
      </MobileMenuTrigger>
      {/* The dots are for glass, and there is none here. */}
      <MobileMenuContent className="bg-none">
        <MobileMenuHeader>
          <MobileMenuTitle>Docs</MobileMenuTitle>
          <MobileMenuClose render={<Button variant="secondary" size="icon" aria-label="Close" />}>
            <XIcon />
          </MobileMenuClose>
        </MobileMenuHeader>
        <div className="-mx-3 pb-6">
          <Sidebar onNavigate={() => setOpen(false)} />
        </div>
      </MobileMenuContent>
    </MobileMenu>
  );
}
