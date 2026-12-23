"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/**
 * Your photo, exactly as it is. Moving the mouse over it paints a second version of the photo
 * (`paintSrc`, where the waistcoat and trousers are a different colour) along the pointer's path,
 * like a soft brush. The paint stays while the mouse is on the photo and fades away when it leaves.
 * On phones you can paint with your finger, and the brush makes one sweep by itself after the page opens.
 */
export default function PhotoPaint({ src, paintSrc, alt, width, height, sizes, className = "" }) {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const st = useRef({ mask: null, img: null, last: null, raf: 0, fading: false, fade: 0, w: 0, h: 0, dpr: 1 });

  // Size the canvas to the photo and load the painted version.
  useEffect(() => {
    const s = st.current;
    const img = new window.Image();
    img.src = paintSrc;
    img.onload = () => (s.img = img);

    const fit = () => {
      const b = wrap.current.getBoundingClientRect();
      s.dpr = Math.min(window.devicePixelRatio || 1, 2);
      s.w = Math.round(b.width * s.dpr);
      s.h = Math.round(b.height * s.dpr);
      canvas.current.width = s.w;
      canvas.current.height = s.h;
      const m = document.createElement("canvas");
      m.width = s.w;
      m.height = s.h;
      s.mask = m;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap.current);

    // Phones: one gentle sweep down the waistcoat so visitors see the effect.
    let demo;
    const touch = window.matchMedia("(hover: none)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (touch && !reduce) {
      demo = setTimeout(() => {
        const pts = [[0.3, 0.42], [0.45, 0.5], [0.6, 0.58], [0.5, 0.7], [0.35, 0.78], [0.55, 0.86], [0.75, 0.8]];
        let k = 0;
        const t = setInterval(() => {
          if (k >= pts.length) {
            clearInterval(t);
            setTimeout(() => startFade(), 2200);
            return;
          }
          dab(pts[k][0] * s.w, pts[k][1] * s.h);
          k++;
        }, 90);
      }, 1200);
    }

    return () => {
      ro.disconnect();
      clearTimeout(demo);
      cancelAnimationFrame(s.raf);
    };
  }, [paintSrc]);

  function render() {
    const s = st.current;
    const ctx = canvas.current?.getContext("2d");
    if (!ctx || !s.mask) return;
    ctx.clearRect(0, 0, s.w, s.h);
    if (!s.img) return;
    ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(s.img, 0, 0, s.w, s.h);
    ctx.globalCompositeOperation = "destination-in";
    ctx.drawImage(s.mask, 0, 0);
    ctx.globalCompositeOperation = "source-over";
  }

  function loop() {
    const s = st.current;
    cancelAnimationFrame(s.raf);
    const step = () => {
      if (s.fading && s.mask) {
        const m = s.mask.getContext("2d");
        m.globalCompositeOperation = "destination-out";
        m.fillStyle = "rgba(0,0,0,0.07)";
        m.fillRect(0, 0, s.w, s.h);
        m.globalCompositeOperation = "source-over";
        s.fade++;
        if (s.fade > 70) {
          m.clearRect(0, 0, s.w, s.h);
          s.fading = false;
          render();
          return;
        }
      }
      render();
      s.raf = requestAnimationFrame(step);
    };
    s.raf = requestAnimationFrame(step);
  }

  // One soft round dab of paint, joined to the previous one so fast moves leave a smooth trail.
  function dab(x, y) {
    const s = st.current;
    if (!s.mask) return;
    s.fading = false;
    s.fade = 0;
    const m = s.mask.getContext("2d");
    const r = s.w * 0.17;
    const from = s.last || { x, y };
    const dist = Math.hypot(x - from.x, y - from.y);
    const steps = Math.max(1, Math.ceil(dist / (r / 4)));
    for (let i = 1; i <= steps; i++) {
      const px = from.x + ((x - from.x) * i) / steps;
      const py = from.y + ((y - from.y) * i) / steps;
      const g = m.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, "rgba(0,0,0,0.55)");
      g.addColorStop(0.6, "rgba(0,0,0,0.25)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      m.fillStyle = g;
      m.beginPath();
      m.arc(px, py, r, 0, Math.PI * 2);
      m.fill();
    }
    s.last = { x, y };
    loop();
  }

  function startFade() {
    const s = st.current;
    s.last = null;
    s.fading = true;
    s.fade = 0;
    loop();
  }

  function point(e) {
    const b = wrap.current.getBoundingClientRect();
    const s = st.current;
    return [(e.clientX - b.left) * s.dpr, (e.clientY - b.top) * s.dpr];
  }

  return (
    <div
      ref={wrap}
      className={`relative touch-pan-y ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" && e.buttons === 0 && e.pressure === 0) return;
        dab(...point(e));
      }}
      onPointerLeave={startFade}
      onPointerUp={(e) => e.pointerType !== "mouse" && startFade()}
    >
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority className="block h-auto w-full" />
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
    </div>
  );
}
