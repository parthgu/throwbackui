"use client";

import { Button } from "@throwbackui/react/button";
import { toast, Toaster } from "@throwbackui/react/toast";

export default function ToastBasic() {
  return (
    <>
      <Button
        variant="secondary"
        onClick={() =>
          toast.add({
            type: "success",
            title: "Invitation sent",
            description: "Mira gets an email in a minute.",
          })
        }
      >
        Invite Mira
      </Button>
      {/* In an app, this goes in the root layout, once. */}
      <Toaster />
    </>
  );
}
