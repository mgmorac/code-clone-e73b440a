import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="px-5 py-12 text-center">
      <div className="ora-divider mb-4">
        <span className="ora-diamond" />
      </div>
      <p className="text-sm tracking-[0.3em] text-dorado/70">
        ORÁCULO DE BURLESQUE · DIVAS Y GLAMOUR
      </p>
      <p className="mt-4 text-sm text-marfil/70">
        ¿Ya compraste?{" "}
        <Link to="/auth" className="text-dorado-cl underline">
          Inicia sesión para activar tu acceso
        </Link>
      </p>
      <p className="mt-3 text-xs text-marfil/50">
        © 2026 · Hecho con brillo, plumas y Soberanía Escénica.
      </p>
    </footer>
  );
}
