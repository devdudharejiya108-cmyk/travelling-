export default function Footer() {
  return (
    <footer className="bg-navy-dark py-12 text-white/70">
      <div className="container-x flex flex-col items-center justify-between gap-6 text-sm sm:flex-row">
        <p className="font-serif text-2xl text-white">
          travel <span className="text-gold">with DD</span>
        </p>
        <p>© {new Date().getFullYear()} travel with DD. All rights reserved.</p>
        <div className="flex gap-6">
          {["Instagram", "Facebook", "YouTube"].map((s) => (
            <a key={s} href="#home" className="transition hover:text-gold">
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
