import { Badge } from "@throwbackui/react/badge";
import { ArrowUpRightIcon } from "lucide-react";

export default function BadgeAsLink() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge render={<a href="#release-notes" />}>
        Version 2.4
        <ArrowUpRightIcon aria-hidden="true" data-icon="inline-end" />
      </Badge>
      <Badge variant="secondary" render={<a href="#design" />}>
        Design
      </Badge>
      <Badge variant="link" render={<a href="#all-topics" />}>
        All topics
      </Badge>
    </div>
  );
}
