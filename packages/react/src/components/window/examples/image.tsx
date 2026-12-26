import { Window, WindowControls, WindowFooter, WindowTitle, WindowTitleBar } from "@throwbackui/react/window";

export default function WindowImage() {
  return (
    <Window className="w-full max-w-sm">
      <WindowTitleBar>
        <WindowControls />
        <WindowTitle>Visitors</WindowTitle>
      </WindowTitleBar>
      <svg
        role="img"
        aria-label="Visitors rose from 200 in March to 460 in August."
        viewBox="0 0 320 160"
        className="w-full bg-tb-soft"
      >
        <path d="M0 126 64 112 128 118 192 78 256 66 320 34V160H0Z" className="fill-tb-soft-hover" />
        <path d="M0 126 64 112 128 118 192 78 256 66 320 34" className="fill-none stroke-tb-link" strokeWidth="2.5" />
      </svg>
      <WindowFooter>March to August</WindowFooter>
    </Window>
  );
}
