"use client";

import { Circle, Sparkles, Grid2X2 } from "lucide-react";
import { useState } from "react";

const filters = [
  { label: "Default", Icon: Circle },
  { label: "Accent", Icon: Sparkles },
  { label: "Alternate", Icon: Grid2X2 },
];

export function GlassFilterExamples() {
  const [selected, setSelected] = useState(filters[0].label);

  return (
    <div role="group" aria-label="Liquid-glass pill examples" className="flex flex-wrap gap-2.5">
      {filters.map(({ label, Icon }) => (
        <button key={label} type="button" className="filter-pill" aria-pressed={label === selected} onClick={() => setSelected(label)}>
          <Icon aria-hidden="true" className="size-icon-sm" /> {label}
        </button>
      ))}
    </div>
  );
}
