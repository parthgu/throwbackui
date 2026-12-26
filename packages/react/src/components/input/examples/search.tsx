import { Input } from "@throwbackui/react/input";
import { SearchIcon } from "lucide-react";

export default function InputSearch() {
  return (
    <div className="relative w-full max-w-xs">
      <SearchIcon className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-tb-ink-muted" />
      <Input type="search" aria-label="Search orders" placeholder="Search orders" className="ps-10" />
    </div>
  );
}
