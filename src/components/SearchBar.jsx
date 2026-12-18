import { useState } from "react";

const tabs = ["Flights", "Hotels", "Packages"];

export default function SearchBar() {
  const [tab, setTab] = useState("Packages");

  return (
    <div className="container-x relative z-20 -mt-16">
      <div className="rounded-3xl bg-white p-5 shadow-luxe sm:p-7">
        <div className="mb-5 flex gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                tab === t ? "bg-navy text-white" : "text-navy/60 hover:text-navy"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_auto]"
        >
          {[
            ["Destination", "text", "Where to?"],
            ["Check-in", "date", ""],
            ["Check-out", "date", ""],
            ["Guests", "number", "2"],
          ].map(([label, type, ph]) => (
            <label key={label} className="block rounded-2xl border border-navy/10 bg-ivory px-4 py-3 focus-within:border-gold">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                {label}
              </span>
              <input
                type={type}
                min={type === "number" ? 1 : undefined}
                placeholder={ph}
                className="mt-1 w-full bg-transparent text-sm font-medium text-navy outline-none placeholder:text-navy/40"
              />
            </label>
          ))}
          <button className="btn-gold !rounded-2xl">Search</button>
        </form>
      </div>
    </div>
  );
}
