"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import { DownloadIcon } from "lucide-react";

export default function ButtonLoading() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  return (
    <>
      <Button
        variant="secondary"
        loading={loading}
        onClick={() => {
          setLoading(true);
          setStatus("Downloading");
          setTimeout(() => {
            setLoading(false);
            setStatus("Downloaded");
          }, 2000);
        }}
      >
        <DownloadIcon />
        Download
      </Button>
      <span role="status" className="sr-only">
        {status}
      </span>
    </>
  );
}
