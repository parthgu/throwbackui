"use client";

import * as React from "react";
import { cn } from "cn";

/** The height of each bar at full volume. The middle is the highest, and neighbors differ. */
const shape = (index: number, count: number) =>
  Math.cos(((index + 0.5) / count - 0.5) * 2.4) * (index % 2 === count % 2 ? 0.7 : 1);

/**
 * Bars that move with a voice. Pass a `stream` or a `level`, or neither for a wave that moves by
 * itself.
 */
function VoiceWave({
  className,
  active = false,
  stream,
  level,
  bars = 9,
  variant = "default",
  style,
  "aria-label": label,
  ref,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** Whether someone is speaking or the app is listening. The bars are gray dots otherwise. */
  active?: boolean;
  /** The sound to show, such as the microphone. The component measures it. */
  stream?: MediaStream | null;
  /** The volume from 0 to 1, if you measure it yourself. */
  level?: number;
  /** How many bars there are. */
  bars?: number;
  /** Default has glossy bars. Flat is for small sizes and dense screens. */
  variant?: "default" | "flat";
}) {
  const root = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => root.current!);

  React.useEffect(() => {
    if (!active || !stream?.getAudioTracks().length) return;
    const wave = root.current!;
    const context = new AudioContext();
    const analyser = context.createAnalyser();
    analyser.fftSize = 512;
    context.createMediaStreamSource(stream).connect(analyser);
    const volumes = new Uint8Array(analyser.frequencyBinCount);
    let frame = requestAnimationFrame(function draw() {
      analyser.getByteFrequencyData(volumes);
      const middle = (wave.children.length - 1) / 2;
      [...wave.children].forEach((bar, index) => {
        // Low tones are in the middle and high ones at the ends, up to 3 kHz, where speech is.
        const tone = 2 + Math.round((Math.abs(index - middle) / (middle || 1)) * 28);
        (bar as HTMLElement).style.setProperty("--level", `${volumes[tone]! / 255}`);
      });
      frame = requestAnimationFrame(draw);
    });
    return () => {
      cancelAnimationFrame(frame);
      void context.close();
      for (const bar of wave.children) (bar as HTMLElement).style.removeProperty("--level");
    };
  }, [active, stream, bars]);

  return (
    <div
      ref={root}
      data-slot="voice-wave"
      data-active={active ? "" : undefined}
      data-variant={variant}
      data-moving={active && !stream && level === undefined ? "" : undefined}
      {...(label || props["aria-labelledby"] ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      className={cn("group/voice-wave flex h-10 w-fit items-center gap-[3px]", className)}
      style={{ "--level": Math.min(1, Math.max(0, level ?? 0)), ...style } as React.CSSProperties}
      {...props}
    >
      {Array.from({ length: bars }, (_, index) => (
        <span
          key={index}
          className={cn(
            "relative isolate h-[calc(var(--level)*var(--tb-peak)*100%)] min-h-2 w-2 rounded-full bg-tb-edge-strong transition-[height] duration-100 motion-reduce:transition-none forced-colors:bg-[GrayText]",
            "group-data-[variant=default]/voice-wave:group-data-active/voice-wave:tb-gel [--tb-elevation:0_0_transparent] before:inset-x-px! before:top-px! before:h-[min(45%,0.75rem)]!",
            "group-data-[variant=flat]/voice-wave:min-h-1 group-data-[variant=flat]/voice-wave:w-1 group-data-[variant=flat]/voice-wave:group-data-active/voice-wave:bg-tb-link forced-colors:group-data-active/voice-wave:bg-[Highlight]!",
            "group-data-moving/voice-wave:animate-[tb-wave_1.1s_ease-in-out_infinite]",
            // The bars stand still at their full height instead.
            "motion-reduce:group-data-active/voice-wave:h-[calc(var(--tb-peak)*100%)] motion-reduce:group-data-active/voice-wave:animate-none",
          )}
          style={
            {
              "--tb-peak": shape(index, bars).toFixed(2),
              animationDelay: `${((index * 7) % bars) * -0.17}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export { VoiceWave };
