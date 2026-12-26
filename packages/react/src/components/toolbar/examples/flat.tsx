import { Card, CardContent } from "@throwbackui/react/card";
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@throwbackui/react/toolbar";
import { ArchiveIcon, ReplyIcon, Trash2Icon } from "lucide-react";

export default function ToolbarFlat() {
  return (
    <Card size="sm" className="w-full max-w-sm pt-0">
      <Toolbar variant="flat" aria-label="Message" className="w-full border-b border-tb-line p-2">
        <ToolbarButton>
          <ReplyIcon />
          Reply
        </ToolbarButton>
        <ToolbarSeparator />
        <ToolbarButton size="icon-sm" aria-label="Archive">
          <ArchiveIcon />
        </ToolbarButton>
        <ToolbarButton size="icon-sm" aria-label="Delete">
          <Trash2Icon />
        </ToolbarButton>
      </Toolbar>
      <CardContent>
        <h2 className="font-medium">Tables for Saturday</h2>
        <p className="mt-1 text-tb-ink-muted">
          Hi, we need two more tables for the market. Can you bring them before 8?
        </p>
      </CardContent>
    </Card>
  );
}
