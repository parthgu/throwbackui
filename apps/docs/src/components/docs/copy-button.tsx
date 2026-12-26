"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import { CheckIcon, CopyIcon } from "lucide-react";
import { npmImport, shadcnPath } from "./import-path";
import { currentInstall } from "./install-choice";

export function CopyButton({
  text,
  label,
  className,
}: {
  text: string;
  /** Shown next to the icon. Without it the button is only an icon. */
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const shadcn = currentInstall() === "shadcn";
    await navigator.clipboard.writeText(shadcn ? text.replace(npmImport, shadcnPath) : text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <Button
      variant={label ? "secondary" : "ghost"}
      size={label ? "sm" : "icon-sm"}
      className={className}
      aria-label={label ? undefined : "Copy code"}
      onClick={copy}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {label}
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </Button>
  );
}
