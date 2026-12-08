"use client";

import { useEffect, useRef, useState } from "react";

/**
 * One real Makao Hub rental booking, traced from the tenant's tap to the payment.
 * It plays once, when it scrolls into view. Without JavaScript, or with reduced motion on, it just shows.
 */
const steps = [
  {
    layer: "Screen",
    title: "A tenant picks a verified home",
    detail: "The landlord passed ID, live face and ownership checks before this listing went live.",
  },
  {
    layer: "Server",
    title: "Booking created",
    detail: "Spring Boot confirms the listing is still available, then records the rent and the Makao Hub fee as two separate amounts.",
  },
  {
    layer: "Database",
    title: "Booking saved",
    detail: "PostgreSQL stores the booking and its payment state, so every step can be traced later.",
  },
  {
    layer: "Payment",
    title: "The tenant pays once",
    detail: "One M-Pesa prompt covers rent and fee. The result is checked and reconciled before the booking is confirmed.",
  },
];

export default function RequestTrace() {
  const ref = useRef(null);
  const [phase, setPhase] = useState("idle"); // idle = visible, hidden = waiting to scroll into view, play = animating

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("play");
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    setPhase("hidden");
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} className="w-full">
      <div className="rounded-2xl border border-slate-200 bg-paper p-6 shadow-xl shadow-slate-900/5 sm:p-8">
        <figcaption className="mb-6">
          <p className="font-serif text-lg font-semibold">One rental booking, from tap to payment</p>
          <p className="mt-1 text-sm text-slate-500">How a booking moves through Makao Hub.</p>
        </figcaption>

        <ol className="relative">
          <span
            aria-hidden="true"
            className={`absolute left-[0.6rem] top-2 h-[calc(100%-1rem)] w-px origin-top bg-gold ${
              phase === "hidden" ? "scale-y-0" : phase === "play" ? "animate-grow" : ""
            }`}
          />
          {steps.map((step, i) => {
            const last = i === steps.length - 1;
            return (
              <li
                key={step.layer}
                className={`relative pb-6 pl-9 last:pb-0 ${
                  phase === "hidden" ? "opacity-0" : phase === "play" ? "animate-stepin" : ""
                }`}
                style={phase === "play" ? { animationDelay: `${0.35 + i * 0.6}s` } : undefined}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1 flex h-[1.3rem] w-[1.3rem] items-center justify-center rounded-full border-2 bg-paper ${
                    last ? "border-gold" : "border-ink"
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${last ? "bg-gold" : "bg-ink"}`} />
                </span>
                <p className="text-sm font-semibold text-brand">{step.layer}</p>
                <p className="font-medium text-ink">{step.title}</p>
                <p className="mt-1 text-sm text-slate-600">{step.detail}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </figure>
  );
}
