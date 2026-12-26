import { Tile } from "@throwbackui/react/tile";
import { DownloadIcon, PrinterIcon } from "lucide-react";

export default function TileDisabled() {
  return (
    <div className="grid w-full max-w-xs grid-cols-2 gap-1.5">
      <Tile size="pill" disabled>
        <PrinterIcon />
        Print
      </Tile>
      <Tile size="pill" disabled render={<a href="#download" />}>
        <DownloadIcon />
        Download
      </Tile>
    </div>
  );
}
