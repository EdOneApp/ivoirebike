import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  href?: string;
  children: ReactNode;
  variant?: "red" | "ghost" | "white";
  className?: string;
  onClick?: () => void;
  external?: boolean;
  type?: "button" | "submit";
};

export default function Button({ href, children, variant = "red", className, onClick, external, type = "button" }: Props) {
  const cls = cn(
    "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-4 text-[13px] font-bold uppercase tracking-[0.18em] transition-all duration-500 ease-out-expo",
    variant === "red" && "bg-ib-red text-white hover:red-glow",
    variant === "ghost" && "border border-white/20 text-white hover:border-ib-red",
    variant === "white" && "bg-white text-ib-black",
    className,
  );
  const inner = (
    <>
      <span
        className={cn(
          "absolute inset-0 -translate-x-[101%] transition-transform duration-500 ease-out-expo group-hover:translate-x-0",
          variant === "red" ? "bg-ib-red-2" : variant === "white" ? "bg-ib-red" : "bg-ib-red",
        )}
      />
      <span className={cn("relative z-10 flex items-center gap-3", variant === "white" && "group-hover:text-white transition-colors")}>{children}</span>
    </>
  );
  if (href)
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
