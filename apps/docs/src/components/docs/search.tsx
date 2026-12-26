"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { Button } from "@throwbackui/react/button";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@throwbackui/react/dialog";
import { SearchIcon, XIcon } from "lucide-react";
import { useRouter } from "next/navigation";

type Entry = { title: string; url: string; section: string; description: string; words: string };

/** Pages with every word in them. A match in the title counts most. */
function find(entries: Entry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return entries;
  const rank = ({ title, description, section, words: hidden }: Entry) => {
    const [name, shown] = [title.toLowerCase(), `${title} ${section} ${description}`.toLowerCase()];
    if (name.startsWith(words.join(" "))) return 4;
    if (words.every((word) => name.includes(word))) return 3;
    if (words.every((word) => shown.includes(word))) return 2;
    return words.every((word) => `${shown} ${hidden.toLowerCase()}`.includes(word)) ? 1 : 0;
  };
  return entries
    .map((entry) => ({ entry, rank: rank(entry) }))
    .filter((found) => found.rank)
    .sort((a, b) => b.rank - a.rank)
    .map(({ entry }) => entry);
}

export function Search() {
  const router = useRouter();
  const box = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const wanted = useDeferredValue(query);
  const found = useMemo(() => find(entries, wanted), [entries, wanted]);

  useEffect(() => {
    if (open) void import("@/generated/search.json").then((loaded) => setEntries(loaded.default));
  }, [open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      setOpen((now) => !now);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  function go(url: string) {
    setOpen(false);
    router.push(url);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen} onOpenChangeComplete={(now) => now || setQuery("")}>
      <DialogTrigger render={<Button variant="outline" size="sm" className="max-md:size-10 max-md:p-0" />}>
        <SearchIcon />
        <span className="max-md:sr-only">Search</span>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        // Also on a phone, where a dialog leaves the keyboard closed.
        initialFocus={box}
        // Hangs from the top, so it stays put while the list gets shorter.
        className="max-h-[min(36rem,90cqh)] max-w-xl gap-0 self-start overflow-hidden p-0 sm:mt-[8cqh]"
      >
        <DialogTitle className="sr-only">Search the docs</DialogTitle>
        <Autocomplete.Root
          inline
          open
          items={found}
          filter={null}
          autoHighlight="always"
          keepHighlight
          value={query}
          onValueChange={(value, { reason }) => reason === "item-press" || setQuery(value)}
          itemToStringValue={(entry: Entry) => entry.title}
        >
          <div className="flex items-center gap-3 border-b border-tb-line px-5">
            <SearchIcon aria-hidden="true" className="size-4.5 shrink-0 text-tb-ink-muted" />
            <Autocomplete.Input
              ref={box}
              aria-label="Search the docs"
              placeholder="Search the docs"
              className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-tb-ink-muted placeholder:opacity-100"
            />
            <DialogClose render={<Button variant="ghost" size="icon-sm" aria-label="Close" className="-mr-2 sm:hidden" />}>
              <XIcon />
            </DialogClose>
          </div>
          <Autocomplete.Empty className="px-5 py-8 text-center text-tb-ink-muted empty:hidden">
            {entries.length ? "Nothing found. Try another word." : null}
          </Autocomplete.Empty>
          <Autocomplete.List className="min-h-0 overflow-y-auto overscroll-contain scroll-py-[5px] p-[5px] outline-none empty:hidden">
            {(entry: Entry) => (
              <Autocomplete.Item
                key={entry.url}
                value={entry}
                onClick={() => go(entry.url)}
                className="flex cursor-pointer flex-col rounded-[calc(var(--tb-radius-tile)-6px)] px-3.5 py-2 outline-none data-highlighted:bg-tb-track forced-colors:data-highlighted:bg-[Highlight] forced-colors:data-highlighted:text-[HighlightText] forced-colors:data-highlighted:forced-color-adjust-none"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-medium">{entry.title}</span>
                  <span className="shrink-0 text-sm text-tb-ink-muted forced-colors:in-data-highlighted:text-inherit">{entry.section}</span>
                </span>
                <span className="truncate text-sm text-tb-ink-muted forced-colors:in-data-highlighted:text-inherit">{entry.description}</span>
              </Autocomplete.Item>
            )}
          </Autocomplete.List>
        </Autocomplete.Root>
      </DialogContent>
    </Dialog>
  );
}
