import { useEffect, useState } from "react";
import { testimonials } from "../data/content";
import Reveal from "./Reveal";

export default function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % testimonials.length), 7000);
    return () => clearInterval(t);
  }, []);

  const t = testimonials[i];

  return (
    <section id="stories" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Traveller Stories</p>
          <h2 className="heading mt-4">Loved by those who wander</h2>

          <div className="mt-12 rounded-3xl bg-white p-10 shadow-soft sm:p-14">
            <span className="font-serif text-6xl leading-none text-gold">“</span>
            <p key={t.name} className="-mt-4 font-serif text-xl italic leading-relaxed text-navy sm:text-2xl">
              {t.quote}
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <img src={t.avatar} alt={t.name} className="h-14 w-14 rounded-full object-cover ring-2 ring-gold" />
              <div className="text-left">
                <p className="font-semibold text-navy">{t.name}</p>
                <p className="text-sm text-navy/60">{t.role}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((x, idx) => (
              <button
                key={x.name}
                aria-label={`Show story ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-2 rounded-full transition-all ${idx === i ? "w-8 bg-gold" : "w-2 bg-navy/20"}`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
