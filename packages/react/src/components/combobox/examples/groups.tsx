"use client";

import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
} from "@throwbackui/react/combobox";

const departments = [
  { name: "Product", items: ["Design", "Engineering", "Research"] },
  { name: "Business", items: ["Finance", "Marketing", "Sales"] },
  { name: "People", items: ["Hiring", "Office", "Training"] },
];

export default function ComboboxGroups() {
  return (
    <Combobox items={departments}>
      <ComboboxInput
        className="w-full max-w-xs"
        placeholder="Search for a department"
        aria-label="Department"
      />
      <ComboboxContent>
        <ComboboxEmpty>No departments found.</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof departments)[number]) => (
            <ComboboxGroup key={group.name} items={group.items}>
              <ComboboxLabel>{group.name}</ComboboxLabel>
              <ComboboxCollection>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
