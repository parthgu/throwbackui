"use client";

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@throwbackui/react/menubar";
import {
  Window,
  WindowContent,
  WindowControls,
  WindowTitle,
  WindowTitleBar,
} from "@throwbackui/react/window";

const menus = {
  File: ["New note", "Import…", "Export…"],
  Edit: ["Undo", "Redo", "Find…"],
  Format: ["Heading", "Bulleted list", "Checklist"],
};

export default function MenubarInWindow() {
  return (
    <Window className="w-full max-w-md">
      <WindowTitleBar>
        <WindowControls />
        <WindowTitle>
          <h2>Packing list</h2>
        </WindowTitle>
      </WindowTitleBar>
      <Menubar variant="flat" aria-label="Note" className="w-full border-b border-tb-line p-1.5">
        {Object.entries(menus).map(([name, items]) => (
          <MenubarMenu key={name}>
            <MenubarTrigger>{name}</MenubarTrigger>
            <MenubarContent>
              {items.map((item) => (
                <MenubarItem key={item}>{item}</MenubarItem>
              ))}
            </MenubarContent>
          </MenubarMenu>
        ))}
      </Menubar>
      <WindowContent>
        <p>Rain jacket, two sweaters, charger, tickets and the book for the train.</p>
      </WindowContent>
    </Window>
  );
}
