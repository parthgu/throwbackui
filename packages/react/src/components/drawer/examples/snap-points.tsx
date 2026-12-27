"use client";

import { Button } from "@throwbackui/react/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@throwbackui/react/drawer";

const places = [
  ["Corner Bakery", "Open until 18:00"],
  ["Harbor Coffee", "Open until 20:00"],
  ["The Reading Room", "Open until 22:00"],
  ["Garden Café", "Opens tomorrow at 9:00"],
  ["Station Kiosk", "Open until 23:00"],
  ["Mill Street Diner", "Open until 21:00"],
  ["Riverside Tea House", "Opens tomorrow at 10:00"],
  ["Library Café", "Open until 17:00"],
];

export default function DrawerSnapPoints() {
  return (
    <Drawer showSwipeHandle snapPoints={["20rem", 1]}>
      <DrawerTrigger render={<Button variant="secondary" />}>Places nearby</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Places nearby</DrawerTitle>
          <DrawerDescription>Drag the handle up for a larger list.</DrawerDescription>
        </DrawerHeader>
        <ul className="divide-y divide-tb-line">
          {places.map(([name, hours]) => (
            <li key={name} className="py-3">
              <p className="font-medium">{name}</p>
              <p className="text-sm text-tb-ink-muted">{hours}</p>
            </li>
          ))}
        </ul>
        <DrawerClose render={<Button variant="secondary" />}>Close</DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}
