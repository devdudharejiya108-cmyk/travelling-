import { useState } from "react";
import { destinations, filters } from "../data/content";
import Reveal from "./Reveal";

export default function Destinations() {
  const [active, setActive] = useState("All");
  const list = active === "All" ? destinations : destinations.filter((d) => d.tag === active);

  return (
    <section id="destinations" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Signature Destinations</p>
          <h2 className="heading mt-4">Places that stay with you forever</h2>
          <p className="mt-4 text-navy/70">
            From sun-drenched islands to snow-capped peaks, explore our most loved escapes.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
                active === f
                  ? "border-navy bg-navy text-white"
                  : "border-navy/15 text-navy/70 hover:border-gold hover:text-navy"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d, idx) => (
            <Reveal key={d.name} delay={idx * 80}>
              <article className="group overflow-hidden rounded-3xl bg-white shadow-soft transition duration-500 hover:-translate-y-2 hover:shadow-luxe">
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={d.image}
                    alt={`${d.name}, ${d.country}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-xs font-semibold text-navy backdrop-blur">
                    {d.tag}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-navy/80 px-3 py-1 text-xs font-semibold text-gold-light backdrop-blur">
                    ★ {d.rating}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.2em] text-terracotta">{d.country}</p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-navy">{d.name}</h3>
                  <div className="mt-5 flex items-center justify-between border-t border-navy/10 pt-4">
                    <p className="text-sm text-navy/60">{d.days} days</p>
                    <p className="text-sm text-navy/60">
                      from <span className="font-serif text-xl font-semibold text-navy">${d.price.toLocaleString()}</span>
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
