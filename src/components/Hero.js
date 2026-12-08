import Image from "next/image";
import Button from "./Button";
import { site } from "@/data/site";

// Technologies used across your real projects. Edit freely.
const stack = ["React", "Next.js", "Spring Boot", "PostgreSQL", "Kotlin", "Supabase", "Docker", "M-Pesa Daraja"];

export default function Hero() {
  const initials = site.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <section className="relative overflow-hidden bg-ink text-white" aria-labelledby="hero-title">
      {/* Photo on the right (large screens). Set site.photo in src/data/site.js. Without a photo, a faint monogram is shown. */}
      <div className="absolute inset-y-0 right-0 hidden w-[58%] lg:block">
        {site.photo ? (
          <Image
            src={site.photo}
            alt={`${site.name}, full-stack engineer in ${site.city}`}
            fill
            priority
            sizes="58vw"
            className="object-cover object-top"
          />
        ) : (
          <div aria-hidden="true" className="flex h-full items-center justify-end pr-[10%]">
            <span className="select-none font-serif text-[18rem] font-semibold leading-none text-white/[0.04]">
              {initials}
            </span>
          </div>
        )}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
      </div>

      <div className="container-x relative pb-20 pt-32 sm:pt-40 lg:pb-28">
        <div className="max-w-xl">
          {site.photo && (
            <Image
              src={site.photo}
              alt={`${site.name}, full-stack engineer in ${site.city}`}
              width={720}
              height={599}
              priority
              sizes="(max-width: 1023px) 160px, 1px"
              className="mb-8 h-40 w-40 rounded-2xl object-cover object-top ring-2 ring-gold/60 lg:hidden"
            />
          )}
          {site.availability && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/90">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              {site.availability}
            </p>
          )}
          <h1
            id="hero-title"
            className="font-serif text-5xl font-semibold uppercase leading-none tracking-wide sm:text-6xl"
          >
            {site.name}
            <span className="mt-4 block font-sans text-xl font-medium normal-case tracking-normal text-gold">
              Full-stack engineer in {site.city}, {site.country}
            </span>
          </h1>
          <div aria-hidden="true" className="my-6 h-px w-14 bg-gold" />
          <p className="text-lg leading-relaxed text-white/80">
            I build websites, web apps and mobile apps that take the booking, the order and the payment:
            the screens your customers use, the server behind them and the database that remembers
            everything. For businesses in Kenya and abroad.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/#contact" variant="gold">Start a Project</Button>
            <Button href="/#work" variant="outlineLight">View My Work</Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/60">
            {stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
