"use client";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@throwbackui/react/combobox";

const topics = ["Baking", "Cycling", "Drawing", "Gardening", "Hiking", "Photography", "Pottery"];

export default function ComboboxMultiple() {
  const anchor = useComboboxAnchor();

  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <label htmlFor="topics" className="w-fit font-medium">
        Interests
      </label>
      <Combobox multiple items={topics} defaultValue={["Baking", "Hiking"]}>
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(chosen: string[]) => (
              <>
                {chosen.map((topic) => (
                  <ComboboxChip key={topic} aria-label={topic} removeLabel={`Remove ${topic}`}>
                    {topic}
                  </ComboboxChip>
                ))}
                <ComboboxChipsInput
                  id="topics"
                  placeholder={chosen.length ? undefined : "Pick a few"}
                />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>No interests found.</ComboboxEmpty>
          <ComboboxList>
            {(topic: string) => (
              <ComboboxItem key={topic} value={topic}>
                {topic}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
