import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-[1180px] flex-col justify-center px-5 py-20 md:px-8">
      <p className="font-mono text-[11px] tracking-[0.22em] text-orange-soft uppercase">404</p>
      <h1 className="mt-3 font-display text-6xl font-semibold tracking-tight">Esta ruta no existe.</h1>
      <p className="mt-4 max-w-md text-mute">El enlace no corresponde a ninguna sección del ecosistema.</p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 w-fit items-center rounded-full bg-orange px-5 text-sm font-semibold text-[#1a0c07]"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
