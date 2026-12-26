"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import { Checkbox } from "@throwbackui/react/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@throwbackui/react/table";

const files = [
  { name: "Floor plan.pdf", size: "2.4 MB", changed: "Today" },
  { name: "Budget 2027.xlsx", size: "48 KB", changed: "Yesterday" },
  { name: "Kitchen photos.zip", size: "112 MB", changed: "12 December" },
  { name: "Contract.docx", size: "86 KB", changed: "3 December" },
];

export default function TableSelection() {
  const [selected, setSelected] = useState(["Budget 2027.xlsx"]);

  return (
    <div className="grid w-full gap-3">
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
        <p role="status" className="text-sm text-tb-ink-muted">
          {selected.length} of {files.length} selected
        </p>
        <Button variant="secondary" size="sm" disabled={!selected.length}>
          Download
        </Button>
      </div>
      <Table aria-label="Files">
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox
                aria-label="Select all files"
                checked={selected.length === files.length}
                indeterminate={selected.length > 0 && selected.length < files.length}
                onCheckedChange={(checked) => setSelected(checked ? files.map(({ name }) => name) : [])}
              />
            </TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Changed</TableHead>
            <TableHead className="text-end">Size</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {files.map(({ name, size, changed }) => {
            const isSelected = selected.includes(name);
            return (
              <TableRow key={name} data-state={isSelected ? "selected" : undefined}>
                <TableCell>
                  <Checkbox
                    aria-label={`Select ${name}`}
                    checked={isSelected}
                    onCheckedChange={(checked) =>
                      setSelected(checked ? [...selected, name] : selected.filter((other) => other !== name))
                    }
                  />
                </TableCell>
                <TableCell>{name}</TableCell>
                <TableCell>{changed}</TableCell>
                <TableCell className="text-end tabular-nums">{size}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
