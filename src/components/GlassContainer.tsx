
"use client";

import { cn } from "@/lib/utils";
import React from "react";

interface GlassContainerProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function GlassContainer({ children, className, delay = 0 }: GlassContainerProps) {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={cn(
        "glass-card rounded-[2rem] p-8 transition-all duration-1000",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
        className
      )}
    >
      {children}
    </div>
  );
}
