import { Input } from "@throwbackui/react/input";

export default function InputBasic() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-1.5">
      <label htmlFor="project-name" className="w-fit font-medium">
        Project name
      </label>
      <Input id="project-name" placeholder="Garden planner" />
    </div>
  );
}
