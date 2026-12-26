"use client";

import { Button } from "@throwbackui/react/button";
import { toast, Toaster } from "@throwbackui/react/toast";

// Stands in for a real request.
function upload(works: boolean) {
  return new Promise<string>((resolve, reject) => {
    setTimeout(() => (works ? resolve("holiday.jpg") : reject(new Error("Offline"))), 2000);
  });
}

function start(works: boolean) {
  toast
    .promise(upload(works), {
      loading: "Uploading the photo…",
      success: (name) => `${name} is uploaded`,
      error: { title: "The upload stopped", description: "Check your connection and try again." },
    })
    // The toast already says what went wrong.
    .catch(() => {});
}

export default function ToastPromise() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="secondary" onClick={() => start(true)}>
        Upload a photo
      </Button>
      <Button variant="outline" onClick={() => start(false)}>
        Upload while offline
      </Button>
      <Toaster />
    </div>
  );
}
