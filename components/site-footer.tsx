import Link from "next/link";
import { site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-6 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-mono text-[11px] tracking-[0.22em] text-orange-soft">AUP // NEXO</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-mute">
            NEXO es el ecosistema digital de {site.name}. Full Stack Developer en {site.location}.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <li>
            <a className="text-paper underline decoration-white/20 underline-offset-4 hover:decoration-orange" href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a className="text-paper underline decoration-white/20 underline-offset-4 hover:decoration-orange" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="text-paper underline decoration-white/20 underline-offset-4 hover:decoration-orange" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </li>
          <li>
            <Link className="text-paper underline decoration-white/20 underline-offset-4 hover:decoration-orange" href="/proyectos">
              Casos
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
