"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarProvider,
} from "@throwbackui/react/sidebar";

export default function SidebarLoading() {
  return (
    <SidebarProvider className="h-80 min-h-0 w-64 overflow-hidden rounded-(--tb-radius-tile) border border-tb-line">
      <Sidebar collapsible="none" className="w-full border-0">
        <SidebarContent aria-busy="true">
          <SidebarGroup>
            <SidebarGroupLabel>Channels</SidebarGroupLabel>
            <SidebarMenu>
              {["1", "2", "3", "4", "5"].map((row) => (
                <SidebarMenuItem key={row}>
                  <SidebarMenuSkeleton showIcon />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <p role="status" className="sr-only">
            Loading channels
          </p>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
