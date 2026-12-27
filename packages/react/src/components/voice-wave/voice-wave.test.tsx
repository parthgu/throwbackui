import { createRef } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { VoiceWave } from "./voice-wave";

afterEach(cleanup);

test("is hidden from screen readers, unless it has a name", () => {
  const { container, rerender } = render(<VoiceWave active />);
  expect(container.firstElementChild!.getAttribute("aria-hidden")).toBe("true");
  rerender(<VoiceWave active aria-label="Speaking" />);
  expect(screen.getByRole("img", { name: "Speaking" }).children).toHaveLength(9);
});

test("moves by itself only without a level, and keeps the level between 0 and 1", () => {
  const { container, rerender } = render(<VoiceWave active />);
  const wave = container.firstElementChild as HTMLElement;
  expect(wave.hasAttribute("data-moving")).toBe(true);
  rerender(<VoiceWave active level={3} />);
  expect(wave.hasAttribute("data-moving")).toBe(false);
  expect(wave.style.getPropertyValue("--level")).toBe("1");
  rerender(<VoiceWave />);
  expect(wave.hasAttribute("data-moving")).toBe(false);
});

test("measures a stream, also with a ref", () => {
  vi.stubGlobal("AudioContext", class {
    createAnalyser = () => ({ frequencyBinCount: 256, getByteFrequencyData: (all: Uint8Array) => all.fill(255) });
    createMediaStreamSource = () => ({ connect() {} });
    close = async () => {};
  });
  const frames: FrameRequestCallback[] = [];
  vi.stubGlobal("requestAnimationFrame", (frame: FrameRequestCallback) => frames.push(frame));
  const ref = createRef<HTMLDivElement>();
  render(<VoiceWave ref={ref} active stream={{ getAudioTracks: () => [{}] } as unknown as MediaStream} />);
  frames[0]!(0);
  expect((ref.current!.children[0] as HTMLElement).style.getPropertyValue("--level")).toBe("1");
  cleanup();
  vi.unstubAllGlobals();
});
