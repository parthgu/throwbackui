import {
  Window,
  WindowContent,
  WindowControls,
  WindowTitle,
  WindowTitleBar,
} from "@throwbackui/react/window";

export default function WindowBasic() {
  return (
    <Window className="w-full max-w-sm">
      <WindowTitleBar>
        <WindowControls />
        <WindowTitle>
          <h2>Release notes</h2>
        </WindowTitle>
      </WindowTitleBar>
      <WindowContent className="flex flex-col gap-2">
        <h3 className="text-lg font-medium">Version 2.4</h3>
        <p className="text-tb-ink-muted">
          You can now share a folder with people outside your team, and choose when the link expires.
        </p>
      </WindowContent>
    </Window>
  );
}
