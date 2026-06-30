import Logo from "./Logo";
import { Reveal } from "./Reveal";

export default function Footer() {
  return (
    <footer>
      {/* closing CTA */}
      <section className="relative overflow-hidden bg-crema-soft px-6 py-28 text-center sm:py-36">
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <Reveal>
            <Logo className="mb-8 h-auto w-[min(60vw,300px)] text-azul" />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="headline text-balance text-2xl text-tinta sm:text-3xl">
              Reivindicando el valor de lo accesible
              <span className="text-oro"> desde 1988.</span>
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href="https://www.tequierojewels.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2.5 rounded-full border border-tinta/15 bg-white px-7 py-3.5 text-sm font-semibold text-tinta shadow-[var(--shadow-card)] transition-all hover:border-azul hover:text-azul"
            >
              Visitar tequierojewels.com
              <span className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* bottom bar */}
      <div className="bg-tinta px-6 py-7 text-white sm:px-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 text-xs text-white/55 sm:flex-row">
          <span>© {new Date().getFullYear()} Te Quiero Jewels</span>
          <span className="text-white/40">
            Business Model Canvas · 2025–2030 · Elaborado a partir del Plan
            Estratégico
          </span>
        </div>
      </div>
    </footer>
  );
}
