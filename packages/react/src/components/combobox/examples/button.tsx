"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@throwbackui/react/combobox";

const people = [
  { value: "ines", label: "Ines Lindqvist", role: "Designer" },
  { value: "jonas", label: "Jonas Weber", role: "Engineer" },
  { value: "mira", label: "Mira Santos", role: "Researcher" },
  { value: "tomas", label: "Tomas Nowak", role: "Engineer" },
  { value: "yuki", label: "Yuki Mori", role: "Writer" },
];

export default function ComboboxButton() {
  return (
    <Combobox items={people}>
      <ComboboxTrigger aria-label="Owner" className="max-w-xs">
        <ComboboxValue placeholder="Pick an owner" />
      </ComboboxTrigger>
      <ComboboxContent aria-label="Owner">
        <ComboboxInput showTrigger={false} placeholder="Search for a person" aria-label="Search" />
        <ComboboxEmpty>Nobody found.</ComboboxEmpty>
        <ComboboxList>
          {(person: (typeof people)[number]) => (
            <ComboboxItem key={person.value} value={person}>
              <span className="min-w-0 flex-1">{person.label}</span>
              <span className="text-sm text-tb-ink-muted">{person.role}</span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
