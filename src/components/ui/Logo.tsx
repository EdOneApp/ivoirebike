/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils";

type Variant = "color" | "white" | "horizontal" | "horizontal-white" | "icon" | "icon-white";
const SRC: Record<Variant, string> = {
  color: "/brand/logo-ivoire-bike.svg",
  white: "/brand/logo-ivoire-bike-white.svg",
  horizontal: "/brand/logo-horizontal.svg",
  "horizontal-white": "/brand/logo-horizontal-white.svg",
  icon: "/brand/logo-icon.svg",
  "icon-white": "/brand/logo-icon-white.svg",
};

export default function Logo({ variant = "white", className }: { variant?: Variant; className?: string; animated?: boolean }) {
  return <img src={SRC[variant]} alt="Ivoire Bike" className={cn("select-none", className)} draggable={false} />;
}
