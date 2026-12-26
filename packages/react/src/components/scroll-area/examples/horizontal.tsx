import { ScrollArea, ScrollBar } from "@throwbackui/react/scroll-area";

const days = [
  ["Mon", "8°", "Rain"],
  ["Tue", "9°", "Cloudy"],
  ["Wed", "11°", "Sunny"],
  ["Thu", "12°", "Sunny"],
  ["Fri", "10°", "Windy"],
  ["Sat", "7°", "Rain"],
  ["Sun", "6°", "Snow"],
];

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea className="w-full max-w-sm rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface">
      <ul className="flex w-max gap-3 p-4 pb-6">
        {days.map(([day, temperature, weather]) => (
          <li key={day} className="w-24 rounded-(--tb-radius-field) bg-tb-sunken px-3 py-2.5">
            <p className="text-sm text-tb-ink-muted">{day}</p>
            <p className="text-lg font-medium">{temperature}</p>
            <p className="text-sm">{weather}</p>
          </li>
        ))}
      </ul>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
