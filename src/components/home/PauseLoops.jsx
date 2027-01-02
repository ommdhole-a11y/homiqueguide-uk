"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// Visitors can stop every loop.
export default function PauseLoops() {
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  function toggle() {
    ref.current?.closest(".hm")?.toggleAttribute("data-paused", !paused);
    setPaused(!paused);
  }
  const Icon = paused ? Play : Pause;
  return (
    <button ref={ref} type="button" onClick={toggle} className="hm-pause">
      <Icon className="h-3.5 w-3.5" aria-hidden="true" /> {paused ? "Play animations" : "Pause animations"}
    </button>
  );
}
