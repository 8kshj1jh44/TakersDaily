"use client";

import { useEffect, useRef } from "react";
import QRCode from "qrcode";

export function GcashQr({
  value,
  size = 180,
}: {
  value: string;
  size?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!value || !canvasRef.current) return;
    QRCode.toCanvas(
      canvasRef.current,
      value,
      { width: size, margin: 1 },
      (err) => {
        if (err) console.error("QR generation failed", err);
      }
    );
  }, [value, size]);

  if (!value) {
    return (
      <div className="flex h-40 w-40 items-center justify-center rounded-lg bg-oat-surface text-center text-xs text-sand-muted">
        Scan to pay
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="h-40 w-40 rounded-lg bg-white p-2"
      aria-label="GCash payment QR code"
    />
  );
}