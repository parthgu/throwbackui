"use client";

import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@throwbackui/react/command";

const labels = ["Bug", "Design", "Documentation", "Feature", "Question"];

export default function CommandChecked() {
  const [chosen, setChosen] = useState(["Design"]);

  return (
    <Command label="Labels" className="max-w-xs">
      <CommandInput placeholder="Add labels" />
      <CommandList>
        {labels.map((label) => {
          const isChosen = chosen.includes(label);
          return (
            <CommandItem
              key={label}
              data-checked={isChosen}
              onSelect={() =>
                setChosen(isChosen ? chosen.filter((other) => other !== label) : [...chosen, label])
              }
            >
              {label}
              {isChosen ? <span className="sr-only">, added</span> : null}
            </CommandItem>
          );
        })}
      </CommandList>
      <CommandEmpty>No labels found.</CommandEmpty>
    </Command>
  );
}
