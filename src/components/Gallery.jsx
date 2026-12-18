import { gallery } from "../data/content";
import Reveal from "./Reveal";

export default function Gallery() {
  return (
    <section id="gallery" className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Moments Captured</p>
          <h2 className="heading mt-4">A glimpse of what awaits</h2>
        </Reveal>

        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-3 md:auto-rows-[260px]">
          {gallery.map((g, i) => (
            <Reveal key={i} delay={i * 70} className={`${g.span} overflow-hidden rounded-3xl`}>
              <img
                src={g.image}
                alt={`Travel moment ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 hover:scale-110"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
