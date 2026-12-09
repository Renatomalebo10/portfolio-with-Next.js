"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const GlowCursor = dynamic(() => import("@/components/background/GlowCursor"), {
  ssr: false,
});

export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(finePointer.matches && !reducedMotion.matches);
    update();
    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      <GlowCursor
        className="h-full w-full"
        color="#4f7bff"
        secondaryColor="#8b5cf6"
        intensity={1.1}
        trailWidth={2.6}
        linger={1.2}
        glow={0.9}
        hotspot={0.7}
        followSpeed={0.7}
        grain={0}
        clickBurst
        quality="medium"
        theme="dark"
        maxDevicePixelRatio={1.5}
        enabled
      />
    </div>
  );
}
