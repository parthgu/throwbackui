"use client";

import { Button } from "@throwbackui/react/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@throwbackui/react/dropdown-menu";
import { ChevronDownIcon, CreditCardIcon, LogOutIcon, SettingsIcon, UserIcon } from "lucide-react";

export default function DropdownMenuBasic() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="secondary" />}>
        Account
        <ChevronDownIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>mira@example.com</DropdownMenuLabel>
          <DropdownMenuItem render={<a href="#profile" />}>
            <UserIcon />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem render={<a href="#billing" />}>
            <CreditCardIcon />
            Billing
          </DropdownMenuItem>
          <DropdownMenuItem render={<a href="#settings" />}>
            <SettingsIcon />
            Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
