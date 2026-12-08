import CenteredTitle from "./CenteredTitle";
import ServiceCard from "./ServiceCard";
import { services } from "@/data/site";

export default function Services() {
  return (
    <section id="services" className="section bg-white" aria-labelledby="services-title">
      <div className="container-x">
        <CenteredTitle id="services-title" title="My services" />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 lg:[&>*:nth-child(4n+1)]:border-l-0 lg:[&>*:nth-child(n+5)]:border-t">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
