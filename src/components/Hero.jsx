import { useCallback, useEffect, useState } from "react";
import { heroSlides, heroStats, heroFeatures, heroFilm } from "../data/content";

const INTERVAL = 6500;

/* ---------- small helpers ---------- */

function CountUp({ to, decimals = 0, suffix = "", duration = 1800 }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let raf;
    let start;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / duration, 1);
      setVal(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);

  return (
    <>
      {val.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </>
  );
}

const iconProps = {
  width: 30,
  height: 30,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const icons = {
  culture: (
    <svg {...iconProps}>
      <path d="M2.5 5.5c3 1.5 16 1.5 19 0M4 8.5h16M6 8.5V20M18 8.5V20M9 8.5v3.5h6V8.5M3.5 20h4M16.5 20h4" />
    </svg>
  ),
  nature: (
    <svg {...iconProps}>
      <path d="M2 19l7-12 4.5 7.5 2.5-4 6 8.5H2z" />
      <path d="M7.5 11.5l1.5 1.5 1.5-1" />
    </svg>
  ),
  wellness: (
    <svg {...iconProps}>
      <path d="M8 3.5c-1.5 2 1.5 3 0 5M12 3.5c-1.5 2 1.5 3 0 5M16 3.5c-1.5 2 1.5 3 0 5" />
      <path d="M3.5 13h17a8.5 8.5 0 01-8.5 7.5A8.5 8.5 0 013.5 13z" />
    </svg>
  ),
};

/* ---------- hero ---------- */

export default function Hero() {
  const [i, setI] = useState(0);
  const [film, setFilm] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const n = heroSlides.length;
  const s = heroSlides[i];

  const go = useCallback((d) => setI((p) => (p + d + n) % n), [n]);

  // autoplay (paused while the film modal is open)
  useEffect(() => {
    if (film) return;
    const t = setTimeout(() => go(1), INTERVAL);
    return () => clearTimeout(t);
  }, [i, film, go]);

  // close modal with Esc
  useEffect(() => {
    if (!film) return;
    const onKey = (e) => e.key === "Escape" && setFilm(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [film]);

  // subtle mouse parallax
  const onMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * -22;
    const y = (e.clientY / window.innerHeight - 0.5) * -14;
    setPos({ x, y });
  };

  const filmSrc = heroFilm
    ? `${heroFilm}${heroFilm.includes("?") ? "&" : "?"}autoplay=1`
    : "";

  return (
    <section
      id="home"
      onMouseMove={onMove}
      className="relative flex min-h-[760px] w-full flex-col overflow-hidden bg-navy-dark text-white lg:h-screen"
    >
      {/* background slides */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(1.06)` }}
      >
        {heroSlides.map((sl, idx) => (
          <div
            key={sl.place}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ${
              idx === i ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={sl.image}
              alt={`${sl.place}, ${sl.country}`}
              className="h-full w-full animate-slowzoom object-cover"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>
        ))}
      </div>

      {/* overlays for readable text */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/85 via-navy-dark/25 to-navy-dark/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-transparent to-navy-dark/60" />

      {/* main content */}
      <div className="container-x relative z-10 flex flex-1 flex-col justify-center pb-10 pt-32">
        <div className="max-w-2xl">
          <p
            className="animate-fadeup text-xs font-semibold uppercase tracking-[0.4em] text-gold-light"
            style={{ animationDelay: "100ms" }}
          >
            Wanderluxe Journeys
          </p>

          <h1
            className="mt-5 animate-fadeup font-serif text-5xl font-semibold uppercase leading-[1.02] tracking-wide sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "250ms" }}
          >
            Beyond the
            <br />
            <span className="text-gold-light">familiar</span>
          </h1>

          <p
            className="mt-5 max-w-md animate-fadeup text-lg text-white/85"
            style={{ animationDelay: "400ms" }}
          >
            Quiet routes through the world's most beautiful places.
          </p>

          <div
            className="mt-9 flex animate-fadeup flex-wrap items-center gap-5"
            style={{ animationDelay: "550ms" }}
          >
            <button
              onClick={() => setFilm(true)}
              className="group inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/5 py-2 pl-2 pr-6 text-sm font-semibold uppercase tracking-widest backdrop-blur transition hover:border-gold hover:bg-white/10"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full border border-white/70 transition group-hover:bg-gold group-hover:text-navy-dark">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 4l14 8-14 8z" />
                </svg>
              </span>
              Watch film
            </button>
            <a href="#destinations" className="btn-gold !rounded-md uppercase !tracking-widest">
              Explore
            </a>
          </div>
        </div>

        {/* location card */}
        <div
          key={`card-${i}`}
          className="mt-10 max-w-xs animate-fadeup rounded-md border border-white/20 bg-navy-dark/55 p-5 backdrop-blur-md lg:absolute lg:bottom-6 lg:right-28 lg:mt-0"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-light">
            {s.country}
          </p>
          <h3 className="mt-1 text-sm font-bold uppercase tracking-wider">{s.place}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/75">{s.text}</p>
        </div>

        {/* stats */}
        <div className="mt-10 flex items-end gap-8 lg:absolute lg:bottom-6 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2">
          {heroStats.map((st, idx) => (
            <div
              key={st.label}
              className={`${idx > 0 ? "border-l border-white/25 pl-8" : ""}`}
            >
              <p className="font-serif text-3xl font-semibold sm:text-4xl">
                <CountUp to={st.value} decimals={st.decimals} suffix={st.suffix} />
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-white/65">
                {st.label}
              </p>
            </div>
          ))}
        </div>

        {/* vertical slide indicator */}
        <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 text-xs font-semibold tracking-widest lg:flex xl:right-10">
          <span className={i === 0 ? "text-gold-light" : "text-white/60"}>01</span>
          <div className="relative h-36 w-px bg-white/30">
            <div
              className="absolute left-[-1px] top-0 w-[3px] rounded-full bg-gold transition-all duration-700"
              style={{ height: `${((i + 1) / n) * 100}%` }}
            />
          </div>
          <span className={i === n - 1 ? "text-gold-light" : "text-white/60"}>
            {String(n).padStart(2, "0")}
          </span>
          <div className="mt-2 flex flex-col gap-2">
            <button
              aria-label="Previous slide"
              onClick={() => go(-1)}
              className="grid h-8 w-8 place-items-center rounded-full border border-white/40 transition hover:border-gold hover:bg-gold hover:text-navy-dark"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M6 15l6-6 6 6" />
              </svg>
            </button>
            <button
              aria-label="Next slide"
              onClick={() => go(1)}
              className="grid h-8 w-8 place-items-center rounded-full border border-white/40 transition hover:border-gold hover:bg-gold hover:text-navy-dark"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* bottom feature strip */}
      <div className="relative z-10 border-t border-white/10 bg-navy-dark/70 backdrop-blur-md">
        <div className="h-[2px] w-full bg-white/10">
          <div key={i} className="h-full animate-progress bg-gold" />
        </div>
        <div className="container-x grid gap-5 py-5 sm:grid-cols-3">
          {heroFeatures.map((f) => (
            <div key={f.title} className="flex items-center gap-4">
              <span className="text-gold-light">{icons[f.icon]}</span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em]">{f.title}</p>
                <p className="mt-0.5 text-xs text-white/65">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* film modal */}
      {film && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-5"
          onClick={() => setFilm(false)}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              aria-label="Close film"
              onClick={() => setFilm(false)}
              className="absolute -top-11 right-0 text-3xl leading-none text-white/80 transition hover:text-gold"
            >
              ×
            </button>
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-navy-dark shadow-luxe">
              {filmSrc ? (
                <iframe
                  src={filmSrc}
                  title="Wanderluxe film"
                  className="h-full w-full"
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                />
              ) : (
                <div className="grid h-full place-items-center px-6 text-center text-white/75">
                  <p>
                    Add your video link in <code className="text-gold-light">heroFilm</code> inside{" "}
                    <code className="text-gold-light">src/data/content.js</code> to play your film here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}