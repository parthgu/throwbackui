import { Separator } from "@throwbackui/react/separator";

export default function SeparatorBasic() {
  return (
    <div className="w-full max-w-sm">
      <h2 className="font-medium">Harbor Studio</h2>
      <p className="text-sm text-tb-ink-muted">Shared workspace for 12 people</p>
      <Separator className="my-4" />
      <div className="flex items-center gap-4 text-sm">
        <span>Projects</span>
        <Separator orientation="vertical" />
        <span>Files</span>
        <Separator orientation="vertical" />
        <span>Members</span>
      </div>
    </div>
  );
}
