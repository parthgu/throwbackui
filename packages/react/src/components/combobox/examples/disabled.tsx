"use client";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxValue,
} from "@throwbackui/react/combobox";

export default function ComboboxDisabled() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Combobox disabled defaultValue="Portugal">
        <ComboboxInput aria-label="Country" />
      </Combobox>
      <Combobox disabled defaultValue="Ines Lindqvist">
        <ComboboxTrigger aria-label="Owner">
          <ComboboxValue />
        </ComboboxTrigger>
      </Combobox>
      <Combobox disabled multiple defaultValue={["Baking"]}>
        <ComboboxChips>
          <ComboboxChip aria-label="Baking" removeLabel="Remove Baking">
            Baking
          </ComboboxChip>
          <ComboboxChipsInput aria-label="Interests" />
        </ComboboxChips>
      </Combobox>
    </div>
  );
}
