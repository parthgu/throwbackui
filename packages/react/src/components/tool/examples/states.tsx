import { Tool, ToolContent, ToolHeader, ToolInput, ToolOutput } from "@throwbackui/react/tool";

export default function ToolStates() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Tool disabled>
        <ToolHeader title="Check the calendar" state="input-available" />
      </Tool>
      <Tool>
        <ToolHeader title="Send the invoice" state="approval-requested" />
        <ToolContent>
          <ToolInput input={{ to: "billing@example.com", amount: "€240" }} />
        </ToolContent>
      </Tool>
      <Tool>
        <ToolHeader title="Read the contract" state="output-available" />
        <ToolContent>
          <ToolOutput output="The contract runs until March 31 and renews by itself." />
        </ToolContent>
      </Tool>
      <Tool defaultOpen>
        <ToolHeader title="Update the address" state="output-error" />
        <ToolContent>
          <ToolOutput errorText="The address service didn't answer within 30 seconds." />
        </ToolContent>
      </Tool>
      <Tool disabled>
        <ToolHeader title="Delete the old files" state="output-denied" />
      </Tool>
    </div>
  );
}
