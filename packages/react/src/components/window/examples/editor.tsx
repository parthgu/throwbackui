"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import { Textarea } from "@throwbackui/react/textarea";
import { ToggleGroup, ToggleGroupItem } from "@throwbackui/react/toggle-group";
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@throwbackui/react/toolbar";
import {
  Window,
  WindowAction,
  WindowControls,
  WindowFooter,
  WindowTitle,
  WindowTitleBar,
} from "@throwbackui/react/window";
import { BoldIcon, ItalicIcon, LinkIcon, ShareIcon } from "lucide-react";

export default function WindowEditor() {
  const [style, setStyle] = useState<string[]>([]);
  const [text, setText] = useState("Order flour and yeast before Friday. The oven is serviced on Monday morning.");

  return (
    <Window className="w-full max-w-lg">
      <WindowTitleBar>
        <WindowControls />
        <WindowTitle>Bakery notes</WindowTitle>
        <WindowAction>
          <Button variant="ghost" size="icon-sm" aria-label="Share">
            <ShareIcon />
          </Button>
        </WindowAction>
      </WindowTitleBar>
      <Toolbar
        variant="flat"
        aria-label="Text formatting"
        className="w-full border-b border-tb-line px-2.5 py-1.5"
      >
        <ToggleGroup multiple size="sm" spacing={1} value={style} onValueChange={setStyle} aria-label="Text style">
          <ToggleGroupItem value="bold" aria-label="Bold">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <ItalicIcon />
          </ToggleGroupItem>
        </ToggleGroup>
        <ToolbarSeparator />
        <ToolbarButton size="icon-sm" aria-label="Add a link">
          <LinkIcon />
        </ToolbarButton>
      </Toolbar>
      <Textarea
        aria-label="Note"
        rows={5}
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="resize-none rounded-none border-0 px-6 py-5 focus-visible:-outline-offset-4"
        style={{
          fontWeight: style.includes("bold") ? 500 : undefined,
          fontStyle: style.includes("italic") ? "italic" : undefined,
        }}
      />
      <WindowFooter>{text.split(/\s+/).filter(Boolean).length} words</WindowFooter>
    </Window>
  );
}
