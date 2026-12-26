import { Tool, ToolContent, ToolHeader, ToolInput, ToolOutput } from "@throwbackui/react/tool";

export default function ToolBasic() {
  return (
    <Tool defaultOpen className="max-w-md">
      <ToolHeader title="Search orders" state="output-available" />
      <ToolContent>
        <ToolInput input={{ customer: "Amara Osei", status: "shipped" }} />
        <ToolOutput output={{ orders: [{ id: 4821, items: 2, arrives: "Thursday" }] }} />
      </ToolContent>
    </Tool>
  );
}
