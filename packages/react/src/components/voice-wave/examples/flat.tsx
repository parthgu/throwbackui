import { Badge } from "@throwbackui/react/badge";
import { VoiceWave } from "@throwbackui/react/voice-wave";

export default function VoiceWaveFlat() {
  return (
    <ul className="flex w-full max-w-xs flex-col divide-y divide-tb-line">
      <li className="flex min-h-12 items-center gap-3">
        <span className="flex-1 font-medium">Amara Osei</span>
        <Badge>Speaking</Badge>
        <VoiceWave variant="flat" active bars={5} className="h-5" />
      </li>
      <li className="flex min-h-12 items-center gap-3">
        <span className="flex-1 font-medium">Jonas Weber</span>
        <Badge variant="secondary">Muted</Badge>
        <VoiceWave variant="flat" bars={5} className="h-5" />
      </li>
    </ul>
  );
}
