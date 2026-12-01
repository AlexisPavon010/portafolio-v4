"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/content";

export function ContactForm() {
  const [ready, setReady] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("nombre") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("mensaje") ?? "").trim();
    const subject = encodeURIComponent(`Contacto de ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setReady(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-mute" htmlFor="nombre">
          Nombre
          <input
            id="nombre"
            name="nombre"
            required
            autoComplete="name"
            className="h-12 rounded-xl border border-white/15 bg-ink px-3 text-base text-paper"
          />
        </label>
        <label className="grid gap-2 text-sm text-mute" htmlFor="email">
          Email
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="h-12 rounded-xl border border-white/15 bg-ink px-3 text-base text-paper"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm text-mute" htmlFor="mensaje">
        Mensaje
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={6}
          className="rounded-xl border border-white/15 bg-ink px-3 py-3 text-base text-paper"
        />
      </label>
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex h-12 items-center rounded-full bg-orange px-5 text-sm font-semibold text-[#1a0c07]"
        >
          Preparar correo
        </button>
        <p className="text-sm text-mute" role="status">
          {ready
            ? "Preparé el mensaje en tu aplicación de correo."
            : "Abre tu aplicación de correo con el mensaje listo."}
        </p>
      </div>
    </form>
  );
}
