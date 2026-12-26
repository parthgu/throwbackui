import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@throwbackui/react/select";

const zones = {
  "Pacific/Honolulu": "Honolulu",
  "America/Anchorage": "Anchorage",
  "America/Los_Angeles": "Los Angeles, San Francisco, Seattle, Vancouver and Tijuana",
  "America/Denver": "Denver",
  "America/Chicago": "Chicago",
  "America/New_York": "New York",
  "America/Halifax": "Halifax",
  "America/Sao_Paulo": "São Paulo",
  "Atlantic/Azores": "Azores",
  "Europe/London": "London",
  "Europe/Paris": "Paris",
  "Africa/Cairo": "Cairo",
  "Africa/Nairobi": "Nairobi",
  "Asia/Dubai": "Dubai",
  "Asia/Karachi": "Karachi",
  "Asia/Kolkata": "Kolkata",
  "Asia/Dhaka": "Dhaka",
  "Asia/Bangkok": "Bangkok",
  "Asia/Singapore": "Singapore",
  "Asia/Tokyo": "Tokyo",
  "Australia/Sydney": "Sydney",
  "Pacific/Auckland": "Auckland",
};

export default function SelectLong() {
  return (
    <Select items={zones} defaultValue="America/Los_Angeles">
      <SelectTrigger aria-label="Time zone" className="w-60">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(zones).map(([zone, cities]) => (
          <SelectItem key={zone} value={zone}>
            {cities}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
