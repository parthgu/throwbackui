import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@throwbackui/react/select";

const people = [
  { value: "maya", label: "Maya Okafor" },
  { value: "jonas", label: "Jonas Lind" },
];
const teams = [
  { value: "design", label: "Design" },
  { value: "support", label: "Support" },
  { value: "billing", label: "Billing, not taking requests", disabled: true },
];

export default function SelectGroups() {
  return (
    <Select items={[...people, ...teams]}>
      <SelectTrigger aria-label="Assign to" className="w-60">
        <SelectValue placeholder="Assign to" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>People</SelectLabel>
          {people.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Teams</SelectLabel>
          {teams.map(({ value, label, disabled }) => (
            <SelectItem key={value} value={value} disabled={disabled}>
              {label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
