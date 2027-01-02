"use client";

import { useEffect, useRef } from "react";
import { ClipboardCheck, FileSignature, Gavel, HandCoins, KeyRound, PiggyBank, Search } from "lucide-react";

const STEPS = [
  [PiggyBank, "Set a budget", "Test the payment at a rate two points higher."],
  [HandCoins, "Agreement in principle", "A lender says what it may lend. It is not a promise."],
  [Search, "View and offer", "Judge the price by what the street really sold for."],
  [Gavel, "Conveyancer and mortgage", "Searches, title checks and questions for the seller."],
  [ClipboardCheck, "Your own survey", "The lender's valuation does not protect you."],
  [FileSignature, "Exchange contracts", "You pay the deposit and the deal is binding."],
  [KeyRound, "Collect the keys", "The money moves and the tax return is filed."],
];

const W = 1260, GAP = W / STEPS.length;
const yAt = (x) => 110 - 62 * Math.cos((Math.PI * (x - GAP / 2)) / GAP);
const ROAD = Array.from({ length: 127 }, (_, i) => `${i ? "L" : "M"}${i * 10} ${yAt(i * 10).toFixed(1)}`).join("");

// The winding road from the logo. It fills in as the visitor scrolls, and a
// house travels along it to the keys.
export default function RoadToKeys() {
  const box = useRef(null), road = useRef(null), fill = useRef(null), line = useRef(null), house = useRef(null);

  useEffect(() => {
    const length = road.current.getTotalLength();
    let now = 0, frame = 0;
    const draw = (v) => {
      now = v;
      const at = road.current.getPointAtLength(length * v);
      house.current.setAttribute("transform", `translate(${at.x} ${at.y})`);
      fill.current.style.strokeDashoffset = 1 - v;
      line.current.style.transform = `scaleY(${v})`;
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { draw(1); return; }
    // 0 when the top of the road is three quarters down the screen, 1 when its end is two thirds down.
    const step = () => {
      const r = box.current.getBoundingClientRect(), from = innerHeight * 0.75;
      const goal = Math.min(1, Math.max(0, (from - r.top) / (r.height + innerHeight * 0.1)));
      const close = Math.abs(goal - now) < 0.002;
      draw(close ? goal : now + (goal - now) * 0.14);
      frame = close ? 0 : requestAnimationFrame(step);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(step); };
    // Listens only while the road is near the screen.
    const near = new IntersectionObserver(([r]) => {
      removeEventListener("scroll", onScroll);
      if (r.isIntersecting) { addEventListener("scroll", onScroll, { passive: true }); onScroll(); }
    }, { rootMargin: "200px 0px" });
    near.observe(box.current);
    return () => { near.disconnect(); removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div ref={box} className="hm-road">
      <svg viewBox={`0 0 ${W} 220`} aria-hidden="true">
        <path d={ROAD} className="hm-road-base" />
        <path ref={road} d={ROAD} className="hm-road-dash hm-loop" />
        <path ref={fill} d={ROAD} pathLength="1" className="hm-road-fill" style={{ strokeDasharray: 1, strokeDashoffset: 1 }} />
        <g ref={house} transform={`translate(0 ${yAt(0).toFixed(1)})`}>
          <circle r="21" fill="#f59e0b" stroke="#fff" strokeWidth="5" />
          <path d="M-10 1 0-9 10 1M-7-1v9H7v-9" fill="none" stroke="#1e1b4b" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        </g>
      </svg>
      <span ref={line} className="hm-road-line" style={{ transform: "scaleY(0)" }} aria-hidden="true" />
      <ol>
        {STEPS.map(([Icon, title, text]) => (
          <li key={title}>
            <span className="hm-step-icon"><Icon aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
