import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { PageTransition } from "@/components/page-transition";
import { getNeighbors, getProject, projects } from "@/lib/content";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Proyecto" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/proyectos/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/proyectos/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { previous, next } = getNeighbors(project.slug);

  return (
    <PageTransition>
      <article className="mx-auto w-full max-w-[1180px] px-5 py-16 md:px-8 md:py-24">
        <nav aria-label="Miga de pan" className="text-sm text-mute">
          <Link href="/" className="underline decoration-white/20 underline-offset-4 hover:text-paper">
            Inicio
          </Link>
          <span aria-hidden="true"> · </span>
          <Link href="/proyectos" className="underline decoration-white/20 underline-offset-4 hover:text-paper">
            Proyectos
          </Link>
        </nav>

        <p className="mt-8 font-mono text-[11px] tracking-[0.2em] text-orange-soft uppercase">
          {project.kind} · {project.period}
        </p>
        <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(3.2rem,8vw,7rem)] leading-[0.88] font-semibold tracking-[-0.05em]">
            {project.title}
          </h1>
        </ViewTransition>
        <p className="mt-4 text-sm text-mute">{project.context}</p>
        <p className="mt-8 max-w-3xl text-xl leading-9 text-paper">{project.summary}</p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <section aria-labelledby="trabajo-titulo">
            <h2 id="trabajo-titulo" className="font-display text-3xl font-semibold tracking-tight">
              Qué está publicado
            </h2>
            <ul className="mt-5 grid gap-3">
              {project.work.map((item) => (
                <li key={item} className="border-t border-white/10 pt-3 text-base leading-7 text-mute">
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <aside className="panel holo h-fit rounded-3xl p-5 sm:p-6">
            <h2 className="font-mono text-[11px] tracking-[0.18em] text-mute uppercase">Stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="rounded-full border border-white/10 px-3 py-1.5 text-sm">
                  {item}
                </li>
              ))}
            </ul>
            {project.links.length > 0 ? (
              <div className="mt-6 flex flex-col gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center rounded-full bg-orange px-4 text-sm font-semibold text-[#1a0c07]"
                  >
                    {link.label}
                    <span className="sr-only"> (se abre en una pestaña nueva)</span>
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-sm leading-6 text-mute">
                No hay un enlace público verificado para este proyecto.
              </p>
            )}
          </aside>
        </div>

        <nav className="mt-16 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2" aria-label="Otros casos">
          {previous ? (
            <Link href={`/proyectos/${previous.slug}`} className="rounded-2xl border border-white/10 p-4 hover:bg-white/[0.03]">
              <span className="font-mono text-[11px] tracking-[0.16em] text-mute uppercase">Anterior</span>
              <span className="mt-2 block font-display text-2xl font-semibold">{previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/proyectos/${next.slug}`}
              className="rounded-2xl border border-white/10 p-4 text-left hover:bg-white/[0.03] sm:text-right"
            >
              <span className="font-mono text-[11px] tracking-[0.16em] text-mute uppercase">Siguiente</span>
              <span className="mt-2 block font-display text-2xl font-semibold">{next.title}</span>
            </Link>
          ) : null}
        </nav>
      </article>
    </PageTransition>
  );
}
