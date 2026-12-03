import { cn } from "~/utils/cn";
import { HEARTBEAT_PATH } from "./constants";
import type { PulseLineProps } from "./types";

// The same heartbeat as the app's login: a faint trace, and a stroke that draws
// in and wipes out on a loop (pausable, see MOTION.md); drawn and still under
// reduced motion. Color comes from the caller (`text-*`).
export default function PulseLine({ className }: PulseLineProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 200"
      // Cropped around the beat on narrow screens instead of squeezed.
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={cn("pointer-events-none", className)}
    >
      <path
        d={HEARTBEAT_PATH}
        stroke="currentColor"
        strokeOpacity={0.12}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={HEARTBEAT_PATH}
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="animate-heartbeat [stroke-dasharray:1600] motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
      />
    </svg>
  );
}
