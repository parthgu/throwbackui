"use client";

import { Button } from "@throwbackui/react/button";
import { toast, Toaster } from "@throwbackui/react/toast";

const messages = [
  { name: "Plain", title: "Link copied" },
  { name: "Success", type: "success", title: "Changes saved" },
  { name: "Info", type: "info", title: "A new version is ready", description: "Reload the page to use it." },
  { name: "Warning", type: "warning", title: "Almost out of space", description: "You have used 9.6 of 10 GB." },
  { name: "Error", type: "error", title: "Couldn't save your changes", description: "Check your connection and try again." },
];

export default function ToastTypes() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {messages.map(({ name, ...message }) => (
        <Button key={name} variant="outline" size="sm" onClick={() => toast.add(message)}>
          {name}
        </Button>
      ))}
      <Toaster />
    </div>
  );
}
