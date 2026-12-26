import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@throwbackui/react/select";

const sizes = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
];

export default function SelectBasic() {
  return (
    <Select items={sizes} defaultValue="medium">
      <SelectTrigger aria-label="Text size" className="w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {sizes.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
