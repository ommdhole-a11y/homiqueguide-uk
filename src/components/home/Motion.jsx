import LiveLoops from "@/components/ui/LiveLoops";
import Reveals from "@/components/ui/Reveals";
import PauseLoops from "./PauseLoops";

export { PauseLoops };

// Put this around the sections of a page that use Reveal or looping art.
export function MotionRoot({ children }) {
  return <>{children}<LiveLoops /><Reveals /></>;
}

// Fades in when scrolled to. The content is visible without JavaScript, and
// until it has loaded: Reveals hides only what is still below the screen.
export function Reveal({ from = "up", delay = 0, className, children }) {
  return <div data-reveal={from} className={className} style={delay ? { "--reveal-delay": `${delay}s` } : undefined}>{children}</div>;
}
