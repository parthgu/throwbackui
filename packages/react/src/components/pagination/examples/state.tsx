"use client";

import { useState, type MouseEvent } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@throwbackui/react/pagination";

const songs = ["Slow River", "Paper Boats", "North Window", "Tall Grass", "Evening Bus", "Salt Air", "Two Lamps", "Long Way Down", "First Frost"];
const size = 3;
const pages = Array.from({ length: Math.ceil(songs.length / size) }, (_, index) => index + 1);

export default function PaginationState() {
  const [page, setPage] = useState(1);

  /** A link without an `href` is disabled. */
  const to = (next: number) =>
    pages.includes(next)
      ? {
          href: `?page=${next}`,
          onClick(event: MouseEvent) {
            event.preventDefault();
            setPage(next);
          },
        }
      : {};

  return (
    <div className="grid w-full max-w-md gap-4">
      <ol start={(page - 1) * size + 1} className="list-decimal divide-y divide-tb-line ps-6">
        {songs.slice((page - 1) * size, page * size).map((song) => (
          <li key={song} className="py-2">
            {song}
          </li>
        ))}
      </ol>
      <Pagination aria-label="Songs">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious {...to(page - 1)} />
          </PaginationItem>
          {pages.map((number) => (
            <PaginationItem key={number}>
              <PaginationLink {...to(number)} isActive={number === page}>
                {number}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext {...to(page + 1)} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <p role="status" className="sr-only">
        Page {page} of {pages.length}
      </p>
    </div>
  );
}
