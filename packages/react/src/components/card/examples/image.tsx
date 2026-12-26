import { buttonVariants } from "@throwbackui/react/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@throwbackui/react/card";

export default function CardImage() {
  return (
    <Card className="w-full max-w-sm">
      <svg
        role="img"
        aria-label="Drawing of a cabin by a lake, with hills behind it"
        viewBox="0 0 384 216"
        preserveAspectRatio="xMidYMid slice"
        className="aspect-video w-full"
      >
        <path fill="var(--tb-soft)" d="M0 0h384v216H0z" />
        <circle cx="292" cy="62" r="24" fill="var(--tb-knob-top)" />
        <path fill="var(--tb-gel-mid)" d="M0 134 84 72l66 50 72-58 96 70 66-32v114H0z" />
        <path fill="var(--tb-gel-low)" d="m0 160 70-26 90 24 88-30 136 38v50H0z" />
        <path fill="var(--tb-soft-hover)" d="M0 176h384v40H0z" />
        <path fill="var(--tb-knob-top)" d="M132 142h56v36h-56z" />
        <path fill="var(--tb-gel-edge)" d="m124 144 36-28 36 28zM152 156h16v22h-16z" />
      </svg>
      <CardHeader>
        <CardTitle>
          <h2>Cabin by the lake</h2>
        </CardTitle>
        <CardDescription>Sleeps four, two hours from the city</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-between gap-4">
        <p>
          <span className="font-medium">$140</span>{" "}
          <span className="text-sm text-tb-ink-muted">a night</span>
        </p>
        <a href="#cabin" className={buttonVariants({ variant: "secondary", size: "sm" })}>
          See dates
        </a>
      </CardContent>
    </Card>
  );
}
