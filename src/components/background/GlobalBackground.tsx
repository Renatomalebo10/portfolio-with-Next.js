"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const MetaBalls = dynamic(() => import("@/components/background/MetaBalls"), {
  ssr: false,
});

export default function GlobalBackground() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 opacity-90">
        <MetaBalls
          color="#ffffff"
          cursorBallColor="#ffffff"
          variant="solid"
          motion="orbit"
          ballCount={reducedMotion ? 8 : 15}
          animationSize={30}
          gooeyness={0.5}
          stretch={0.5}
          wobble={0.5}
          enableTransparency
          speed={reducedMotion ? 0 : 0.3}
          clumpFactor={1}
          cursorBallSize={3}
          hoverSmoothness={0.1}
          stickiness={0.5}
          lineWidth={1.5}
          rings={4}
          enableMouseInteraction={!reducedMotion}
          clickBurst={!reducedMotion}
          intro={!reducedMotion}
          paused={reducedMotion}
        />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(79,123,255,0.12),transparent_70%)]" />
    </div>
  );
}
