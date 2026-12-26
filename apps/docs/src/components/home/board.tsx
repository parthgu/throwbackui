"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@throwbackui/react/avatar";
import { Button } from "@throwbackui/react/button";
import { Calendar } from "@throwbackui/react/calendar";
import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";
import { Slider } from "@throwbackui/react/slider";
import { Switch } from "@throwbackui/react/switch";
import { Tile } from "@throwbackui/react/tile";
import { toast } from "@throwbackui/react/toast";
import { BellIcon, EyeIcon, LinkIcon, MoonIcon } from "lucide-react";
import { Chat } from "./chat";

/** The picture at the top of the home page: one wall of glass tiles, and every one of them works. */
export function Board() {
  return (
    <div className="site-rise grid grid-cols-[minmax(0,1fr)] gap-2 text-left md:grid-cols-2 lg:grid-cols-[21.5rem_minmax(0,1fr)_20rem]">
      <Dates />
      <Pane className="order-first flex flex-col p-5 md:max-lg:order-none lg:order-none">
        <Chat />
      </Pane>
      <Controls />
    </div>
  );
}

function Pane({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`tb-glass relative isolate min-w-0 rounded-(--tb-radius-tile-lg) [--tb-elevation:var(--tb-shadow-high)] ${className}`}
      {...props}
    />
  );
}

type Range = { from: Date | undefined; to?: Date };

const day = 24 * 60 * 60 * 1000;

function Dates() {
  const [stay, setStay] = useState<Range | undefined>({ from: new Date(2027, 1, 9), to: new Date(2027, 1, 13) });
  const nights = stay?.from && stay.to ? Math.round((+stay.to - +stay.from) / day) : 0;

  return (
    <div className="flex flex-col gap-2 max-md:hidden">
      <Pane className="flex flex-1 items-start justify-center p-2.5">
        <Calendar
          mode="range"
          aria-label="Your stay"
          defaultMonth={new Date(2027, 1)}
          fixedWeeks
          selected={stay}
          onSelect={setStay}
          className="p-1"
        />
      </Pane>
      <Pane className="flex items-center justify-between gap-3 py-3.5 pr-3.5 pl-5">
        <span role="status" className="font-medium">
          {nights ? `${nights} ${nights === 1 ? "night" : "nights"}` : "Select your dates"}
        </span>
        <Button
          variant="secondary"
          disabled={!nights}
          focusableWhenDisabled
          onClick={() => toast.add({ title: "This is a demo", description: "No booking was made." })}
        >
          Book
        </Button>
      </Pane>
    </div>
  );
}

function Controls() {
  const [on, setOn] = useState(["Alerts"]);
  const flip = (name: string) => setOn(on.includes(name) ? on.filter((other) => other !== name) : [...on, name]);

  return (
    <div className="flex flex-col gap-2 md:max-lg:col-span-2 md:max-lg:grid md:max-lg:grid-cols-2">
      <Pane className="flex flex-col justify-center p-3.5">
        <SegmentedControl aria-label="Range" defaultValue="week" className="flex">
          <SegmentedControlItem value="day">Day</SegmentedControlItem>
          <SegmentedControlItem value="week">Week</SegmentedControlItem>
          <SegmentedControlItem value="month">Month</SegmentedControlItem>
        </SegmentedControl>
      </Pane>
      <div className="grid flex-1 grid-cols-2 gap-2 md:max-lg:col-start-1 md:max-lg:row-span-2 md:max-lg:row-start-2">
        <Toggle name="Alerts" icon={<BellIcon />} on={on} flip={flip} />
        <Toggle name="Quiet hours" icon={<MoonIcon />} on={on} flip={flip} />
      </div>
      <Pane className="flex flex-col gap-4 px-5 py-4.5">
        <span id="board-size" className="font-medium">
          Text size
        </span>
        <Slider aria-labelledby="board-size" defaultValue={60} />
      </Pane>
      <Pane className="flex items-center justify-between gap-3 px-5 py-4">
        <span id="board-public" className="flex items-center gap-2.5 font-medium">
          <EyeIcon aria-hidden="true" className="size-5" />
          Public profile
        </span>
        <Switch aria-labelledby="board-public" defaultChecked />
      </Pane>
      <Pane className="flex flex-wrap items-center justify-between gap-3 py-3.5 pr-3.5 pl-4">
        <AvatarGroup role="group" aria-label="People on this project">
          {["Mina Sato", "Omar Haddad", "Lucía Ortega"].map((name) => (
            <Avatar key={name} role="img" aria-label={name}>
              <AvatarFallback>{name.replace(/(\S)\S*\s*/g, "$1")}</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount>
            +4<span className="sr-only"> more</span>
          </AvatarGroupCount>
        </AvatarGroup>
        <Button variant="secondary" onClick={() => toast.add({ title: "This is a demo", description: "No link was copied." })}>
          <LinkIcon />
          Share
        </Button>
      </Pane>
    </div>
  );
}

function Toggle({ name, icon, on, flip }: { name: string; icon: ReactNode; on: string[]; flip: (name: string) => void }) {
  const pressed = on.includes(name);
  return (
    <Tile
      size="tall"
      variant={pressed ? "primary" : "default"}
      aria-pressed={pressed}
      onClick={() => flip(name)}
      className="min-h-28"
    >
      {icon}
      <span>
        <span className="block leading-tight">{name}</span>
        <span className="block text-sm font-normal">{pressed ? "On" : "Off"}</span>
      </span>
    </Tile>
  );
}
