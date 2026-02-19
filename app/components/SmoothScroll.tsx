"use client";

import { ReactLenis } from "lenis/react";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        smoothWheel: true,
        autoRaf: true,
        duration: 1.2,
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
