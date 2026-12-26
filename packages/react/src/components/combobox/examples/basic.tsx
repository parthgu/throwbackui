"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@throwbackui/react/combobox";

const countries = [
  "Argentina",
  "Brazil",
  "Canada",
  "Denmark",
  "Egypt",
  "France",
  "India",
  "Japan",
  "Kenya",
  "Mexico",
  "Portugal",
  "Vietnam",
];

export default function ComboboxBasic() {
  return (
    <Combobox items={countries}>
      <ComboboxInput
        className="w-full max-w-xs"
        placeholder="Search for a country"
        aria-label="Country"
      />
      <ComboboxContent>
        <ComboboxEmpty>No countries found.</ComboboxEmpty>
        <ComboboxList>
          {(country: string) => (
            <ComboboxItem key={country} value={country}>
              {country}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
