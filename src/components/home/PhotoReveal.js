"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/**
 * Your photo in black and white. When the mouse moves over it, colour spreads out
 * from the pointer until the whole photo is in colour; when the mouse leaves, the colour drains away.
 * On phones (no mouse) the colour spreads in by itself shortly after the page opens.
 */
export default function PhotoReveal({ src, alt, width, height, sizes, className = "" }) {
  const wrap = useRef(null);
  const colour = useRef(null);
  const s = useRef({ r: 0, target: 0, x: 50, y: 40, raf: 0 });

  function paint() {
    const { r, x, y } = s.current;
    const mask = r <= 0.5 ? "radial-gradient(circle at 0 0, transparent 0, transparent 100%)" :
      `radial-gradient(circle farthest-corner at ${x}% ${y}%, #000 ${r}%, rgba(0,0,0,0.6) ${r + 6}%, transparent ${r + 16}%)`;
    if (colour.current) {
      colour.current.style.maskImage = mask;
      colour.current.style.webkitMaskImage = mask;
    }
  }

  function run() {
    cancelAnimationFrame(s.current.raf);
    const step = () => {
      const st = s.current;
      const speed = st.target > st.r ? 0.025 : 0.08; // spreads in gently, drains a little faster
      st.r += (st.target - st.r) * speed;
      if (Math.abs(st.target - st.r) < 0.3) st.r = st.target;
      paint();
      if (st.r !== st.target) st.raf = requestAnimationFrame(step);
    };
    s.current.raf = requestAnimationFrame(step);
  }

  function setPoint(e) {
    const b = wrap.current.getBoundingClientRect();
    s.current.x = ((e.clientX - b.left) / b.width) * 100;
    s.current.y = ((e.clientY - b.top) / b.height) * 100;
  }

  function show(target) {
    s.current.target = target;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.current.r = target;
      paint();
    } else run();
  }

  useEffect(() => {
    paint();
    // Phones and tablets have no hover, so reveal the colour on its own.
    let t;
    if (window.matchMedia("(hover: none)").matches) {
      s.current.x = 50;
      s.current.y = 35;
      t = setTimeout(() => show(116), 900);
    }
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(s.current.raf);
    };
  }, []);

  return (
    <div
      ref={wrap}
      className={`relative ${className}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        setPoint(e);
        show(116);
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        setPoint(e);
        if (s.current.r < s.current.target) paint();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        setPoint(e);
        show(0);
      }}
    >
      {/* black and white layer */}
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority className="h-full w-full object-contain object-bottom grayscale" />
      {/* colour layer, shown through a growing circle */}
      <div ref={colour} aria-hidden="true" className="absolute inset-0">
        <Image src={src} alt="" width={width} height={height} sizes={sizes} priority className="h-full w-full object-contain object-bottom" />
      </div>
    </div>
  );
}
