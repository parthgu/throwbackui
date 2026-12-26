import { Tool, ToolContent, ToolHeader, ToolOutput } from "@throwbackui/react/tool";

const calls = [
  { title: "Read package.json", time: "0.1 s", output: "{ \"name\": \"storefront\", \"private\": true }" },
  { title: "Search for “checkout”", time: "0.4 s", output: "src/checkout.tsx\nsrc/checkout.test.tsx" },
  { title: "Run the tests", time: "14 s", output: "48 passed, 0 failed" },
];

export default function ToolFlat() {
  return (
    <div className="flex w-full max-w-md flex-col gap-1.5">
      {calls.map(({ title, time, output }) => (
        <Tool key={title} variant="flat">
          <ToolHeader title={title} state="output-available" stateLabel={time} />
          <ToolContent>
            <ToolOutput output={output} />
          </ToolContent>
        </Tool>
      ))}
    </div>
  );
}
