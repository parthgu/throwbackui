import { Reasoning, ReasoningContent, ReasoningTrigger } from "@throwbackui/react/reasoning";

export default function ReasoningSaved() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Reasoning duration={12} defaultOpen>
        <ReasoningTrigger />
        <ReasoningContent>
          The invoice is from March, and the price changed in April. The customer paid the old price, so
          the amount is right.
        </ReasoningContent>
      </Reasoning>
      <p>The amount is correct. The new price only applies to invoices from April on.</p>
    </div>
  );
}
