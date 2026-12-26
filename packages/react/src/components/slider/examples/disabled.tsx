import { Slider } from "@throwbackui/react/slider";

export default function SliderDisabled() {
  return <Slider aria-label="Brightness" defaultValue={40} disabled className="max-w-xs" />;
}
