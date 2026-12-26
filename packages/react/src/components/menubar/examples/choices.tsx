"use client";

import { useState } from "react";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarTrigger,
} from "@throwbackui/react/menubar";

export default function MenubarChoices() {
  const [sidebar, setSidebar] = useState(true);
  const [notes, setNotes] = useState(false);
  const [spacing, setSpacing] = useState("comfortable");

  return (
    <Menubar aria-label="Reader">
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent className="w-52">
          <MenubarGroup>
            <MenubarLabel>Show</MenubarLabel>
            <MenubarCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>
              Sidebar
            </MenubarCheckboxItem>
            <MenubarCheckboxItem checked={notes} onCheckedChange={setNotes}>
              Notes
            </MenubarCheckboxItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Text</MenubarTrigger>
        <MenubarContent className="w-52">
          <MenubarRadioGroup value={spacing} onValueChange={setSpacing}>
            <MenubarLabel>Line spacing</MenubarLabel>
            <MenubarRadioItem value="compact">Compact</MenubarRadioItem>
            <MenubarRadioItem value="comfortable">Comfortable</MenubarRadioItem>
            <MenubarRadioItem value="wide">Wide</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
