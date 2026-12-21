"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Chatbot = dynamic(() => import("@/components/Chatbot"), { ssr: false });
const CursorGlow = dynamic(() => import("@/components/CursorGlow"), { ssr: false });

export default function DeferredExperience() {
  const [ready, setReady] = useState(false);
  const [showGlow, setShowGlow] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(pointer: fine) and (min-width: 981px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setShowGlow(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const activate = () => setReady(true);
    const idle = window.requestIdleCallback?.(activate, { timeout: 1200 });
    const timer = idle === undefined ? window.setTimeout(activate, 800) : undefined;
    return () => { if (idle !== undefined) window.cancelIdleCallback?.(idle); if (timer !== undefined) window.clearTimeout(timer); };
  }, []);
  return ready ? <>{showGlow && <CursorGlow />}<Chatbot /></> : null;
}
