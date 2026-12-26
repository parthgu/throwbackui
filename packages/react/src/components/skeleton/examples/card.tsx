import { Card, CardContent, CardHeader } from "@throwbackui/react/card";
import { Skeleton } from "@throwbackui/react/skeleton";

export default function SkeletonCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <Skeleton className="h-5 w-1/2" />
        <Skeleton className="mt-1 h-4 w-3/4" />
      </CardHeader>
      <CardContent>
        <Skeleton className="aspect-video rounded-[14px]" />
      </CardContent>
    </Card>
  );
}
