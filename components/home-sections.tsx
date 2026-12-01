import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { ProjectCard } from "@/components/project-card";
import {
  cases,
  formation,
  laboratory,
  layers,
  principles,
  site,
  timeline,
} from "@/lib/content";

function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  copy,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-[11px] tracking-[0.22em] text-orange-soft uppercase">
        {index} · {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 font-display text-[clamp(2.4rem,6vw,4.6rem)] leading-[0.92] font-semibold tracking-[-0.045em]"
      >
        {title}
      </h2>
      <p className="mt-4 text-lg leading-8 text-mute">{copy}</p>
    </div>
  );
}

export function ProfileSection() {
  return (
    <section id="perfil" className="mx-auto w-full max-w-[1180px] px-5 py-20 md:px-8 md:py-28" aria-labelledby="perfil-titulo">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <SectionHeading
          id="perfil-titulo"
          index="01"
          eyebrow="Perfil"
          title="Ingeniería de producto, de la interfaz al dato."
          copy="Me especializo en frontend y backend. Construyo interfaces escalables, mantenibles y orientadas a la experiencia de uso."
        />
        <div className="panel flex gap-5 rounded-3xl p-5 sm:p-6">
          <Image
            src="/images/profile.jpg"
            alt="Retrato de Alexis Uziel Pavón"
            width={200}
            height={200}
            className="h-24 w-24 shrink-0 rounded-2xl object-cover sm:h-32 sm:w-32"
          />
          <div>
            <p className="font-display text-2xl leading-none font-semibold tracking-tight">{site.name}</p>
            <p className="mt-2 text-sm text-mute">{site.role}</p>
            <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-orange-soft uppercase">
              Full Stack JavaScript Developer · React.js
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 p-6 sm:p-8">
          <p className="text-lg leading-8 text-paper">
            Tengo un dominio fuerte de CSS y del diseño responsive. Trabajo con Tailwind CSS, Material UI
            y otras soluciones de interfaz enfocadas en usabilidad y rendimiento.
          </p>
          <p className="mt-4 text-base leading-7 text-mute">
            Soy autodidacta, creativo y proactivo, con buena comunicación y facilidad para trabajar en
            equipo. Me interesa el detalle del producto, proponer mejoras y construir soluciones que aporten
            valor al negocio y a quienes las usan.
          </p>
          <p className="mt-4 text-base leading-7 text-mute">
            En mis proyectos personales uso asistentes de IA, entre ellos Claude Code y Cursor. Hoy busco
            oportunidades como Frontend Developer.
          </p>
        </div>
        <ul className="grid gap-4">
          {principles.map((principle) => (
            <li key={principle.title} className="rounded-3xl border border-white/10 p-5">
              <h3 className="font-display text-2xl leading-none font-semibold">{principle.title}</h3>
              <p className="mt-3 text-sm leading-6 text-mute">{principle.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section id="proyectos" className="border-t border-white/10" aria-labelledby="proyectos-titulo">
      <div className="mx-auto w-full max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="proyectos-titulo"
            index="02"
            eyebrow="Proyectos"
            title="Casos con el alcance que está publicado."
            copy="Sistemas internos, ecommerce, landings y maquetas. Cada ficha usa el trabajo que publiqué en el portfolio, LinkedIn y GitHub."
          />
          <Link
            href="/proyectos"
            className="inline-flex h-11 shrink-0 items-center rounded-full border border-white/15 px-4 text-sm text-paper hover:bg-white/5"
          >
            Índice de casos
          </Link>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {cases.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} wide={index === 0} />
          ))}
        </div>

        <div className="mt-16">
          <h3 className="font-display text-3xl font-semibold tracking-tight">Laboratorio</h3>
          <p className="mt-3 max-w-2xl text-mute">
            Maquetaciones y ejercicios públicos. Están separados de los productos y sistemas de trabajo.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {laboratory.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={cases.length + index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ArchitectureSection() {
  return (
    <section id="arquitectura" className="border-t border-white/10" aria-labelledby="arquitectura-titulo">
      <div className="mx-auto w-full max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          id="arquitectura-titulo"
          index="03"
          eyebrow="Arquitectura"
          title="Una pila concreta, capa por capa."
          copy="Solo tecnologías que aparecen en mi perfil, en los repositorios o en los proyectos publicados."
        />
        <ol className="mt-12">
          {layers.map((layer) => (
            <li key={layer.title} className="grid gap-5 border-t border-white/10 py-8 md:grid-cols-[220px_1fr]">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-orange-soft">{layer.index}</p>
                <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight">{layer.title}</h3>
                <p className="mt-2 text-sm leading-6 text-mute">{layer.copy}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-2" aria-label={layer.title}>
                {layer.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-paper"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function TimelineSection() {
  return (
    <section id="trayectoria" className="border-t border-white/10" aria-labelledby="trayectoria-titulo">
      <div className="mx-auto w-full max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          id="trayectoria-titulo"
          index="04"
          eyebrow="Trayectoria"
          title="Dos estudios y una práctica pública continua."
          copy="Los cargos y las fechas salen de LinkedIn. El detalle técnico acompaña solo al tramo donde fue publicado."
        />
        <ol className="relative mt-12 grid gap-4 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-px before:bg-gradient-to-b before:from-orange before:via-violet before:to-cyan">
          {timeline.map((item) => (
            <li key={item.org} className="panel relative ml-8 rounded-3xl p-5 sm:p-7">
              <span className="absolute top-8 -left-[29px] h-3.5 w-3.5 rounded-full border border-orange bg-ink" aria-hidden="true" />
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-3xl leading-none font-semibold tracking-tight">
                  {item.href ? (
                    <a href={item.href} className="underline decoration-white/15 underline-offset-4 hover:decoration-orange">
                      {item.org}
                    </a>
                  ) : (
                    item.org
                  )}
                </h3>
                <p className="font-mono text-[11px] tracking-[0.14em] text-mute uppercase">{item.period}</p>
              </div>
              <p className="mt-3 text-sm text-orange-soft">
                {item.role} · {item.place}
              </p>
              <p className="mt-4 max-w-3xl leading-7 text-paper">{item.summary}</p>
              <ul className="mt-4 grid gap-2">
                {item.points.map((point) => (
                  <li key={point} className="pl-4 text-sm leading-6 text-mute [text-indent:-1rem] before:mr-2 before:text-orange before:content-['—']">
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FormationSection() {
  return (
    <section id="formacion" className="border-t border-white/10" aria-labelledby="formacion-titulo">
      <div className="mx-auto w-full max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          id="formacion-titulo"
          index="05"
          eyebrow="Formación"
          title="Camino autodidacta, con cursos publicados."
          copy="Me formé de manera autodidacta. Estas son las certificaciones y el programa que figuran en mi LinkedIn."
        />
        <ul className="mt-12 grid gap-3">
          {formation.map((item) => (
            <li
              key={item.title}
              className="grid gap-2 border-t border-white/10 py-5 sm:grid-cols-[140px_1fr_auto] sm:items-baseline sm:gap-6"
            >
              <p className="font-mono text-[11px] tracking-[0.16em] text-orange-soft uppercase">{item.kind}</p>
              <div>
                <h3 className="text-lg leading-7 text-paper">{item.title}</h3>
                <p className="text-sm text-mute">{item.org}</p>
              </div>
              <p className="font-mono text-xs text-mute">{item.period}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contacto" className="border-t border-white/10" aria-labelledby="contacto-titulo">
      <div className="mx-auto grid w-full max-w-[1180px] gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            id="contacto-titulo"
            index="06"
            eyebrow="Contacto"
            title="Escribime."
            copy="Busco oportunidades como Frontend Developer y sigo construyendo productos full stack."
          />
          <ul className="mt-8 grid gap-3 text-sm">
            <li>
              <a className="text-paper underline decoration-white/20 underline-offset-4 hover:decoration-orange" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="text-paper underline decoration-white/20 underline-offset-4 hover:decoration-orange" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </li>
            <li>
              <a className="text-paper underline decoration-white/20 underline-offset-4 hover:decoration-orange" href={site.github} target="_blank" rel="noopener noreferrer">
                GitHub
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </li>
            <li className="text-mute">{site.location}</li>
          </ul>
        </div>
        <div className="panel holo rounded-[28px] p-5 sm:p-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
