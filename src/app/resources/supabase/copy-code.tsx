"use client";

import { useState } from "react";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CopyCode({ code, label }: { code: string; label: string }) {
  const [status, setStatus] = useState("");

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button type="button" variant="outline" onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setStatus("Copied.");
        } catch {
          setStatus("Select the code below to copy it.");
        }
      }}>
        <Copy aria-hidden="true" /> {label}
      </Button>
      <span className="text-sm text-muted-foreground" role="status">{status}</span>
    </div>
  );
}
