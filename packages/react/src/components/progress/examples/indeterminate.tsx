import { Progress, ProgressLabel } from "@throwbackui/react/progress";

export default function ProgressIndeterminate() {
  return (
    <Progress value={null} className="max-w-sm">
      <ProgressLabel>Preparing your export</ProgressLabel>
    </Progress>
  );
}
