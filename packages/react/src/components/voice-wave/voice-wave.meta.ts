import type { ComponentMeta } from "../../meta";

export default {
  title: "Voice Wave",
  group: "AI",
  description: "Bars that move with a voice, for speech input, voice assistants and calls.",
  use: [
    "To show that the app is listening, with the `stream` of the microphone.",
    "To show that a voice assistant is speaking. Pass its audio as a `stream`, or leave it out for a wave that moves by itself.",
    "To show who is speaking in a call, with the flat variant next to each name.",
  ],
  avoid: [
    "For loading or thinking, use Spinner or Reasoning.",
    "For the progress of a recording or a file, use Progress or Slider.",
    "Don't use it as the only sign that the microphone is on. Say it in text too.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "Without a `stream` or a `level`, the wave moves by itself." },
    { name: "microphone", title: "Microphone", description: "Pass the `stream` from `getUserMedia`. Your app asks for the microphone and turns it off." },
    { name: "level", title: "Your own volume", description: "Pass a `level` from 0 to 1 if you measure the sound yourself." },
    { name: "flat", title: "Flat", description: "Thin bars without gloss, for lists and other dense screens." },
  ],
  customize: [
    { text: "The height is a class, and `bars` sets the width.", code: `<VoiceWave active bars={31} className="h-24" />` },
    { text: "Change the color of the bars with the same tokens as the main button.", code: `:root {\n  --tb-gel-top: #f3e8ff;\n  --tb-gel-mid: #d8b4fe;\n  --tb-gel-low: #b57bf5;\n  --tb-gel-end: #d9b8fb;\n  --tb-gel-edge: #6b21a8;\n}` },
    { text: "The `stream` can also be the audio of a WebRTC call. For an `<audio>` element, measure the volume with the Web Audio API and pass a `level`, because Safari can't turn the element into a stream." },
  ],
  accessibility: [
    "The bars are hidden from screen readers, because they say little on their own. Put a text such as \"Listening\" next to them, in an element with `role=\"status\"`.",
    "With an `aria-label` it is an image with that name.",
    "With reduced motion, the bars stand still at their full height while it is active.",
    "The bars are gray dots when it isn't active, so the difference doesn't depend on color.",
  ],
  related: ["prompt-input", "spinner", "progress", "agent-cursor"],
} satisfies ComponentMeta;
