import { SITE_NAME } from "~/app/_constants/site";
import { cn } from "~/utils/cn";
import type { BrandLogoProps } from "./types";

export default function BrandLogo({ className }: BrandLogoProps) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      {/* The product's mark: a pulse in the brand square (same as the web app's BrandLogo). */}
      <svg width="28" height="28" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="10" className="fill-primary" />
        <path
          d="M7 19h6l3-7 4 13 3-6h6"
          fill="none"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-lg font-semibold tracking-[-0.02em]">
        {SITE_NAME}
      </span>
    </span>
  );
}
