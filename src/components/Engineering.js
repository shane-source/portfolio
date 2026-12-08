import SectionHeader from "./SectionHeader";
import RequestTrace from "./RequestTrace";
import { engineering } from "@/data/site";

export default function Engineering() {
  return (
    <section id="engineering" className="section bg-white" aria-labelledby="engineering-title">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHeader
            id="engineering-title"
            eyebrow="Engineering"
            title="What happens behind the screen."
            text="Anyone can make a page look good. These are the parts that keep your customers' accounts safe and your money accurate."
          />
          <div className="mt-10">
            <RequestTrace />
          </div>
        </div>
        <dl className="border-t border-slate-200 lg:self-start">
          {engineering.map((item) => (
            <div key={item.title} className="grid gap-2 border-b border-slate-200 py-7">
              <dt className="font-serif text-xl font-semibold">{item.title}</dt>
              <dd className="text-slate-700">{item.text}</dd>
              <dd className="border-l-2 border-gold pl-4 text-sm text-slate-500">{item.proof}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
