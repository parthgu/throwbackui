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

export default function DrawerBasic() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="secondary" />}>Delivery details</DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto flex w-full max-w-md flex-col gap-4">
          <DrawerHeader>
            <DrawerTitle>Arrives on Thursday</DrawerTitle>
            <DrawerDescription>Order 4821, sent from Rotterdam.</DrawerDescription>
          </DrawerHeader>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            <dt className="text-tb-ink-muted">Time</dt>
            <dd>14:00 to 16:00</dd>
            <dt className="text-tb-ink-muted">Address</dt>
            <dd>Harbor Street 12, second floor</dd>
            <dt className="text-tb-ink-muted">Items</dt>
            <dd>Desk lamp, two bulbs</dd>
          </dl>
          <DrawerFooter>
            <DrawerClose render={<Button variant="secondary" />}>Close</DrawerClose>
            <Button>Change the time</Button>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
