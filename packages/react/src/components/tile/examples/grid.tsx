import { Tile, TileDescription, TileMedia, TileTitle } from "@throwbackui/react/tile";
import { CameraIcon, CarIcon, LockIcon, MoonIcon } from "lucide-react";

export default function TileGrid() {
  return (
    <div className="tb-dots grid w-full max-w-md grid-cols-2 gap-1.5 rounded-[40px] border border-tb-line p-4">
      <Tile size="tall" className="row-span-3">
        <TileMedia aria-hidden="true" className="bg-tb-soft">
          <svg viewBox="0 0 120 80" fill="none" strokeWidth="6" strokeLinecap="round" className="size-24">
            <path d="M18 66a44 44 0 1 1 84 0" className="stroke-tb-surface" />
            <path d="M18 66a44 44 0 0 1 62-57" className="stroke-tb-link" />
          </svg>
        </TileMedia>
        <span>
          <TileTitle>Heating</TileTitle>
          <TileDescription>20° until ten</TileDescription>
        </span>
      </Tile>
      <Tile size="pill">
        <LockIcon />
        Doors
      </Tile>
      <Tile size="pill">
        <CarIcon />
        Garage
      </Tile>
      <Tile size="pill">
        <CameraIcon />
        Cameras
      </Tile>
      <Tile>Kitchen</Tile>
      <Tile>Living room</Tile>
      <Tile variant="primary" size="pill" className="col-span-2 justify-center">
        <MoonIcon />
        Good night
      </Tile>
    </div>
  );
}
