"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@throwbackui/react/sidebar";
import { ArchiveIcon, FileIcon, InboxIcon, SendIcon, SettingsIcon } from "lucide-react";

const folders = [
  { title: "Inbox", icon: InboxIcon, count: 12 },
  { title: "Sent", icon: SendIcon },
  { title: "Drafts", icon: FileIcon, count: 2 },
  { title: "Archive", icon: ArchiveIcon },
];

export default function SidebarBasic() {
  return (
    // These classes keep it inside the example. Leave them out when it fills the window.
    <SidebarProvider className="h-112 min-h-0 overflow-hidden rounded-(--tb-radius-tile) border border-tb-line contain-layout">
      <Sidebar>
        <SidebarHeader>
          <p className="px-3 pt-2 text-lg font-medium">Harbor Mail</p>
        </SidebarHeader>
        <SidebarContent>
          <nav aria-label="Folders">
            <SidebarGroup>
              <SidebarGroupLabel>Folders</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {folders.map(({ title, icon: Icon, count }) => (
                    <SidebarMenuItem key={title}>
                      <SidebarMenuButton
                        render={<a href={`#${title.toLowerCase()}`} />}
                        isActive={title === "Inbox"}
                      >
                        <Icon aria-hidden="true" />
                        <span>{title}</span>
                      </SidebarMenuButton>
                      {count && <SidebarMenuBadge>{count}</SidebarMenuBadge>}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </nav>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <SettingsIcon aria-hidden="true" />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      {/* Without `render` it is the <main> of the page, and there can only be one. */}
      <SidebarInset render={<div />}>
        <div className="flex items-center gap-2 border-b border-tb-line p-2">
          <SidebarTrigger />
          <h2 className="font-medium">Inbox</h2>
        </div>
        <p className="p-5 text-tb-ink-muted">Select a message to read it.</p>
      </SidebarInset>
    </SidebarProvider>
  );
}
