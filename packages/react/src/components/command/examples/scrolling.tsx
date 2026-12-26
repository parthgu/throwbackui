"use client";

import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@throwbackui/react/command";

const cities = {
  Africa: ["Accra", "Cairo", "Cape Town", "Lagos", "Nairobi"],
  Americas: ["Bogotá", "Lima", "Mexico City", "Montréal", "São Paulo"],
  Asia: ["Bangkok", "Kyoto", "Manila", "Mumbai", "Seoul"],
  Europe: ["Athens", "Kraków", "Lisbon", "Malmö", "Zürich"],
};

export default function CommandScrolling() {
  const [city, setCity] = useState("Lisbon");

  return (
    <Command label="City" className="max-w-xs">
      <CommandInput placeholder="Search for a city" />
      <CommandList className="max-h-64">
        {Object.entries(cities).map(([region, names]) => (
          <CommandGroup key={region} heading={region}>
            {names.map((name) => (
              <CommandItem key={name} data-checked={name === city} onSelect={setCity}>
                {name}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
      <CommandEmpty>No cities found.</CommandEmpty>
    </Command>
  );
}
