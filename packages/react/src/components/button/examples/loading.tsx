"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import { DownloadIcon } from "lucide-react";

export default function ButtonLoading() {
  const [loading, setLoading] = useState(false);

  return (
    <Button
      variant="secondary"
      loading={loading}
      onClick={() => {
        setLoading(true);
        setTimeout(() => setLoading(false), 2000);
      }}
    >
      <DownloadIcon />
      Download
    </Button>
  );
}
