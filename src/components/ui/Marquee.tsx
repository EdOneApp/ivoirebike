import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function Marquee({ children, reverse, className }: { children: ReactNode; reverse?: boolean; className?: string }) {
  return (
    <div className={cn("flex overflow-hidden mask-fade-x", className)}>
      <div className={cn("flex shrink-0 items-center", reverse ? "animate-marquee-rev" : "animate-marquee")}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
