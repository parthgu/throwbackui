"use client";

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@throwbackui/react/menubar";

export default function MenubarDisabled() {
  return (
    <Menubar aria-label="Photo">
      <MenubarMenu>
        <MenubarTrigger>Image</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Rotate</MenubarItem>
          <MenubarItem>Crop…</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger disabled>Selection</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Invert</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
