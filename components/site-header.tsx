"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07080b]/88 backdrop-blur-md">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-2 focus:text-ink"
      >
        Saltar al contenido
      </a>
      <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="Inicio, Alexis Uziel Pavón">
          <span className="relative grid h-8 w-8 place-items-center" aria-hidden="true">
            <span className="absolute left-1 top-4 h-1.5 w-1.5 rounded-full bg-orange" />
            <span className="absolute right-1 top-1.5 h-1.5 w-1.5 rounded-full bg-violet" />
            <span className="absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.22em] text-paper">AUP // NEXO</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Secciones">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-mute transition-colors hover:text-paper"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#contacto"
            className="hidden h-10 items-center rounded-full bg-orange px-4 text-sm font-semibold text-[#1a0c07] transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Contacto
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
            <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
              <span className={`h-px bg-paper transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px bg-paper transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="menu-movil"
          className="border-t border-white/10 bg-[#07080b] px-5 py-4 lg:hidden"
          aria-label="Secciones"
        >
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex h-12 items-center border-b border-white/10 text-lg text-paper"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-xs tracking-[0.16em] text-mute uppercase">
            {site.location}
          </p>
        </nav>
      ) : null}
    </header>
  );
}
