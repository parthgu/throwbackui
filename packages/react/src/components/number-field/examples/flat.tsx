import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@throwbackui/react/number-field";

const items = [
  { name: "Notebook", count: 3 },
  { name: "Pencil", count: 12 },
];

export default function NumberFieldFlat() {
  return (
    <ul className="w-full max-w-xs divide-y divide-tb-line">
      {items.map(({ name, count }) => (
        <li key={name} className="flex items-center justify-between gap-4 py-3">
          {name}
          <NumberField defaultValue={count} min={0} className="w-36">
            <NumberFieldGroup>
              <NumberFieldDecrement variant="outline" />
              <NumberFieldInput aria-label={`Number of ${name.toLowerCase()}s`} />
              <NumberFieldIncrement variant="outline" />
            </NumberFieldGroup>
          </NumberField>
        </li>
      ))}
    </ul>
  );
}
