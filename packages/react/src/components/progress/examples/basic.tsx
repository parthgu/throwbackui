import { Progress, ProgressLabel, ProgressValue } from "@throwbackui/react/progress";

export default function ProgressBasic() {
  return (
    <Progress value={64} className="max-w-sm">
      <ProgressLabel>Uploading photos</ProgressLabel>
      <ProgressValue />
    </Progress>
  );
}
