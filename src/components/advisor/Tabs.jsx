"use client";

import { useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";

// One panel at a time. The panels share a grid cell, so the page does not jump.
// items: [{ name, icon, panel, bound }]. look: rail, track, side, top or ask.
// Rail and track are ordered steps, with numbers and buttons to move along.
export default function Tabs({ label, look, items }) {
  const [now, setNow] = useState(0);
  const id = useId();
  const tabs = useRef([]);
  const steps = look === "rail" || look === "track";

  const onKeyDown = (e) => {
    const last = items.length - 1;
    const to = { ArrowRight: now === last ? 0 : now + 1, ArrowDown: now === last ? 0 : now + 1, ArrowLeft: now ? now - 1 : last, ArrowUp: now ? now - 1 : last, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setNow(to);
    tabs.current[to].focus();
  };

  return (
    <div className={`ad-tabs is-${look}`} style={{ "--n": items.length }}>
      <div className="ad-list" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {items.map((it, i) => (
          <button
            key={it.name} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`}
            aria-selected={i === now} tabIndex={i === now ? 0 : -1} onClick={() => setNow(i)}
            className={`${i < now ? "is-done" : ""} ${it.bound ? "is-bound" : ""}`}
          >
            <span className="ad-mark" aria-hidden="true">{steps ? (it.bound ? <Lock /> : i + 1) : it.icon}</span>
            <span className="ad-name">{it.name}</span>
          </button>
        ))}
      </div>
      <div className="ad-panels">
        {items.map((it, i) => (
          <div key={it.name} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} tabIndex={i === now ? 0 : -1} className={`ad-panel ${i === now ? "is-on" : ""} ${it.bound ? "is-bound" : ""}`}>
            <div className="ad-panel-in">{it.panel}</div>
            {steps && (
              <p className="ad-nav">
                <button type="button" disabled={i === 0} onClick={() => setNow(i - 1)}><ArrowLeft aria-hidden="true" /> Back</button>
                <span>Step {i + 1} of {items.length}</span>
                <button type="button" className="is-next" disabled={i === items.length - 1} onClick={() => setNow(i + 1)}>Next <ArrowRight aria-hidden="true" /></button>
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
