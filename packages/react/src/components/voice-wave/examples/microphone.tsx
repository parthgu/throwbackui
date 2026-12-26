"use client";

import { useEffect, useState } from "react";
import { Button } from "@throwbackui/react/button";
import { VoiceWave } from "@throwbackui/react/voice-wave";

export default function VoiceWaveMicrophone() {
  const [stream, setStream] = useState<MediaStream>();
  const [error, setError] = useState(false);

  // Turns the microphone off, also when the component disappears.
  useEffect(() => () => stream?.getTracks().forEach((track) => track.stop()), [stream]);

  async function listen() {
    setError(false);
    try {
      setStream(await navigator.mediaDevices.getUserMedia({ audio: true }));
    } catch {
      setError(true);
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <VoiceWave active={!!stream} stream={stream} bars={21} className="h-16" />
      <p role="status" className="text-center text-tb-ink-muted">
        {stream ? "Listening" : error ? "The microphone is blocked. Allow it in your browser." : "The microphone is off"}
      </p>
      <Button
        variant={stream ? "secondary" : "default"}
        onClick={() => (stream ? setStream(undefined) : void listen())}
      >
        {stream ? "Stop" : "Start talking"}
      </Button>
    </div>
  );
}
