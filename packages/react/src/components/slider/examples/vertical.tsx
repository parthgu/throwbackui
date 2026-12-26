import { Slider } from "@throwbackui/react/slider";

const bands = [
  { name: "Bass", value: 70 },
  { name: "Middle", value: 45 },
  { name: "Treble", value: 55 },
];

export default function SliderVertical() {
  return (
    <div className="flex gap-6">
      {bands.map(({ name, value }) => (
        <div key={name} className="flex w-14 flex-col items-center gap-3">
          <Slider orientation="vertical" aria-label={name} defaultValue={value} className="h-40" />
          <span aria-hidden="true" className="text-sm text-tb-ink-muted">
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}
