import { Spinner } from "@throwbackui/react/spinner";

export default function SpinnerSizes() {
  return (
    <div className="flex items-center gap-6">
      <Spinner aria-label="Loading, small" className="size-3" />
      <Spinner aria-label="Loading, default" />
      <Spinner aria-label="Loading, large" className="size-6" />
      <Spinner aria-label="Loading, extra large" className="size-10 text-tb-link" />
    </div>
  );
}
