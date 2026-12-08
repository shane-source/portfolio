import SectionHeader from "./SectionHeader";
import Icon from "./Icon";
import { whyMe } from "@/data/site";

export default function WhyMe() {
  return (
    <section className="section bg-ink text-white" aria-labelledby="why-title">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow !text-gold">Why work with me</p>
          <h2 id="why-title" className="h2 !text-white">One engineer who owns the whole system, from the screen to the database.</h2>
          <p className="lead !text-slate-300">
            What you can expect on every project.
          </p>
        </div>
        <ul className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {whyMe.map((item) => (
            <li key={item.title} className="flex gap-4">
              <span className="mt-1 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-gold text-ink">
                <Icon name="check" className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-slate-300">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
