import { experiences, stats } from "../data/content";
import Reveal from "./Reveal";

export default function Experiences() {
  return (
    <section id="experiences" className="bg-navy py-24 text-white sm:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow !text-gold-light">The travel with DD Way</p>
          <h2 className="heading mt-4 !text-white">Travel, elevated in every detail</h2>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((e, i) => (
            <Reveal key={e.title} delay={i * 100}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-8 transition duration-500 hover:-translate-y-2 hover:border-gold/60 hover:bg-white/10">
                <span className="text-3xl text-gold">{e.icon}</span>
                <h3 className="mt-6 font-serif text-xl font-semibold">{e.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{e.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 gap-8 border-t border-white/10 pt-14 lg:grid-cols-4">
          {stats.map((s) => (
            <Reveal key={s.label} className="text-center">
              <p className="font-serif text-5xl font-semibold text-gold-light">{s.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-white/60">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
