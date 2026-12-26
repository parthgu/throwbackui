import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@throwbackui/react/pagination";

export default function PaginationCompact() {
  return (
    <div className="flex w-full max-w-lg flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-tb-ink-muted">Orders 1–20 of 148</p>
      <Pagination className="mx-0 w-auto" aria-label="Orders">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious text="Newer" aria-label="Newer orders" />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="?page=2" text="Older" aria-label="Older orders" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
