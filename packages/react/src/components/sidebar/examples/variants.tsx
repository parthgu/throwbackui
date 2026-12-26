"use client";

import { useState } from "react";
import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@throwbackui/react/sidebar";

const notes = ["Packing list", "Recipe ideas", "Books to read", "Garden plan"];

export default function SidebarVariants() {
  const [variant, setVariant] = useState<"sidebar" | "floating" | "inset">("floating");

  return (
    <SidebarProvider className="h-112 min-h-0 overflow-hidden rounded-(--tb-radius-tile) border border-tb-line contain-layout">
      <Sidebar variant={variant}>
        <SidebarHeader>
          <SidebarInput type="search" aria-label="Search notes" placeholder="Search notes" />
        </SidebarHeader>
        <SidebarContent>
          <nav aria-label="Notes">
            <SidebarGroup className="pt-0">
              <SidebarMenu>
                {notes.map((note) => (
                  <SidebarMenuItem key={note}>
                    <SidebarMenuButton render={<a href="#note" />} isActive={note === "Recipe ideas"}>
                      <span>{note}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </nav>
        </SidebarContent>
      </Sidebar>
      <SidebarInset render={<div />}>
        <div className="flex items-center gap-2 p-2">
          <SidebarTrigger />
          <h2 className="font-medium">Recipe ideas</h2>
        </div>
        <div className="p-4">
          <SegmentedControl
            aria-label="Variant"
            value={variant}
            onValueChange={(value) => setVariant(value as typeof variant)}
            className="w-full max-w-xs"
          >
            <SegmentedControlItem value="sidebar">Sidebar</SegmentedControlItem>
            <SegmentedControlItem value="floating">Floating</SegmentedControlItem>
            <SegmentedControlItem value="inset">Inset</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
