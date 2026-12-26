import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@throwbackui/react/select";

const orders = { newest: "Newest first", oldest: "Oldest first", name: "By name" };

export default function SelectSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {(["default", "sm"] as const).map((size) => (
        <Select key={size} items={orders} defaultValue="newest">
          <SelectTrigger size={size} aria-label={`Sort order, ${size}`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(orders).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ))}
    </div>
  );
}
