import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/lib/content";

export function ProjectCard({
  project,
  index,
  wide = false,
}: {
  project: Project;
  index: number;
  wide?: boolean;
}) {
  return (
    <article className={`panel flex h-full flex-col rounded-3xl p-5 sm:p-6 ${wide ? "md:col-span-2" : ""}`}>
      <div className={wide ? "grid gap-8 md:grid-cols-[1.3fr_0.7fr]" : "flex h-full flex-col"}>
        <div>
          <div className="flex items-center justify-between gap-3 font-mono text-[11px] tracking-[0.16em] text-mute uppercase">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span>{project.kind}</span>
          </div>
          <h3 className="mt-6 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[0.92] font-semibold tracking-[-0.04em]">
            <Link href={`/proyectos/${project.slug}`} className="rounded-sm">
              <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
                <span className="block transition-colors hover:text-orange-soft">{project.title}</span>
              </ViewTransition>
            </Link>
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-7 text-mute">{project.summary}</p>
        </div>
        <div className={wide ? "" : "mt-6"}>
          <p className="font-mono text-[11px] tracking-[0.16em] text-mute uppercase">{project.period}</p>
          <p className="mt-2 text-sm text-paper">{project.context}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologías">
            {project.stack.slice(0, wide ? project.stack.length : 4).map((item) => (
              <li key={item} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-mute">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-4 text-sm">
            <Link
              href={`/proyectos/${project.slug}`}
              className="font-semibold text-orange-soft underline decoration-orange/40 underline-offset-4"
            >
              Caso de estudio
            </Link>
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-paper underline decoration-white/20 underline-offset-4 hover:decoration-orange"
              >
                {link.label}
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
