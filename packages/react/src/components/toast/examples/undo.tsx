"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import { toast, Toaster } from "@throwbackui/react/toast";

export default function ToastUndo() {
  const [archived, setArchived] = useState(false);

  function archive() {
    setArchived(true);
    toast.add({
      id: "archived",
      title: "Message archived",
      timeout: 10_000,
      actionProps: {
        children: "Undo",
        onClick: restore,
      },
    });
  }

  function restore() {
    setArchived(false);
    toast.close("archived");
  }

  return (
    <>
      <Button variant="secondary" onClick={archived ? restore : archive}>
        {archived ? "Move to inbox" : "Archive message"}
      </Button>
      <Toaster />
    </>
  );
}
