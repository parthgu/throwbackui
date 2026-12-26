"use client";

import { Button } from "@throwbackui/react/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@throwbackui/react/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@throwbackui/react/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@throwbackui/react/table";
import { EllipsisIcon } from "lucide-react";

const members = [
  { name: "Mina Sato", role: "Owner" },
  { name: "Omar Haddad", role: "Editor" },
  { name: "Lucía Ortega", role: "Viewer" },
];

export default function TableInCard() {
  return (
    <Card className="w-full max-w-lg gap-3 pb-1">
      <CardHeader>
        <CardTitle>
          <h2 id="members">Members</h2>
        </CardTitle>
        <CardDescription>People who can open this project.</CardDescription>
      </CardHeader>
      <Table variant="plain" aria-labelledby="members">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map(({ name, role }) => (
            <TableRow key={name}>
              <TableCell>{name}</TableCell>
              <TableCell className="text-tb-ink-muted">{role}</TableCell>
              <TableCell className="text-end">
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button variant="ghost" size="icon-sm" className="-me-2" aria-label={`Actions for ${name}`} />
                    }
                  >
                    <EllipsisIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Change role</DropdownMenuItem>
                    <DropdownMenuItem variant="destructive">Remove</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
