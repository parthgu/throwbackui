"use client";

import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@throwbackui/react/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from "@throwbackui/react/sidebar";
import { ChevronRightIcon, EllipsisIcon, PlusIcon } from "lucide-react";

const guides = [
  { title: "Getting started", pages: ["Install", "First project", "Invite your team"] },
  { title: "Billing", pages: ["Invoices", "Change your plan"] },
];
const projects = ["Website redesign", "Spring catalog"];

export default function SidebarSubmenu() {
  const [open, setOpen] = useState(["Getting started"]);

  return (
    <SidebarProvider className="h-112 min-h-0 overflow-hidden rounded-(--tb-radius-tile) border border-tb-line contain-layout">
      <Sidebar>
        <SidebarContent>
          <nav aria-label="Workspace">
            <SidebarGroup>
              <SidebarGroupLabel>Guides</SidebarGroupLabel>
              <SidebarMenu>
                {guides.map(({ title, pages }) => {
                  const isOpen = open.includes(title);
                  return (
                    <SidebarMenuItem key={title}>
                      <SidebarMenuButton
                        aria-expanded={isOpen}
                        className="aria-expanded:not-hover:bg-transparent"
                        onClick={() =>
                          setOpen(isOpen ? open.filter((other) => other !== title) : [...open, title])
                        }
                      >
                        <ChevronRightIcon
                          aria-hidden="true"
                          className={isOpen ? "rotate-90" : "rtl:rotate-180"}
                        />
                        <span>{title}</span>
                      </SidebarMenuButton>
                      {isOpen && (
                        <SidebarMenuSub>
                          {pages.map((page) => (
                            <SidebarMenuSubItem key={page}>
                              <SidebarMenuSubButton href="#guide" isActive={page === "First project"}>
                                <span>{page}</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      )}
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Projects</SidebarGroupLabel>
              <SidebarGroupAction aria-label="Add a project">
                <PlusIcon />
              </SidebarGroupAction>
              <SidebarMenu>
                {projects.map((project) => (
                  <SidebarMenuItem key={project}>
                    <SidebarMenuButton render={<a href="#project" />}>
                      <span>{project}</span>
                    </SidebarMenuButton>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<SidebarMenuAction showOnHover aria-label={`Actions for ${project}`} />}
                      >
                        <EllipsisIcon />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                        <DropdownMenuItem>Rename</DropdownMenuItem>
                        <DropdownMenuItem>Share</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </nav>
        </SidebarContent>
      </Sidebar>
      <SidebarInset render={<div />}>
        <div className="flex items-center gap-2 border-b border-tb-line p-2">
          <SidebarTrigger />
          <h2 className="font-medium">First project</h2>
        </div>
        <p className="p-5 text-tb-ink-muted">Create a project and add your first files.</p>
      </SidebarInset>
    </SidebarProvider>
  );
}
