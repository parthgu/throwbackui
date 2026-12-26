"use client";

import { useState } from "react";
import { Avatar, AvatarFallback } from "@throwbackui/react/avatar";
import { Button } from "@throwbackui/react/button";
import { Skeleton } from "@throwbackui/react/skeleton";

const people = [
  { name: "Mina Sato", role: "Owner" },
  { name: "Omar Haddad", role: "Editor" },
  { name: "Ines Lindqvist", role: "Viewer" },
];

export default function SkeletonLoading() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="grid w-full max-w-xs grid-cols-[minmax(0,1fr)] gap-5">
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-4" aria-busy={loading}>
        {people.map(({ name, role }) =>
          loading ? (
            <li key={name} className="flex h-11 items-center gap-3">
              <Skeleton className="size-10 shrink-0 rounded-full" />
              <div className="grid min-w-0 flex-1 gap-1.5">
                <Skeleton className="h-4.5 w-32 max-w-full" />
                <Skeleton className="h-4 w-16" />
              </div>
            </li>
          ) : (
            <li key={name} className="flex h-11 items-center gap-3">
              <Avatar aria-hidden="true">
                <AvatarFallback>{name.replace(/(\S)\S*\s*/g, "$1")}</AvatarFallback>
              </Avatar>
              <div className="leading-snug">
                <p>{name}</p>
                <p className="text-sm text-tb-ink-muted">{role}</p>
              </div>
            </li>
          ),
        )}
      </ul>
      <p role="status" className="sr-only">
        {loading ? "Loading members" : "Members loaded"}
      </p>
      <Button variant="secondary" onClick={() => setLoading(!loading)}>
        {loading ? "Finish loading" : "Load again"}
      </Button>
    </div>
  );
}
