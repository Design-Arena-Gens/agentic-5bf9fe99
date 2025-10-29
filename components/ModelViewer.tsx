"use client";

import { useEffect, useRef } from "react";

interface ModelViewerProps {
  src: string;
  alt: string;
}

export default function ModelViewer({ src, alt }: ModelViewerProps) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    // Placeholder WebGL preview for 3D assets
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#121212";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#D86E4D";
    ctx.fillRect(40, 40, canvas.width - 80, canvas.height - 80);
    ctx.fillStyle = "#146A63";
    ctx.font = "16px Inter";
    ctx.fillText("3D preview loading…", 60, canvas.height / 2);
  }, [src]);

  return (
    <canvas
      ref={ref}
      width={800}
      height={520}
      aria-label={`3D preview of ${alt}`}
      className="h-full w-full bg-base/80"
    />
  );
}
