import type { ComponentMeta } from "../../meta";

export default {
  title: "Sidebar",
  group: "Navigation",
  description: "The navigation at the side of an app. It can be closed, and on phones it opens as a drawer.",
  use: [
    "For the main navigation of an app with more than about five places, such as an admin panel, a mail app or a docs site.",
    "For a list that stays open next to its content, such as folders, projects or chats.",
    "Use `collapsible=\"icon\"` when every row has a clear icon and people switch often.",
  ],
  avoid: [
    "For the menu of a marketing site on a phone, use Mobile Menu.",
    "For two to five views of one page, use Tabs.",
    "For details or a form beside the page, use Drawer.",
    "For the commands of an app, use Menubar or Dropdown Menu.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "icons", title: "Collapse to icons", description: "With `collapsible=\"icon\"` the icons stay. `tooltip` shows the name of each one." },
    { name: "submenu", title: "Submenus and actions", description: "Put a SidebarMenuSub below a row. SidebarMenuAction adds a second button to a row." },
    { name: "variants", title: "Variants", description: "Sidebar has a border. Floating is a panel with a shadow. Inset puts the page in a panel instead." },
    { name: "loading", title: "Loading", description: "SidebarMenuSkeleton has the size of a row. With `collapsible=\"none\"` the sidebar is always open, also on phones." },
  ],
  anatomy: `<SidebarProvider>
  <Sidebar>
    <SidebarHeader>
      <SidebarInput />
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel />
        <SidebarGroupAction />
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton />
              <SidebarMenuAction />
              <SidebarMenuBadge />
              <SidebarMenuSub>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton />
                </SidebarMenuSubItem>
              </SidebarMenuSub>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      <SidebarSeparator />
    </SidebarContent>
    <SidebarFooter />
    <SidebarRail />
  </Sidebar>
  <SidebarInset>
    <SidebarTrigger />
  </SidebarInset>
</SidebarProvider>`,
  customize: [
    { text: "Change the width with a variable on the provider.", code: `<SidebarProvider style={{ "--sidebar-width": "20rem" } as React.CSSProperties}>…</SidebarProvider>` },
    { text: "Read the state with `useSidebar`, in any component inside the provider.", code: `const { state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar } = useSidebar();` },
    { text: "Keep the state after a reload. The sidebar saves it in the cookie `sidebar_state`, which a server component can read.", code: `const saved = (await cookies()).get("sidebar_state")?.value;\n\n<SidebarProvider defaultOpen={saved !== "false"}>…</SidebarProvider>` },
    { text: "Hide something while only the icons are shown.", code: `<p className="group-data-[collapsible=icon]:hidden">Version 2.4</p>` },
    { text: "The sidebar is as tall as the window. To keep it inside a part of the page, give the provider a height and `transform-gpu`.", code: `<SidebarProvider className="h-120 min-h-0 overflow-hidden transform-gpu">…</SidebarProvider>` },
  ],
  keyboard: [
    ["Ctrl + B, Cmd + B", "Opens and closes it. In a rich text editor, the keys still make text bold."],
    ["Tab", "Moves through the links and buttons."],
    ["Escape", "On phones, closes the drawer and returns focus to the button that opened it."],
  ],
  accessibility: [
    "Put the links in a `<nav>` with an `aria-label`. The sidebar itself is a `<div>`, because it can contain more than navigation.",
    "SidebarInset is the `<main>` of the page. If the page already has one, pass `render={<div />}`.",
    "`isActive` also marks the row with `aria-current=\"page\"`.",
    "A closed sidebar can't be reached with the keyboard. Always include a SidebarTrigger, because SidebarRail only works with the mouse. It says whether the sidebar is open, and gets focus when the shortcut closes the sidebar from the inside.",
    "On phones it is a dialog, and closes when a link in it is pressed. A Close button at the end shows up when the keyboard reaches it. `label` names the dialog, and `closeLabel` is the text of the button.",
    "SidebarMenuAction and SidebarGroupAction only have an icon, so they need an `aria-label`. So does a SidebarTrigger with an icon of your own.",
  ],
  props: {
    Sidebar: [["dir", "Set it to `rtl` in a right-to-left layout, together with `side=\"right\"`."]],
    SidebarInset: [["render", "Uses another element, for a page that already has a `<main>`."]],
    SidebarMenuButton: [["render", "Makes it another element, for example a link: `render={<a href=\"/inbox\" />}`."]],
    SidebarMenuSubButton: [["href", "The address of the page."], ["render", "Uses another element or component, such as the link of a router."]],
  },
  shadcn: {
    page: "sidebar",
    differences: [
      "On phones it is a Drawer, which can be swiped away and closes when a link is pressed.",
      "A closed sidebar can't be reached with the keyboard.",
      "Rows are 40 px high instead of 32 px, and the width with only icons is 57 px.",
      "The shortcut doesn't run while the focus is in a rich text editor.",
      "SidebarInset has a `render` prop.",
      "The colors come from the `--tb-*` tokens. There are no `--sidebar-*` colors.",
    ],
  },
  related: ["drawer", "mobile-menu", "breadcrumb", "tabs", "tooltip"],
} satisfies ComponentMeta;
