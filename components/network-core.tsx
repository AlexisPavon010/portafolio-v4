"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number; z: number };

function createNodes(count: number): Point[] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: count }, (_, index) => {
    const y = 1 - (index / Math.max(count - 1, 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * index;
    return {
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
    };
  });
}

function rotate(point: Point, yaw: number, pitch: number): Point {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const x1 = point.x * cosY - point.z * sinY;
  const z1 = point.x * sinY + point.z * cosY;
  const cosX = Math.cos(pitch);
  const sinX = Math.sin(pitch);
  return {
    x: x1,
    y: point.y * cosX - z1 * sinX,
    z: point.y * sinX + z1 * cosX,
  };
}

export default function NetworkCore() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let frame = 0;
    let visible = true;
    let running = true;
    const nodes = createNodes(parent.clientWidth < 640 ? 42 : 68);

    const resize = () => {
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, width < 700 ? 1.25 : 1.5);
      const nextWidth = Math.max(1, Math.floor(width * dpr));
      const nextHeight = Math.max(1, Math.floor(height * dpr));
      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
      }
      return { width: nextWidth, height: nextHeight };
    };

    const draw = (time: number) => {
      if (!running) return;
      const { width, height } = resize();
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const yaw = (reduced ? 0.7 : time * 0.00018) + pointer.x;
      const pitch = 0.35 + pointer.y;
      const projected = nodes.map((node, index) => {
        const rotated = rotate(node, yaw, pitch);
        const depth = 2.55 - rotated.z * 0.42;
        const scale = Math.min(width, height) * 0.44;
        return {
          x: width / 2 + (rotated.x / depth) * scale,
          y: height / 2 + (rotated.y / depth) * scale,
          z: rotated.z,
          index,
        };
      });

      context.clearRect(0, 0, width, height);
      const glow = context.createRadialGradient(
        width / 2,
        height / 2,
        0,
        width / 2,
        height / 2,
        Math.min(width, height) * 0.42,
      );
      glow.addColorStop(0, "rgba(255, 77, 28, 0.22)");
      glow.addColorStop(0.45, "rgba(139, 108, 255, 0.08)");
      glow.addColorStop(1, "rgba(7, 8, 11, 0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      context.lineWidth = Math.max(1, width / 900);
      for (let i = 0; i < projected.length; i += 1) {
        for (let j = i + 1; j < projected.length; j += 1) {
          const a = projected[i];
          const b = projected[j];
          const dx = nodes[a.index].x - nodes[b.index].x;
          const dy = nodes[a.index].y - nodes[b.index].y;
          const dz = nodes[a.index].z - nodes[b.index].z;
          const distance = Math.hypot(dx, dy, dz);
          if (distance > 0.72 || (a.z + b.z) / 2 < -0.45) continue;
          const alpha = (1 - distance / 0.72) * (0.35 + ((a.z + b.z) / 2) * 0.28);
          context.strokeStyle = `rgba(196, 189, 255, ${Math.max(0.04, alpha).toFixed(3)})`;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }

      const ordered = [...projected].sort((a, b) => a.z - b.z);
      for (const point of ordered) {
        const front = (point.z + 1) / 2;
        const red = Math.round(62 + (255 - 62) * front);
        const green = Math.round(224 + (77 - 224) * front);
        const blue = Math.round(255 + (28 - 255) * front);
        const radius = (point.index % 8 === 0 ? 4.2 : 2.1) + front * 2.2;
        context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${0.45 + front * 0.55})`;
        context.beginPath();
        context.arc(point.x, point.y, radius * (width / 900), 0, Math.PI * 2);
        context.fill();
      }

      if (!reduced && visible && document.visibilityState === "visible") {
        frame = window.requestAnimationFrame(draw);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (!fine || event.pointerType !== "mouse") return;
      const rect = parent.getBoundingClientRect();
      pointer.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 0.55;
      pointer.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 0.35;
    };
    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible" && visible) {
        window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(draw);
      }
    };

    parent.addEventListener("pointermove", onMove);
    parent.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true;
        if (visible && !reduced) {
          window.cancelAnimationFrame(frame);
          frame = window.requestAnimationFrame(draw);
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(parent);
    frame = window.requestAnimationFrame(draw);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
