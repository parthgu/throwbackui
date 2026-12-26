"use client";

import { Avatar, AvatarFallback } from "@throwbackui/react/avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@throwbackui/react/sidebar";
import { CalendarIcon, ChartNoAxesColumnIcon, HouseIcon, UsersIcon } from "lucide-react";

const pages = [
  { title: "Overview", icon: HouseIcon },
  { title: "Bookings", icon: CalendarIcon },
  { title: "Guests", icon: UsersIcon },
  { title: "Reports", icon: ChartNoAxesColumnIcon },
];

export default function SidebarIcons() {
  return (
    <SidebarProvider
      defaultOpen={false}
      className="h-112 min-h-0 overflow-hidden rounded-(--tb-radius-tile) border border-tb-line contain-layout"
    >
      <Sidebar collapsible="icon">
        <SidebarContent>
          <nav aria-label="Hotel">
            <SidebarGroup>
              <SidebarGroupLabel>Hotel</SidebarGroupLabel>
              <SidebarMenu>
                {pages.map(({ title, icon: Icon }) => (
                  <SidebarMenuItem key={title}>
                    <SidebarMenuButton
                      render={<a href={`#${title.toLowerCase()}`} />}
                      isActive={title === "Bookings"}
                      tooltip={title}
                    >
                      <Icon aria-hidden="true" />
                      <span>{title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </nav>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" tooltip="Ines Lindqvist">
                <Avatar size="sm" aria-hidden="true">
                  <AvatarFallback>IL</AvatarFallback>
                </Avatar>
                <span className="leading-tight">
                  Ines Lindqvist
                  <span className="block text-sm text-tb-ink-muted">Front desk</span>
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset render={<div />}>
        <div className="flex items-center gap-2 border-b border-tb-line p-2">
          <SidebarTrigger />
          <h2 className="font-medium">Bookings</h2>
        </div>
        <p className="p-5 text-tb-ink-muted">Four guests arrive today.</p>
      </SidebarInset>
    </SidebarProvider>
  );
}
