"use client";

import { useId, useState } from "react";

/* Research bullets. Always visible on wide screens; on phones they sit behind a toggle (see world.css) so the record scans as a list first. */
export function RecordDetails({ bullets, showLabel, hideLabel }: { bullets: string[]; showLabel: string; hideLabel: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={"record-details" + (open ? " is-open" : "")}>
      <button type="button" className="record-details-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)}>
        {open ? hideLabel : showLabel}<span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <ul className="record-bullets" id={id}>{bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
    </div>
  );
}
