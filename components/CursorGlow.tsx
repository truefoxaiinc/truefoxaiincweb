"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";

export default function CursorGlow() {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const smoothX = useSpring(x, { stiffness: 90, damping: 24, mass: 0.4 });
  const smoothY = useSpring(y, { stiffness: 90, damping: 24, mass: 0.4 });

  useEffect(() => {
    const move = (event: PointerEvent) => { x.set(event.clientX - 240); y.set(event.clientY - 240); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return <motion.div className="cursor-glow" style={{ x: smoothX, y: smoothY }} aria-hidden="true" />;
}
