import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon, LayoutGridIcon, ListIcon } from "lucide-react";

export default function SegmentedControlIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <SegmentedControl aria-label="Layout" defaultValue="list">
        <SegmentedControlItem value="list">
          <ListIcon />
          List
        </SegmentedControlItem>
        <SegmentedControlItem value="grid">
          <LayoutGridIcon />
          Grid
        </SegmentedControlItem>
      </SegmentedControl>
      <SegmentedControl aria-label="Text alignment" defaultValue="left">
        <SegmentedControlItem value="left" aria-label="Left">
          <AlignLeftIcon />
        </SegmentedControlItem>
        <SegmentedControlItem value="center" aria-label="Center">
          <AlignCenterIcon />
        </SegmentedControlItem>
        <SegmentedControlItem value="right" aria-label="Right">
          <AlignRightIcon />
        </SegmentedControlItem>
      </SegmentedControl>
    </div>
  );
}
