import { Button } from "@throwbackui/react/button";
import { Popover, PopoverContent, PopoverTrigger } from "@throwbackui/react/popover";

const positions = [
  { side: "top", align: "center", label: "Top" },
  { side: "bottom", align: "start", label: "Bottom, start" },
  { side: "bottom", align: "end", label: "Bottom, end" },
  { side: "inline-end", align: "center", label: "End side" },
] as const;

export default function PopoverPositions() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {positions.map(({ side, align, label }) => (
        <Popover key={label}>
          <PopoverTrigger render={<Button variant="secondary" />}>{label}</PopoverTrigger>
          <PopoverContent side={side} align={align} aria-label={label} className="w-52 text-sm">
            It moves to another side when there is no room here.
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
