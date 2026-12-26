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

export default function DrawerNested() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="secondary" />}>Your cart</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Your cart</DrawerTitle>
          <DrawerDescription>2 items, €48.00</DrawerDescription>
        </DrawerHeader>
        <ul className="divide-y divide-tb-line">
          <li className="flex justify-between gap-4 py-3">
            Desk lamp <span className="text-tb-ink-muted">€39.00</span>
          </li>
          <li className="flex justify-between gap-4 py-3">
            Two bulbs <span className="text-tb-ink-muted">€9.00</span>
          </li>
        </ul>
        <DrawerFooter>
          <DrawerClose render={<Button variant="secondary" />}>Close</DrawerClose>
          <Drawer showSwipeHandle>
            <DrawerTrigger render={<Button />}>Choose delivery</DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Delivery</DrawerTitle>
                <DrawerDescription>Free from €40.00, within three days.</DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose render={<Button variant="secondary" />}>Back</DrawerClose>
                <Button>Pay €48.00</Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
