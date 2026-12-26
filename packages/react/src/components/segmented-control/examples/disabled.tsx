import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";

export default function SegmentedControlDisabled() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <SegmentedControl aria-label="Units" defaultValue="metric" disabled>
        <SegmentedControlItem value="metric">Metric</SegmentedControlItem>
        <SegmentedControlItem value="imperial">Imperial</SegmentedControlItem>
      </SegmentedControl>
      <SegmentedControl aria-label="Delivery" defaultValue="home">
        <SegmentedControlItem value="home">Home</SegmentedControlItem>
        <SegmentedControlItem value="store">Store</SegmentedControlItem>
        <SegmentedControlItem value="locker" disabled>
          Locker
        </SegmentedControlItem>
      </SegmentedControl>
    </div>
  );
}
