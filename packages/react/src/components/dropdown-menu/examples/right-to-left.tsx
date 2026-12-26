"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Button } from "@throwbackui/react/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@throwbackui/react/dropdown-menu";
import { PencilIcon, Share2Icon } from "lucide-react";

export default function DropdownMenuRightToLeft() {
  return (
    <DirectionProvider direction="rtl">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="secondary" dir="rtl" lang="ar" />}>
          ملف
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-48" dir="rtl" lang="ar">
          <DropdownMenuItem>
            <PencilIcon />
            تعديل
            <DropdownMenuShortcut>F2</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Share2Icon />
              مشاركة
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent dir="rtl" lang="ar">
              <DropdownMenuItem>البريد</DropdownMenuItem>
              <DropdownMenuItem>نسخ الرابط</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
    </DirectionProvider>
  );
}
