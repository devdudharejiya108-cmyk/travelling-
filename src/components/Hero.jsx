import { useEffect, useState } from "react";
import { heroSlides } from "../data/content";

export default function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % heroSlides.length), 6500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative h-screen min-h-[640px] w-full overflow-hidden bg-navy-dark">
      {heroSlides.map((s, idx) => (
        <div
          key={s.place}
          className={`absolute inset-0 transition-opacity duration-[1600ms] ${idx === i ? "opacity-100" : "opacity-0"}`}
        >
          <img src={s.image} alt={s.place} className="h-full w-full animate-slowzoom object-cover" />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/70 via-navy-dark/25 to-navy-dark/80" />

      <div className="container-x relative z-10 flex h-full flex-col justify-center pt-16">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.4em] text-gold-light">
          Luxury Travel · Since 2011
        </p>
        <h1 className="max-w-3xl font-serif text-5xl font-semibold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
          Journeys crafted for the <em className="text-gold-light">extraordinary</em>
        </h1>
        <p className="mt-6 max-w-xl text-base text-white/85 sm:text-lg">
          Handcrafted escapes to the world's most beautiful places, designed around you.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#destinations" className="btn-gold">Explore Destinations</a>
          <a href="#contact" className="btn-ghost">Plan My Trip</a>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 z-10">
        <div className="container-x flex items-end justify-between">
          <div className="text-white">
            <p className="text-xs uppercase tracking-[0.3em] text-gold-light">Now showing</p>
            <p className="font-serif text-2xl">{heroSlides[i].place}</p>
            <p className="text-sm text-white/75">{heroSlides[i].line}</p>
          </div>
          <div className="flex gap-2">
            {heroSlides.map((s, idx) => (
              <button
                key={s.place}
                aria-label={`Show ${s.place}`}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  idx === i ? "w-10 bg-gold" : "w-4 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
