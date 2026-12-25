"use client";

import { MobileMenu, MobileMenuClose, MobileMenuContent, MobileMenuTitle, MobileMenuTrigger } from "@throwbackui/react/mobile-menu";

export default function MobileMenuBasic() {
  return (
    <MobileMenu>
      <MobileMenuTrigger>Open menu</MobileMenuTrigger>
      <MobileMenuContent>
        <MobileMenuTitle>Menu</MobileMenuTitle>
        <MobileMenuClose>Close</MobileMenuClose>
      </MobileMenuContent>
    </MobileMenu>
  );
}
