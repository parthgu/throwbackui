import { Tile, TileDescription, TileMedia, TileTitle } from "@throwbackui/react/tile";

export default function TileBasic() {
  return (
    <Tile size="tall" className="max-w-52" render={<a href="#steps" />}>
      <TileMedia aria-hidden="true" className="items-end gap-1.5 bg-tb-soft px-4 pt-4">
        {["h-6", "h-10", "h-8", "h-14", "h-11", "h-16", "h-9"].map((height, day) => (
          <span key={day} className={`w-3 rounded-t-[4px] bg-tb-link/70 ${height}`} />
        ))}
      </TileMedia>
      <span>
        <TileTitle>Steps</TileTitle>
        <TileDescription>8,240 a day this week</TileDescription>
      </span>
    </Tile>
  );
}
