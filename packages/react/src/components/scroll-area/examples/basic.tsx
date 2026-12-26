import { ScrollArea } from "@throwbackui/react/scroll-area";

const versions = Array.from({ length: 20 }, (_, index) => `Version 2.${20 - index}`);

export default function ScrollAreaBasic() {
  return (
    <ScrollArea className="h-72 w-full max-w-xs rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface">
      <div className="px-5 py-4">
        <h2 className="mb-2 font-medium">Releases</h2>
        <ul className="divide-y divide-tb-line">
          {versions.map((version) => (
            <li key={version} className="py-2 text-sm">
              {version}
            </li>
          ))}
        </ul>
      </div>
    </ScrollArea>
  );
}
