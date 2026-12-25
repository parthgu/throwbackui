"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import { DownloadIcon } from "./icons";

export function LoadingButton() {
  const [loading, setLoading] = useState(false);
  return (
    <Button
      variant="secondary"
      loading={loading}
      onClick={() => {
        setLoading(true);
        setTimeout(() => setLoading(false), 2500);
      }}
    >
      <DownloadIcon />
      {loading ? "Loading" : "Press to load"}
    </Button>
  );
}
