"use client";

import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Button } from "@/registry/throwbackui/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
} from "@/registry/throwbackui/ui/drawer";
import { Input } from "@/registry/throwbackui/ui/input";
import { Separator } from "@/registry/throwbackui/ui/separator";
import { Skeleton } from "@/registry/throwbackui/ui/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/throwbackui/ui/tooltip";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

type SidebarContextProps = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextProps | null>(null);

/** The state of the sidebar, and functions that change it. */
function useSidebar() {
  const context = React.use(SidebarContext);
  if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
  return context;
}

// The same width as the `md:` classes below.
const phone = "(max-width: 47.99rem)";

function watchPhone(onChange: () => void) {
  const query = matchMedia(phone);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Holds the state. Put it around the sidebar and the page. */
function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  /** Whether the sidebar starts open on wide screens. */
  defaultOpen?: boolean;
  /** The controlled open state on wide screens. */
  open?: boolean;
  /** Called when the sidebar opens or closes on wide screens. */
  onOpenChange?: (open: boolean) => void;
}) {
  const isMobile = React.useSyncExternalStore(watchPhone, () => matchMedia(phone).matches, () => false);
  const [openMobile, setOpenMobile] = React.useState(false);
  const [ownOpen, setOwnOpen] = React.useState(defaultOpen);
  const open = openProp ?? ownOpen;

  const setOpen = React.useCallback(
    (next: boolean) => {
      setOwnOpen(next);
      onOpenChange?.(next);
      // A server can read it for `defaultOpen`, so the page doesn't jump.
      document.cookie = `sidebar_state=${next}; path=/; max-age=${60 * 60 * 24 * 7}`;
    },
    [onOpenChange],
  );
  const toggleSidebar = React.useCallback(
    () => (isMobile ? setOpenMobile((last) => !last) : setOpen(!open)),
    [isMobile, open, setOpen],
  );

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "b" || !(event.metaKey || event.ctrlKey)) return;
      // In a text editor the same keys make text bold.
      if (event.defaultPrevented || (event.target as HTMLElement).isContentEditable) return;
      event.preventDefault();
      toggleSidebar();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleSidebar]);

  const context = React.useMemo<SidebarContextProps>(
    () => ({
      state: open ? "expanded" : "collapsed",
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [open, setOpen, isMobile, openMobile, toggleSidebar],
  );

  return (
    <SidebarContext value={context}>
      <div
        data-slot="sidebar-wrapper"
        style={
          {
            "--sidebar-width": "16rem",
            // A round of padding, a button, and the border.
            "--sidebar-width-icon": "calc(3.5rem + 1px)",
            ...style,
          } as React.CSSProperties
        }
        className={cn(
          "group/sidebar-wrapper flex min-h-svh w-full bg-tb-canvas text-base tracking-(--tb-tracking) text-tb-ink",
          className,
        )}
        {...props}
      />
    </SidebarContext>
  );
}

// In a panel with round corners, the corners of the rows and the search field share their center.
const nested = "[--tb-radius-field:calc(var(--tb-radius-tile)-0.5rem-1px)]";

/** The panel. On phones it is a Drawer. */
function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  dir,
  label = "Sidebar",
  closeLabel = "Close",
  ...props
}: React.ComponentProps<"div"> & {
  /** The side of the screen. */
  side?: "left" | "right";
  /** Sidebar has a border. Floating is a panel with a shadow. Inset puts the page in a panel instead. */
  variant?: "sidebar" | "floating" | "inset";
  /** What happens when it closes: it slides away, only the icons stay, or it can't be closed. */
  collapsible?: "offcanvas" | "icon" | "none";
  /** Names the drawer on phones for screen readers. */
  label?: string;
  /** The text of the button that closes the drawer on phones. */
  closeLabel?: string;
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
  const panel = React.useRef<HTMLDivElement>(null);

  // The shortcut can close it from the inside. What had focus is hidden then.
  React.useEffect(() => {
    const focused = document.activeElement;
    const visible = state === "expanded" || (collapsible === "icon" && focused?.checkVisibility());
    if (visible || !panel.current?.contains(focused)) return;
    document.querySelector<HTMLElement>("[data-slot=sidebar-trigger]")?.focus();
  }, [state, collapsible]);

  if (collapsible === "none") {
    return (
      <div
        data-slot="sidebar"
        dir={dir}
        className={cn(
          "flex h-full w-(--sidebar-width) shrink-0 flex-col border-tb-line bg-tb-surface",
          side === "left" ? "border-r" : "border-l",
          className,
        )}
        data-side={side}
        {...props}
      >
        {children}
      </div>
    );
  }

  if (isMobile) {
    return (
      <Drawer open={openMobile} onOpenChange={setOpenMobile} swipeDirection={side}>
        <DrawerContent
          dir={dir}
          data-sidebar="sidebar"
          data-mobile="true"
          className={cn("data-[swipe-axis=x]:w-[min(18rem,85%)] [--inset:0px] [--tb-radius-tile-lg:var(--tb-radius-tile)]", nested)}
        >
          <DrawerTitle className="sr-only">{label}</DrawerTitle>
          <div
            data-slot="sidebar"
            className={cn("flex min-h-0 flex-1 flex-col", className)}
            {...props}
            onClick={(event) => {
              props.onClick?.(event);
              // The page behind it changes, so get out of the way.
              if ((event.target as Element).closest("a[href]")) setOpenMobile(false);
            }}
          >
            {children}
          </div>
          <DrawerClose
            render={<Button variant="secondary" size="sm" />}
            className="absolute end-2 bottom-2 z-20 not-focus-visible:sr-only"
          >
            {closeLabel}
          </DrawerClose>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <div
      ref={panel}
      className="group peer hidden md:block"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
      data-slot="sidebar"
      dir={dir}
    >
      {/* Keeps the room for the panel, which stays in place while the page scrolls. */}
      <div
        data-slot="sidebar-gap"
        className="w-(--sidebar-width) transition-[width] duration-200 ease-out group-data-[collapsible=icon]:w-(--icons) group-data-[collapsible=offcanvas]:w-0 motion-reduce:transition-none [--icons:var(--sidebar-width-icon)] group-data-[variant=floating]:[--icons:calc(var(--sidebar-width-icon)+1rem+1px)]"
      />
      <div
        data-slot="sidebar-container"
        data-side={side}
        className={cn(
          "fixed inset-y-0 z-10 hidden w-(--sidebar-width) transition-[left,right,width] duration-200 ease-out group-data-[collapsible=icon]:w-(--icons) data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:-left-(--sidebar-width) data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:-right-(--sidebar-width) motion-reduce:transition-none md:flex [--icons:var(--sidebar-width-icon)] group-data-[variant=floating]:p-2 group-data-[variant=floating]:[--icons:calc(var(--sidebar-width-icon)+1rem+1px)]",
          className,
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          // Hidden once it is off the screen, so the keyboard can't reach what is in it.
          className={cn(
            variant === "floating" && nested,
            "flex size-full flex-col border-tb-line bg-tb-surface transition-[visibility] duration-200 group-data-[collapsible=offcanvas]:invisible group-data-[variant=floating]:rounded-(--tb-radius-tile) group-data-[variant=floating]:border group-data-[variant=floating]:border-tb-edge group-data-[variant=floating]:shadow-(--tb-shadow-high) group-data-[variant=inset]:border-transparent group-data-[variant=inset]:bg-tb-canvas group-data-[side=left]:border-r group-data-[side=right]:border-l",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/** Opens and closes the sidebar. */
function SidebarTrigger({
  className,
  variant = "ghost",
  onClick,
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { toggleSidebar, isMobile, open, openMobile } = useSidebar();
  return (
    <Button
      aria-expanded={isMobile ? openMobile : open}
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant={variant}
      size="icon"
      // A ghost button looks pressed while its menu is open. A sidebar is open most of the time.
      className={cn(
        variant === "ghost" && "aria-expanded:not-hover:border-transparent aria-expanded:not-hover:bg-transparent",
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}
    >
      {children ?? (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            className="rtl:rotate-180"
          >
            <rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2.5" />
            <path d="M6.25 3v10" />
          </svg>
          <span className="sr-only">Toggle Sidebar</span>
        </>
      )}
    </Button>
  );
}

/** A strip along the edge that opens and closes the sidebar with the mouse. */
function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      type="button"
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      title="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      className={cn(
        "visible absolute inset-y-0 z-20 hidden w-4 cursor-pointer after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 hover:after:bg-tb-edge-strong group-data-[side=left]:-right-2 group-data-[side=right]:-left-2 sm:block",
        className,
      )}
      {...props}
    />
  );
}

/** The page next to the sidebar. It is the `<main>` element. */
function SidebarInset({ className, render, ...props }: useRender.ComponentProps<"main">) {
  return useRender({
    defaultTagName: "main",
    props: mergeProps<"main">(
      {
        className: cn(
          "relative flex min-w-0 flex-1 flex-col md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:rounded-(--tb-radius-tile) md:peer-data-[variant=inset]:border md:peer-data-[variant=inset]:border-tb-line md:peer-data-[variant=inset]:bg-tb-surface md:peer-data-[variant=inset]:peer-data-[side=left]:peer-data-[state=expanded]:ml-0 md:peer-data-[variant=inset]:peer-data-[side=right]:peer-data-[state=expanded]:mr-0",
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: "sidebar-inset" },
  });
}

/** A search field for the header. It is hidden while only the icons are shown. */
function SidebarInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn("group-data-[collapsible=icon]:hidden", className)}
      {...props}
    />
  );
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}

function SidebarSeparator({ className, ...props }: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn("mx-4 w-auto", className)}
      {...props}
    />
  );
}

/** Contains the groups. It scrolls between the header and the footer. */
function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto [scrollbar-width:none]",
        className,
      )}
      {...props}
    />
  );
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  );
}

/** The heading of a group. It is hidden while only the icons are shown. */
function SidebarGroupLabel({ className, render, ...props }: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex h-8 shrink-0 items-center truncate px-3 text-sm text-tb-ink-muted transition-[margin,opacity,visibility] duration-200 ease-out group-data-[collapsible=icon]:invisible group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 motion-reduce:transition-none",
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: "sidebar-group-label", sidebar: "group-label" },
  });
}

// A flat button that only has an icon, at the end of a row.
const action =
  "absolute end-1 flex w-8 cursor-pointer items-center justify-center rounded-[8px] text-tb-ink-muted outline-tb-ring group-data-[collapsible=icon]:hidden hover:bg-tb-line hover:text-tb-ink focus-visible:outline-2 aria-expanded:bg-tb-line aria-expanded:text-tb-ink [&>svg]:size-4 [&>svg]:shrink-0";

/** A small button at the end of the heading. Give it an `aria-label`. */
function SidebarGroupAction({ className, render, ...props }: useRender.ComponentProps<"button">) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      { type: render ? undefined : "button", className: cn(action, "end-3 top-2 h-8", className) },
      props,
    ),
    render,
    state: { slot: "sidebar-group-action", sidebar: "group-action" },
  });
}

function SidebarGroupContent(props: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group-content" data-sidebar="group-content" {...props} />;
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn("flex w-full min-w-0 flex-col gap-0.5", className)}
      {...props}
    />
  );
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn(
        "group/menu-item relative [--row:2.5rem] has-[>[data-size=lg]]:[--row:3rem] has-[>[data-size=sm]]:[--row:2rem]",
        className,
      )}
      {...props}
    />
  );
}

// A row, in the menu and below another row.
const row =
  "tb-row flex w-full min-w-0 cursor-pointer items-center gap-3 overflow-hidden rounded-(--tb-radius-field) text-start no-underline outline-tb-ring transition-[background-color] duration-120 hover:bg-tb-track focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-expanded:bg-tb-track data-active:tb-satin data-active:tb-row-on data-active:bg-tb-soft data-active:font-medium data-active:text-tb-link motion-reduce:transition-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&>span:last-child]:truncate";

const sidebarMenuButtonVariants = cva(
  [
    row,
    "peer/menu-button group/menu-button h-(--row,2.5rem) shrink-0 px-[11px] group-has-data-[sidebar=menu-action]/menu-item:pe-10 group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:pe-[11px]!",
  ],
  {
    variants: {
      /** Outline adds a border. */
      variant: {
        default: "",
        outline: "border-tb-edge bg-tb-surface",
      },
      /** The height. Large has room for an avatar and two lines of text. */
      size: {
        default: "",
        sm: "text-sm",
        lg: "ps-[3px] group-data-[collapsible=icon]:p-[3px]!",
      },
    },
  },
);

/** A row of the menu. For a link, pass `render={<a href="…" />}`. */
function SidebarMenuButton({
  render,
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: useRender.ComponentProps<"button"> &
  VariantProps<typeof sidebarMenuButtonVariants> & {
    /** Marks the page that is open. */
    isActive?: boolean;
    /** Shown next to the icon while only the icons are shown. */
    tooltip?: string | React.ComponentProps<typeof TooltipContent>;
  }) {
  const { isMobile, state } = useSidebar();
  const button = useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        type: render ? undefined : "button",
        "aria-current": isActive ? "page" : undefined,
        className: cn(sidebarMenuButtonVariants({ variant, size }), className),
      },
      props,
    ),
    render: tooltip ? <TooltipTrigger render={render} /> : render,
    state: { slot: "sidebar-menu-button", sidebar: "menu-button", size, active: isActive },
  });
  if (!tooltip) return button;

  return (
    <Tooltip disabled={state !== "collapsed" || isMobile}>
      {button}
      <TooltipContent
        side="right"
        {...(typeof tooltip === "string" ? { children: tooltip } : tooltip)}
      />
    </Tooltip>
  );
}

/** A second button at the end of a row, such as a menu. Give it an `aria-label`. */
function SidebarMenuAction({
  className,
  render,
  showOnHover = false,
  ...props
}: useRender.ComponentProps<"button"> & {
  /** Hides it until the row is hovered or has focus. Touch screens always show it. */
  showOnHover?: boolean;
}) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        type: render ? undefined : "button",
        className: cn(
          action,
          "top-1 h-[calc(var(--row)-0.5rem)]",
          showOnHover &&
            "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 aria-expanded:opacity-100 [@media(hover:hover)]:opacity-0",
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: "sidebar-menu-action", sidebar: "menu-action" },
  });
}

/** A count at the end of a row. */
function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(
        "pointer-events-none absolute end-3 top-0 flex h-(--row) items-center text-sm text-tb-ink-muted tabular-nums select-none peer-data-active/menu-button:text-tb-link forced-colors:peer-data-active/menu-button:text-[HighlightText] forced-colors:peer-data-active/menu-button:forced-color-adjust-none group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  );
}

/** A row that is loading. */
function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  /** Adds a block for the icon. */
  showIcon?: boolean;
}) {
  // Rows of different widths look like text. An id is the same on the server and in the browser.
  const id = React.useId();
  const width = 50 + ([...id].reduce((sum, letter) => sum + letter.charCodeAt(0) * 7, 0) % 40);

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn("flex h-10 items-center gap-3 px-3", className)}
      {...props}
    >
      {showIcon ? <Skeleton data-sidebar="menu-skeleton-icon" className="size-4 shrink-0 rounded-[4px]" /> : null}
      <Skeleton
        data-sidebar="menu-skeleton-text"
        className="h-4 group-data-[collapsible=icon]:hidden"
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

/** Rows below another row. */
function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
        "ms-5 flex min-w-0 flex-col gap-0.5 border-s border-tb-line py-0.5 ps-3 group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  );
}

function SidebarMenuSubItem(props: React.ComponentProps<"li">) {
  return <li data-slot="sidebar-menu-sub-item" data-sidebar="menu-sub-item" {...props} />;
}

/** A link below another row. */
function SidebarMenuSubButton({
  render,
  size = "md",
  isActive = false,
  className,
  ...props
}: useRender.ComponentProps<"a"> & {
  /** The size of the text. */
  size?: "sm" | "md";
  /** Marks the page that is open. */
  isActive?: boolean;
}) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        "aria-current": isActive ? "page" : undefined,
        className: cn(row, "h-8 px-[11px] text-[0.9375rem] data-[size=sm]:text-sm", className),
      },
      props,
    ),
    render,
    state: { slot: "sidebar-menu-sub-button", sidebar: "menu-sub-button", size, active: isActive },
  });
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};
