"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import { VoiceWave } from "@throwbackui/react/voice-wave";

export default function VoiceWaveBasic() {
  const [speaking, setSpeaking] = useState(true);

  return (
    <div className="flex flex-col items-center gap-4">
      <VoiceWave active={speaking} bars={15} className="h-16" />
      <p role="status" className="text-tb-ink-muted">
        {speaking ? "The assistant is speaking" : "Paused"}
      </p>
      <Button variant="secondary" onClick={() => setSpeaking(!speaking)}>
        {speaking ? "Pause" : "Continue"}
      </Button>
    </div>
  );
}
