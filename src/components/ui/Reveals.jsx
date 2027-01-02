"use client";

import { useEffect, useRef } from "react";

// Hides the [data-reveal] blocks that are off screen (data-wait) and shows each
// one once when it is scrolled to. The look is in globals.css.
export default function Reveals() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver((rows) => rows.forEach(({ target, isIntersecting }) => {
      target.toggleAttribute("data-wait", !isIntersecting);
      if (isIntersecting) seen.unobserve(target);
    // The large top margin also counts blocks that a fast flick has passed.
    }), { rootMargin: "99999px 0px -8% 0px" });
    const all = ref.current.parentElement.querySelectorAll("[data-reveal]");
    all.forEach((el) => seen.observe(el));
    return () => { seen.disconnect(); all.forEach((el) => el.removeAttribute("data-wait")); };
  }, []);
  return <span ref={ref} hidden />;
}
