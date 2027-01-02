"use client";

import { useState } from "react";
import { Check } from "lucide-react";

// items: [[id, name, text, icon element]]. Ticks are not saved.
// done: words after "2 of 6". grid: cards side by side instead of a list.
export default function CostList({ items, done: words = "costs priced", grid }) {
  const [done, setDone] = useState([]);
  const toggle = (id) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  return (
    <div>
      <p className="gd-count" aria-live="polite"><b>{done.length} of {items.length}</b> {words}</p>
      <div className="gd-meter" aria-hidden="true"><i style={{ transform: `scaleX(${done.length / items.length})` }} /></div>
      <ul className={`gd-costs ${grid ? "is-grid" : ""}`}>
        {items.map(([id, name, text, icon]) => (
          <li key={id}>
            <label>
              <input type="checkbox" checked={done.includes(id)} onChange={() => toggle(id)} />
              <span className="gd-icon">{icon}</span>
              <span><strong>{name}</strong><em>{text}</em></span>
              <i aria-hidden="true"><Check /></i>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
