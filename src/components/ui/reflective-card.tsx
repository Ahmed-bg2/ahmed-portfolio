"use client";

import { useRef } from "react";
import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type ReflectiveCardProps = {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  tilt?: boolean;
};

export function ReflectiveCard({
  children,
  className = "",
  interactive = true,
  tilt = false
}: ReflectiveCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 170, damping: 22, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 170, damping: 22, mass: 0.5 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty("--rx", `${x}px`);
    el.style.setProperty("--ry", `${y}px`);
    el.style.setProperty("--reflect-opacity", "1");

    if (tilt && !reducedMotion) {
      const nx = (x / rect.width) * 2 - 1;
      const ny = (y / rect.height) * 2 - 1;
      rawRotateY.set(nx * 6);
      rawRotateX.set(-ny * 5);
    }
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (el) {
      el.style.setProperty("--reflect-opacity", "0");
    }
    if (tilt) {
      rawRotateX.set(0);
      rawRotateY.set(0);
    }
  };

  const baseClasses = [
    "editorial-card reflective-surface",
    interactive ? "editorial-card-interactive" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  if (tilt && !reducedMotion) {
    return (
      <div className="[perspective:1100px]">
        <motion.div
          ref={ref}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className={baseClasses}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={baseClasses}
    >
      {children}
    </div>
  );
}
