import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@throwbackui/react/prompt-input";

export default function PromptInputDisabled() {
  return (
    <PromptInput disabled className="max-w-xl">
      <PromptInputTextarea aria-label="Message" placeholder="This chat has ended" />
      <PromptInputFooter>
        <PromptInputSubmit />
      </PromptInputFooter>
    </PromptInput>
  );
}
