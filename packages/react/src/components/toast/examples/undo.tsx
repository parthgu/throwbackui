"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import { toast, Toaster } from "@throwbackui/react/toast";

export default function ToastUndo() {
  const [archived, setArchived] = useState(false);

  function archive() {
    setArchived(true);
    const id = toast.add({
      title: "Message archived",
      timeout: 10_000,
      actionProps: {
        children: "Undo",
        onClick() {
          setArchived(false);
          toast.close(id);
        },
      },
    });
  }

  return (
    <>
      <Button variant="secondary" disabled={archived} focusableWhenDisabled onClick={archive}>
        {archived ? "Archived" : "Archive message"}
      </Button>
      <Toaster />
    </>
  );
}
