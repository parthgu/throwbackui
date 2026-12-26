import { ScrollArea, ScrollBar } from "@throwbackui/react/scroll-area";
import {
  Window,
  WindowControls,
  WindowTitle,
  WindowTitleBar,
} from "@throwbackui/react/window";

const log = Array.from({ length: 24 }, (_, index) => {
  const second = String(index * 2).padStart(2, "0");
  return `09:14:${second}  Copied photos/2026/december/IMG_${4100 + index}.jpg to the backup disk`;
});

export default function ScrollAreaInWindow() {
  return (
    <Window className="w-full max-w-md">
      <WindowTitleBar>
        <WindowControls />
        <WindowTitle>
          <h2>Backup log</h2>
        </WindowTitle>
      </WindowTitleBar>
      <ScrollArea className="h-64 rounded-b-[calc(var(--tb-radius-tile)-1px)]">
        <pre className="w-max p-4 pe-6 pb-6 text-sm leading-relaxed">{log.join("\n")}</pre>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </Window>
  );
}
