"use client";

import type * as React from "react";
import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { buttonVariants } from "@/registry/throwbackui/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/throwbackui/ui/dropdown-menu";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

const menubarVariants = cva(
  "relative isolate flex w-fit max-w-full flex-wrap items-center gap-0.5 tracking-(--tb-tracking)",
  {
    variants: {
      /** Default is a bar of glass. Flat has no background, for a bar inside a card or a window. */
      variant: {
        // The corners share a center with the round buttons, also when the bar wraps.
        default: "tb-glass rounded-[21px] p-1",
        flat: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

/** Contains the menus. Give it an `aria-label` if the page has more than one. */
function Menubar({
  className,
  variant = "default",
  ...props
}: Omit<MenubarPrimitive.Props, "className"> &
  VariantProps<typeof menubarVariants> & { className?: string }) {
  return (
    <MenubarPrimitive
      data-slot="menubar"
      data-variant={variant}
      className={cn(menubarVariants({ variant }), className)}
      {...props}
    />
  );
}

/** One menu of the bar. It contains a MenubarTrigger and a MenubarContent. */
function MenubarMenu(props: React.ComponentProps<typeof DropdownMenu>) {
  return <DropdownMenu {...props} />;
}

/** The name of a menu in the bar. */
function MenubarTrigger({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DropdownMenuTrigger>, "className"> & { className?: string }) {
  return (
    <DropdownMenuTrigger
      data-slot="menubar-trigger"
      className={cn(
        buttonVariants({ variant: "ghost", size: "sm" }),
        "cursor-default focus-visible:outline-offset-1 active:scale-100 forced-colors:aria-expanded:border-[Highlight]",
        className,
      )}
      {...props}
    />
  );
}

function MenubarContent({
  // From the name to the menu, so this includes the padding of the bar.
  sideOffset = 10,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return <DropdownMenuContent data-slot="menubar-content" sideOffset={sideOffset} {...props} />;
}

function MenubarPortal(props: React.ComponentProps<typeof DropdownMenuPortal>) {
  return <DropdownMenuPortal data-slot="menubar-portal" {...props} />;
}

/** Groups related items. A label has to be inside a group. */
function MenubarGroup(props: React.ComponentProps<typeof DropdownMenuGroup>) {
  return <DropdownMenuGroup data-slot="menubar-group" {...props} />;
}

/** Names the group it is in. */
function MenubarLabel(props: React.ComponentProps<typeof DropdownMenuLabel>) {
  return <DropdownMenuLabel data-slot="menubar-label" {...props} />;
}

function MenubarItem(props: React.ComponentProps<typeof DropdownMenuItem>) {
  return <DropdownMenuItem data-slot="menubar-item" {...props} />;
}

/** A setting that is on or off. The menu stays open when it is clicked. */
function MenubarCheckboxItem(props: React.ComponentProps<typeof DropdownMenuCheckboxItem>) {
  return <DropdownMenuCheckboxItem data-slot="menubar-checkbox-item" {...props} />;
}

function MenubarRadioGroup(props: React.ComponentProps<typeof DropdownMenuRadioGroup>) {
  return <DropdownMenuRadioGroup data-slot="menubar-radio-group" {...props} />;
}

/** One option in a radio group. The menu stays open when it is clicked. */
function MenubarRadioItem(props: React.ComponentProps<typeof DropdownMenuRadioItem>) {
  return <DropdownMenuRadioItem data-slot="menubar-radio-item" {...props} />;
}

function MenubarSeparator(props: React.ComponentProps<typeof DropdownMenuSeparator>) {
  return <DropdownMenuSeparator data-slot="menubar-separator" {...props} />;
}

/** Displays a keyboard shortcut. It doesn't handle the key press. */
function MenubarShortcut(props: React.ComponentProps<typeof DropdownMenuShortcut>) {
  return <DropdownMenuShortcut data-slot="menubar-shortcut" {...props} />;
}

/** An item that opens another menu. It contains a MenubarSubTrigger and a MenubarSubContent. */
function MenubarSub(props: React.ComponentProps<typeof DropdownMenuSub>) {
  return <DropdownMenuSub {...props} />;
}

function MenubarSubTrigger(props: React.ComponentProps<typeof DropdownMenuSubTrigger>) {
  return <DropdownMenuSubTrigger data-slot="menubar-sub-trigger" {...props} />;
}

function MenubarSubContent(props: React.ComponentProps<typeof DropdownMenuSubContent>) {
  return <DropdownMenuSubContent data-slot="menubar-sub-content" {...props} />;
}

export {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarPortal,
  MenubarContent,
  MenubarGroup,
  MenubarLabel,
  MenubarItem,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
  menubarVariants,
};
