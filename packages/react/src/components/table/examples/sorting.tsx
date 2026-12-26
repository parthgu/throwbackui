"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@throwbackui/react/table";
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from "lucide-react";

const cities = [
  { city: "Lisbon", nights: 4, price: 620 },
  { city: "Oslo", nights: 3, price: 890 },
  { city: "Bologna", nights: 6, price: 740 },
  { city: "Ghent", nights: 2, price: 310 },
];
const columns = [
  { key: "city", title: "City" },
  { key: "nights", title: "Nights" },
  { key: "price", title: "Price" },
] as const;

export default function TableSorting() {
  const [sort, setSort] = useState<{ key: (typeof columns)[number]["key"]; up: boolean }>({ key: "price", up: true });
  const rows = [...cities].sort((a, b) => {
    const order = a[sort.key] < b[sort.key] ? -1 : 1;
    return sort.up ? order : -order;
  });

  return (
    <div className="w-full max-w-lg">
      <Table aria-label="Trips">
        <TableHeader>
          <TableRow>
            {columns.map(({ key, title }) => {
              const active = sort.key === key;
              const Icon = !active ? ChevronsUpDownIcon : sort.up ? ArrowUpIcon : ArrowDownIcon;
              return (
                <TableHead
                  key={key}
                  aria-sort={active ? (sort.up ? "ascending" : "descending") : undefined}
                  className={key === "city" ? undefined : "text-end"}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    className="-mx-[15px]"
                    onClick={() => setSort({ key, up: active ? !sort.up : true })}
                  >
                    {title}
                    <Icon aria-hidden="true" />
                  </Button>
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(({ city, nights, price }) => (
            <TableRow key={city}>
              <TableCell>{city}</TableCell>
              <TableCell className="text-end tabular-nums">{nights}</TableCell>
              <TableCell className="text-end tabular-nums">${price}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
