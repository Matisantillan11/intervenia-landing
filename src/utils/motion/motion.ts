import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, TextPlugin);

/** Media query under which every GSAP animation runs; reduced-motion visitors get the static page. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** Shared easing: a calm exponential ease-out (matches the app's `cubic-bezier(0.16, 1, 0.3, 1)`). */
export const EASE = "expo.out";

export { gsap, ScrollTrigger, SplitText, useGSAP };
