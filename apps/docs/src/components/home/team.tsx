"use client";

import { useRef, useState, type Ref } from "react";
import { flushSync } from "react-dom";
import { Form } from "@base-ui/react/form";
import { Avatar, AvatarFallback } from "@throwbackui/react/avatar";
import { Badge } from "@throwbackui/react/badge";
import { Button } from "@throwbackui/react/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@throwbackui/react/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@throwbackui/react/dropdown-menu";
import { Field, FieldError, FieldLabel } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";
import { toast } from "@throwbackui/react/toast";
import { EllipsisIcon } from "lucide-react";

const roles = ["Owner", "Editor", "Viewer"];
const start = [
  { name: "Mina Sato", email: "mina@example.com", role: "Owner" },
  { name: "Omar Haddad", email: "omar@example.com", role: "Editor" },
  { name: "Lucía Ortega", email: "lucia@example.com", role: "Viewer" },
];

export function Team() {
  const [people, setPeople] = useState(start);
  const invite = useRef<HTMLButtonElement>(null);

  const change = (email: string, role: string) =>
    setPeople(people.map((person) => (person.email === email ? { ...person, role } : person)));

  function remove(email: string) {
    flushSync(() => setPeople(people.filter((person) => person.email !== email)));
    // The button that opened the menu is gone, so focus needs a new place.
    invite.current?.focus();
    const id = toast.add({
      title: `${people.find((person) => person.email === email)!.name} was removed`,
      actionProps: {
        children: "Undo",
        onClick() {
          setPeople(people);
          toast.close(id);
        },
      },
    });
  }

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <ul className="flex flex-col gap-4">
        {people.map(({ name, email, role }) => (
          <li key={email} className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>{name.replace(/(\S)\S*\s*/g, "$1")}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{name}</p>
              <p className="truncate text-sm text-tb-ink-muted">{email}</p>
            </div>
            <Badge variant={role === "Owner" ? "default" : "secondary"}>{role}</Badge>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="ghost" size="icon-sm" aria-label={`Options for ${name}`} />}
              >
                <EllipsisIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuRadioGroup value={role} onValueChange={(next) => change(email, next)}>
                  {roles.map((option) => (
                    <DropdownMenuRadioItem key={option} value={option}>
                      {option}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onClick={() => remove(email)}>
                  Remove
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
        ))}
      </ul>
      <Invite
        ref={invite}
        taken={people.map(({ email }) => email)}
        onInvite={(email) => setPeople([...people, { name: email.split("@")[0]!, email, role: "Viewer" }])}
      />
    </div>
  );
}

function Invite({
  ref,
  taken,
  onInvite,
}: {
  ref: Ref<HTMLButtonElement>;
  taken: string[];
  onInvite: (email: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger ref={ref} render={<Button variant="secondary" className="self-start" />}>
        Invite someone
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite someone</DialogTitle>
          <DialogDescription>They will join as a viewer. You can change their role later.</DialogDescription>
        </DialogHeader>
        <Form
          className="flex flex-col gap-5"
          onFormSubmit={({ email }) => {
            onInvite(String(email));
            setOpen(false);
          }}
        >
          <Field
            name="email"
            validate={(value) => (taken.includes(String(value)) ? "This person is already on the team." : null)}
          >
            <FieldLabel>Email</FieldLabel>
            <Input required type="email" placeholder="sam@example.com" autoComplete="off" />
            <FieldError match="valueMissing">Enter an email address.</FieldError>
            <FieldError match="typeMismatch">Enter a valid email address.</FieldError>
            <FieldError match="customError" />
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
            <Button type="submit">Invite</Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
