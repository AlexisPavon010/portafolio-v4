import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/page-transition";
import { ProjectCard } from "@/components/project-card";
import { cases, laboratory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Casos de estudio de Alexis Uziel Pavón: sistemas, ecommerce, landings y maquetaciones públicas.",
  alternates: { canonical: "/proyectos" },
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-[1180px] px-5 py-16 md:px-8 md:py-24">
        <p className="font-mono text-[11px] tracking-[0.22em] text-orange-soft uppercase">Índice</p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(3rem,8vw,6rem)] leading-[0.9] font-semibold tracking-[-0.045em]">
          Proyectos
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-mute">
          Sistemas, productos y ejercicios públicos. Cada caso abre el detalle de lo que está documentado.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {cases.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} wide={index === 0} />
          ))}
        </div>
        <h2 className="mt-16 font-display text-4xl font-semibold tracking-tight">Laboratorio</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {laboratory.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={cases.length + index} />
          ))}
        </div>
        <Link href="/" className="mt-10 inline-flex text-sm text-mute underline underline-offset-4">
          Volver al inicio
        </Link>
      </div>
    </PageTransition>
  );
}
