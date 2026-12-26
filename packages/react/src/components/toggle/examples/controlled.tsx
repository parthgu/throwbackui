"use client";

import { useState } from "react";
import { Toggle } from "@throwbackui/react/toggle";
import { Volume2Icon, VolumeXIcon } from "lucide-react";

export default function ToggleControlled() {
  const [muted, setMuted] = useState(false);

  return (
    <div className="flex items-center gap-3">
      <Toggle variant="outline" pressed={muted} onPressedChange={setMuted}>
        {muted ? <VolumeXIcon /> : <Volume2Icon />}
        Mute
      </Toggle>
      <p role="status" className="text-sm text-tb-ink-muted">
        {muted ? "Sound is off" : "Sound is on"}
      </p>
    </div>
  );
}
