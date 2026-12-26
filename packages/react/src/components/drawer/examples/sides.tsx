"use client";

import { Button } from "@throwbackui/react/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@throwbackui/react/drawer";

const sides = [
  { label: "Top", swipeDirection: "up" },
  { label: "Right", swipeDirection: "right" },
  { label: "Bottom", swipeDirection: "down" },
  { label: "Left", swipeDirection: "left" },
] as const;

export default function DrawerSides() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {sides.map(({ label, swipeDirection }) => (
        <Drawer key={label} swipeDirection={swipeDirection}>
          <DrawerTrigger render={<Button variant="secondary" />}>{label}</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Notifications</DrawerTitle>
              <DrawerDescription>You have read everything.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose render={<Button variant="secondary" />}>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}
