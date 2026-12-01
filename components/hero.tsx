import Link from "next/link";
import { NetworkStage } from "@/components/network-stage";
import { site } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="inicio-titulo">
      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:py-24">
        <div>
          <p className="rise font-mono text-[11px] tracking-[0.22em] text-orange-soft uppercase">
            AUP // NEXO · {site.role}
          </p>
          <h1 id="inicio-titulo" className="rise delay-1 mt-5 text-paper">
            <span className="block font-sans text-[clamp(1rem,2vw,1.25rem)] tracking-[0.18em] text-mute uppercase">
              Alexis Uziel
            </span>
            <span className="mt-2 block font-display text-[clamp(4.6rem,13vw,8.4rem)] leading-[0.84] font-semibold tracking-[-0.045em]">
              Pavón
            </span>
          </h1>
          <p className="rise delay-2 mt-6 max-w-xl text-lg leading-8 text-mute">
            Construyo aplicaciones web de punta a punta: interfaces, APIs, bases de datos y la
            integración entre servicios. Base en {site.location}.
          </p>
          <div className="rise delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#proyectos"
              className="inline-flex h-12 items-center justify-center rounded-full bg-orange px-5 text-sm font-semibold text-[#1a0c07]"
            >
              Ver casos
            </Link>
            <Link
              href="/#contacto"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-5 text-sm font-semibold text-paper hover:bg-white/5"
            >
              Escribir
            </Link>
          </div>
          <dl className="rise delay-3 mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] tracking-[0.16em] text-mute uppercase">Base</dt>
              <dd className="mt-1 text-sm text-paper">Montecarlo, Misiones</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.16em] text-mute uppercase">Perfil</dt>
              <dd className="mt-1 text-sm text-paper">Autodidacta</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.16em] text-mute uppercase">GitHub</dt>
              <dd className="mt-1 text-sm text-paper">Desde {site.githubSince}</dd>
            </div>
          </dl>
        </div>

        <figure className="panel holo relative overflow-hidden rounded-[28px]">
          <figcaption className="sr-only">
            Composición visual de nodos conectados. Es decorativa y no agrega información.
          </figcaption>
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 font-mono text-[11px] tracking-[0.16em] text-mute uppercase">
            <span>Núcleo</span>
            <span>Nodos · 3D</span>
          </div>
          <div className="relative h-[300px] sm:h-[420px] lg:h-[520px]">
            <NetworkStage />
            <div className="scanline" aria-hidden="true" />
          </div>
          <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 font-mono text-[11px] tracking-[0.14em] text-mute uppercase">
            <span>React · NestJS</span>
            <span>PostgreSQL</span>
          </div>
        </figure>
      </div>
    </section>
  );
}
