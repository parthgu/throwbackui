import { Select, SelectTrigger, SelectValue } from "@throwbackui/react/select";

export default function SelectDisabled() {
  return (
    <Select items={{ eu: "Europe" }} defaultValue="eu" disabled>
      <SelectTrigger aria-label="Region" className="w-48">
        <SelectValue />
      </SelectTrigger>
    </Select>
  );
}
