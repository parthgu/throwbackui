import { Tile, TileDescription, TileMedia, TileTitle } from "@throwbackui/react/tile";
import { MapIcon, WifiIcon } from "lucide-react";

export default function TileSizes() {
  return (
    <div className="flex w-full max-w-52 flex-col gap-1.5">
      <Tile size="pill">
        <WifiIcon />
        Pill
      </Tile>
      <Tile>Default</Tile>
      <Tile size="tall">
        <TileMedia className="bg-tb-soft">
          <MapIcon className="size-8" />
        </TileMedia>
        <span>
          <TileTitle>Tall</TileTitle>
          <TileDescription>With media on top</TileDescription>
        </span>
      </Tile>
    </div>
  );
}
