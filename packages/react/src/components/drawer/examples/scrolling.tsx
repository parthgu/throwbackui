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

const stops = [
  ["08:05", "Central Station"],
  ["08:11", "Market Square"],
  ["08:16", "City Library"],
  ["08:22", "Old Mill"],
  ["08:27", "Riverside Park"],
  ["08:33", "University"],
  ["08:38", "Botanical Garden"],
  ["08:44", "Hospital"],
  ["08:50", "Station West"],
  ["08:57", "Lake Road"],
  ["09:03", "Sports Center"],
  ["09:10", "Airport"],
];

export default function DrawerScrolling() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="secondary" />}>Show all stops</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Bus 14 to the airport</DrawerTitle>
          <DrawerDescription>12 stops, 65 minutes</DrawerDescription>
        </DrawerHeader>
        <ol className="divide-y divide-tb-line">
          {stops.map(([time, name]) => (
            <li key={name} className="flex gap-6 py-3">
              <time className="text-tb-ink-muted tabular-nums">{time}</time>
              {name}
            </li>
          ))}
        </ol>
        <DrawerFooter>
          <DrawerClose render={<Button variant="secondary" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
