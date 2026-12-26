"use client";

import { useState } from "react";
import { Slider } from "@throwbackui/react/slider";
import { VoiceWave } from "@throwbackui/react/voice-wave";

export default function VoiceWaveLevel() {
  const [volume, setVolume] = useState(60);

  return (
    <div className="flex w-full max-w-60 flex-col items-center gap-6">
      <VoiceWave active level={volume / 100} aria-label={`Volume: ${volume}%`} className="h-16" />
      <Slider aria-label="Volume" value={volume} onValueChange={(value) => setVolume(value as number)} />
    </div>
  );
}
