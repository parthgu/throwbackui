"use client";

import { useState } from "react";
import { Tile } from "@throwbackui/react/tile";
import { BellIcon, BellOffIcon, BookOpenIcon, HardDriveIcon } from "lucide-react";

export default function TileElements() {
  const [muted, setMuted] = useState(false);

  return (
    <div className="grid w-full max-w-lg gap-1.5 sm:grid-cols-3">
      <Tile size="pill" onClick={() => setMuted(!muted)}>
        {muted ? <BellOffIcon /> : <BellIcon />}
        {muted ? "Unmute" : "Mute"}
      </Tile>
      <Tile size="pill" render={<a href="#guide" />}>
        <BookOpenIcon />
        User guide
      </Tile>
      <Tile size="pill" render={<div />}>
        <HardDriveIcon />
        12 GB free
      </Tile>
    </div>
  );
}
