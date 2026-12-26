import { Spinner } from "@throwbackui/react/spinner";

export default function SpinnerWithText() {
  return (
    <p role="status" className="flex items-center gap-2 text-tb-ink-muted">
      <Spinner aria-hidden="true" />
      Looking for flights…
    </p>
  );
}
