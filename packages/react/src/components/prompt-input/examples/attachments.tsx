"use client";

import { useRef, useState } from "react";
import { Button } from "@throwbackui/react/button";
import { Popover, PopoverContent, PopoverTrigger } from "@throwbackui/react/popover";
import {
  PromptInput,
  PromptInputAttachment,
  PromptInputAttachments,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@throwbackui/react/prompt-input";
import { CheckIcon, ChevronDownIcon, FileTextIcon, PaperclipIcon } from "lucide-react";

const models = [
  { name: "Quick", description: "Short answers, right away" },
  { name: "Careful", description: "Thinks longer about hard questions" },
];

export default function PromptInputWithAttachments() {
  const picker = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState(["floor-plan.pdf", "kitchen-measurements-second-visit.csv"]);
  const [model, setModel] = useState("Quick");
  const [open, setOpen] = useState(false);

  return (
    <PromptInput className="max-w-xl" onSubmit={() => setFiles([])}>
      {files.length ? (
        <PromptInputAttachments aria-label="Attached files">
          {files.map((file) => (
            <PromptInputAttachment
              key={file}
              name={file}
              onRemove={() => setFiles(files.filter((other) => other !== file))}
            >
              <FileTextIcon aria-hidden="true" />
            </PromptInputAttachment>
          ))}
        </PromptInputAttachments>
      ) : null}
      <PromptInputTextarea aria-label="Message" placeholder="What should we change?" />
      <PromptInputFooter>
        <input
          ref={picker}
          type="file"
          multiple
          hidden
          onChange={(event) => {
            const added = [...(event.target.files ?? [])].map((file) => file.name);
            setFiles([...new Set([...files, ...added])]);
            event.target.value = "";
          }}
        />
        <Button
          variant="ghost"
          size="icon"
          aria-label="Attach files"
          onClick={() => picker.current?.click()}
        >
          <PaperclipIcon />
        </Button>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            render={
              <Button variant="ghost" className="px-3 text-base" aria-label={`Model: ${model}`} />
            }
          >
            {model}
            <ChevronDownIcon />
          </PopoverTrigger>
          <PopoverContent align="start" sideOffset={12} aria-label="Model" className="gap-0 p-[5px]">
            {models.map(({ name, description }) => (
              <Button
                key={name}
                variant="ghost"
                aria-pressed={name === model}
                className="h-auto justify-between rounded-[calc(var(--tb-radius-tile)-6px)] px-3 py-2 text-start text-base whitespace-normal"
                onClick={() => {
                  setModel(name);
                  setOpen(false);
                }}
              >
                <span>
                  {name}
                  <span className="block text-sm font-normal text-tb-ink-muted">{description}</span>
                </span>
                {name === model ? <CheckIcon /> : null}
              </Button>
            ))}
          </PopoverContent>
        </Popover>
        <PromptInputSubmit />
      </PromptInputFooter>
    </PromptInput>
  );
}
