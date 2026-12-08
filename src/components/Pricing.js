"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";
import PricingCard from "./PricingCard";
import { pricing } from "@/data/site";

export default function Pricing() {
  const [currency, setCurrency] = useState("KES");

  return (
    <section id="pricing" className="section bg-white" aria-labelledby="pricing-title">
      <div className="container-x">
        <SectionHeader
          id="pricing-title"
          center
          eyebrow="Pricing"
          title="Clear packages that fit your business."
          text={pricing.note}
        />

        <div className="mt-8 flex justify-center">
          <div role="group" aria-label="Choose currency" className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1">
            {["KES", "USD"].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={currency === c}
                onClick={() => setCurrency(c)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  currency === c ? "bg-ink text-white" : "text-slate-600 hover:text-ink"
                }`}
              >
                {c === "KES" ? "Kenya (KES)" : "International (USD)"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricing.plans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} currency={currency} />
          ))}
        </div>
      </div>
    </section>
  );
}
