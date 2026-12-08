import SectionHeader from "./SectionHeader";
import CtaBand from "./CtaBand";
import { processSteps } from "@/data/site";

export default function Process() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="container-x">
        <SectionHeader
          id="process-title"
          eyebrow="My process"
          title="A simple, clear path from first chat to launch."
          text="You always know what happens next, what it costs and when it will be ready."
        />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <li key={step.title} className="relative rounded-2xl border border-slate-200 bg-white p-6">
              <span className="font-serif text-4xl font-semibold text-brand/30">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
        <CtaBand />
      </div>
    </section>
  );
}
