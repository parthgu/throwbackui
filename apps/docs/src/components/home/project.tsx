"use client";

import { useState } from "react";
import { Avatar, AvatarFallback } from "@throwbackui/react/avatar";
import { Badge } from "@throwbackui/react/badge";
import { Button } from "@throwbackui/react/button";
import { Checkbox } from "@throwbackui/react/checkbox";
import { Field, FieldLabel } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";
import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";
import { PlusIcon } from "lucide-react";

type Task = { title: string; who: string; due: string; done: boolean };

const start: Task[] = [
  { title: "Write the opening text", who: "MS", due: "Monday", done: true },
  { title: "Pick photos for the shop", who: "OH", due: "Tuesday", done: true },
  { title: "Check the form on a phone", who: "LO", due: "Thursday", done: false },
  { title: "Ask Omar about shipping costs", who: "MS", due: "Friday", done: false },
];

export function Project() {
  const [tasks, setTasks] = useState(start);
  const [show, setShow] = useState("all");
  const [title, setTitle] = useState("");
  const open = tasks.filter(({ done }) => !done).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-medium tracking-[-0.03em]">New website</h3>
          <p role="status" className="text-tb-ink-muted">
            {open ? `${open} ${open === 1 ? "task" : "tasks"} left` : "All done"}
          </p>
        </div>
        <SegmentedControl aria-label="Show" value={show} onValueChange={setShow} className="w-56">
          <SegmentedControlItem value="all">All</SegmentedControlItem>
          <SegmentedControlItem value="open">Left to do</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <ul className="divide-y divide-tb-line border-y border-tb-line">
        {tasks
          .filter(({ done }) => show === "all" || !done)
          .map((task) => (
            <li key={task.title} className="flex min-h-15 items-center gap-3 py-2.5">
              <Field orientation="horizontal" className="min-w-0 flex-1">
                <Checkbox
                  checked={task.done}
                  onCheckedChange={(done) => setTasks(tasks.map((other) => (other === task ? { ...task, done } : other)))}
                />
                <FieldLabel className={`font-normal ${task.done ? "text-tb-ink-muted line-through" : ""}`}>{task.title}</FieldLabel>
              </Field>
              <Badge variant="secondary" className="max-sm:hidden">
                {task.due}
              </Badge>
              <Avatar size="sm" aria-hidden="true">
                <AvatarFallback>{task.who}</AvatarFallback>
              </Avatar>
            </li>
          ))}
      </ul>
      <form
        className="flex gap-2.5"
        onSubmit={(event) => {
          event.preventDefault();
          if (!title.trim() || tasks.some((task) => task.title === title.trim())) return;
          setTasks([...tasks, { title: title.trim(), who: "MS", due: "No date", done: false }]);
          setTitle("");
        }}
      >
        <Input aria-label="New task" placeholder="Add a task" value={title} onChange={(event) => setTitle(event.target.value)} />
        <Button type="submit">
          <PlusIcon />
          Add
        </Button>
      </form>
    </div>
  );
}
