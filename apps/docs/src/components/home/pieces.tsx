"use client";

import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@throwbackui/react/accordion";
import { Avatar, AvatarFallback } from "@throwbackui/react/avatar";
import { Badge } from "@throwbackui/react/badge";
import { Button } from "@throwbackui/react/button";
import { Calendar } from "@throwbackui/react/calendar";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@throwbackui/react/card";
import { Checkbox } from "@throwbackui/react/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@throwbackui/react/dropdown-menu";
import { Field, FieldLabel } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";
import { RadioGroup, RadioGroupItem } from "@throwbackui/react/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@throwbackui/react/select";
import { Slider } from "@throwbackui/react/slider";
import { Spinner } from "@throwbackui/react/spinner";
import { Switch } from "@throwbackui/react/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@throwbackui/react/tabs";
import { Tile } from "@throwbackui/react/tile";
import { toast } from "@throwbackui/react/toast";
import { ToggleGroup, ToggleGroupItem } from "@throwbackui/react/toggle-group";
import { ChevronDownIcon, CopyIcon, DownloadIcon, PencilIcon, Trash2Icon, UploadIcon } from "lucide-react";

export function FormsPiece() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-5">
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" placeholder="sam@example.com" autoComplete="off" />
      </Field>
      <RadioGroup aria-label="Email frequency" defaultValue="week" className="gap-3">
        <Field orientation="horizontal">
          <RadioGroupItem value="week" />
          <FieldLabel className="font-normal">Weekly</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="month" />
          <FieldLabel className="font-normal">Monthly</FieldLabel>
        </Field>
      </RadioGroup>
      <Field orientation="horizontal">
        <Checkbox defaultChecked />
        <FieldLabel className="font-normal">Notify me about new releases</FieldLabel>
      </Field>
    </div>
  );
}

const lastDay = new Date(2027, 1, 23);

/** The calendar hangs over the edge on purpose, so there is more to it than fits. */
export function PickersPiece() {
  const [date, setDate] = useState<Date | undefined>(new Date(2027, 1, 9));
  return (
    <div className="flex w-76.5 max-w-full flex-col gap-2 self-start">
      <Select defaultValue="Morning">
        <SelectTrigger aria-label="Time of day" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {["Morning", "Afternoon", "Evening"].map((time) => (
            <SelectItem key={time} value={time}>
              {time}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Calendar
        mode="single"
        aria-label="Day"
        defaultMonth={date}
        endMonth={lastDay}
        disabled={{ after: lastDay }}
        selected={date}
        onSelect={setDate}
        className="-mb-40 rounded-3xl border border-tb-line bg-tb-surface shadow-(--tb-shadow-high) [--cell-size:2.5rem]"
      />
    </div>
  );
}

export function MenusPiece() {
  const demo = (what: string) => toast.add({ title: "This is a demo", description: `Nothing was ${what}.` });
  return (
    <div className="flex w-full max-w-72 flex-col items-center gap-4">
      <div className="flex w-full flex-col gap-5 rounded-3xl border border-tb-line bg-tb-surface p-5 shadow-(--tb-shadow-high)">
        <div>
          <p className="text-lg font-medium">Discard changes?</p>
          <p className="text-tb-ink-muted">Your edits will be lost.</p>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={() => demo("changed")}>
            Keep editing
          </Button>
          <Button variant="destructive" size="sm" onClick={() => demo("discarded")}>
            Discard
          </Button>
        </div>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="secondary" />}>
          Options
          <ChevronDownIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-44">
          <DropdownMenuItem onClick={() => demo("renamed")}>
            <PencilIcon />
            Rename
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => demo("duplicated")}>
            <CopyIcon />
            Duplicate
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={() => demo("deleted")}>
            <Trash2Icon />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export function NavigationPiece() {
  return (
    <Tabs defaultValue="questions" className="w-full max-w-72 self-start pt-2">
      <TabsList aria-label="About the library">
        <TabsTrigger value="questions">Questions</TabsTrigger>
        <TabsTrigger value="license">License</TabsTrigger>
      </TabsList>
      <TabsContent value="questions">
        <Accordion defaultValue={["free"]}>
          <AccordionItem value="free">
            <AccordionTrigger>Is it free?</AccordionTrigger>
            <AccordionContent>Yes, including for commercial use.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="own">
            <AccordionTrigger>Can I edit the code?</AccordionTrigger>
            <AccordionContent>Yes. The shadcn CLI copies the source into your project.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </TabsContent>
      <TabsContent value="license">MIT. You can use, modify and share it, as long as you keep the license notice.</TabsContent>
    </Tabs>
  );
}

const files = [
  { name: "Floor plan", who: "MS", state: "Ready" },
  { name: "Guest list", who: "OH", state: "Draft" },
];

export function DisplayPiece() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-2">
      <Card size="sm">
        <CardHeader>
          <CardTitle className="leading-6">Files</CardTitle>
          <CardAction>
            <Badge>2 new</Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {files.map(({ name, who, state }) => (
            <div key={name} className="flex items-center gap-2.5">
              <Avatar size="sm" aria-hidden="true">
                <AvatarFallback>{who}</AvatarFallback>
              </Avatar>
              <span className="flex-1">{name}</span>
              <Badge variant="secondary">{state}</Badge>
            </div>
          ))}
          <div className="flex items-center gap-2.5 text-tb-ink-muted">
            <span className="flex size-8 items-center justify-center">
              <Spinner aria-hidden="true" />
            </span>
            Uploading a file
          </div>
        </CardContent>
      </Card>
      <div className="grid grid-cols-2 gap-2">
        <Tile size="pill" onClick={() => toast.add({ title: "This is a demo", description: "Nothing was uploaded." })}>
          <UploadIcon />
          Upload
        </Tile>
        <Tile size="pill" onClick={() => toast.add({ title: "This is a demo", description: "Nothing was downloaded." })}>
          <DownloadIcon />
          Download
        </Tile>
      </div>
    </div>
  );
}

const sizes = ["S", "M", "L", "XL"];

export function ButtonsPiece() {
  const [size, setSize] = useState(["M"]);
  const [count, setCount] = useState(1);
  return (
    <div className="flex w-full max-w-72 flex-col gap-5">
      <ToggleGroup
        aria-label="Size"
        variant="outline"
        spacing={0}
        value={size}
        onValueChange={(next) => next.length && setSize(next)}
        className="w-full"
      >
        {sizes.map((name) => (
          <ToggleGroupItem key={name} value={name} className="flex-1 px-0">
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="flex flex-col gap-3">
        <span className="flex justify-between">
          <span id="piece-count" className="font-medium">
            Quantity
          </span>
          <span className="text-tb-ink-muted tabular-nums">{count}</span>
        </span>
        <Slider aria-labelledby="piece-count" min={1} max={10} value={count} onValueChange={setCount} />
      </div>
      <label className="flex items-center justify-between font-medium">
        Gift wrap
        <Switch />
      </label>
      <div className="grid grid-cols-2 gap-2.5">
        <Button variant="secondary" onClick={() => toast.add({ title: "Saved for later" })}>
          Save
        </Button>
        <Button onClick={() => toast.add({ title: `${count} in the cart`, description: `Size ${size[0]}` })}>Add to cart</Button>
      </div>
    </div>
  );
}
