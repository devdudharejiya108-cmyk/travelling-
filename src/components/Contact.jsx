import { useState } from "react";
import Reveal from "./Reveal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <img
        src="https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=2400&q=80"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-navy-dark/80" />

      <div className="container-x relative z-10 grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow !text-gold-light">Begin Your Journey</p>
          <h2 className="heading mt-4 !text-white">Let's design your dream escape</h2>
          <p className="mt-5 max-w-md text-white/75">
            Tell us where your heart wants to go. A personal travel designer will reply within 24 hours.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-white/80">
            <li>✉ hello@travelwithdd.com</li>
            <li>☎ +91 98765 43210</li>
            <li>⌂ Ahmedabad · Mumbai · Dubai</li>
          </ul>
        </Reveal>

        <Reveal delay={150}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-4 rounded-3xl bg-ivory p-8 shadow-luxe sm:p-10"
          >
            {sent ? (
              <div className="py-16 text-center">
                <p className="font-serif text-3xl text-navy">Thank you!</p>
                <p className="mt-3 text-navy/70">We'll be in touch very soon.</p>
              </div>
            ) : (
              <>
                {[
                  ["Full name", "text"],
                  ["Email address", "email"],
                  ["Dream destination", "text"],
                ].map(([ph, type]) => (
                  <input
                    key={ph}
                    required
                    type={type}
                    placeholder={ph}
                    className="w-full rounded-2xl border border-navy/10 bg-white px-5 py-3.5 text-sm outline-none transition focus:border-gold"
                  />
                ))}
                <textarea
                  rows="4"
                  placeholder="Tell us about your trip"
                  className="w-full rounded-2xl border border-navy/10 bg-white px-5 py-3.5 text-sm outline-none transition focus:border-gold"
                />
                <button className="btn-gold w-full">Request My Itinerary</button>
              </>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
