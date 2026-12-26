import { examples } from "@/generated/examples";
import { Code } from "./code";

export async function Example({ name }: { name: string }) {
  const example = examples[name];
  if (!example) throw new Error(`There is no example called ${name}.`);
  const { default: Component } = await example.load();
  const long = example.code.split("\n").length > 16;

  return (
    <div className="overflow-hidden rounded-3xl border border-tb-line">
      <div
        data-example={name}
        className="flex min-h-44 items-center justify-center bg-tb-canvas px-5 py-10 sm:px-8"
      >
        <Component />
      </div>
      <div className="border-t border-tb-line bg-tb-surface">
        <Code code={example.code} bare fold={long} />
      </div>
    </div>
  );
}
