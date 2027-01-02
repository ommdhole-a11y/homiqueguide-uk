"use client";

import { useEffect, useRef } from "react";

// Looping animations run only in the sections on screen: those get "data-live",
// and the styles give no loop to the others. A loop that is merely paused still
// costs a phone most of its processor, so off screen they do not exist.
// Place it directly inside the looping section (data-loops), or inside a page
// that holds several (data-scene).
export default function LiveLoops() {
  const ref = useRef(null);
  useEffect(() => {
    const home = ref.current.parentElement;
    const seen = new IntersectionObserver((rows) => rows.forEach((r) => r.target.toggleAttribute("data-live", r.isIntersecting)), { rootMargin: "80px 0px" });
    (home.hasAttribute("data-loops") ? [home] : home.querySelectorAll("[data-scene]")).forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);
  return <span ref={ref} hidden />;
}
