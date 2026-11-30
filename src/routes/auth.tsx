import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/use-auth";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Configurar mi cuenta · Oráculo de Burlesque, Divas y Glamour" },
      {
        name: "description",
        content: "Inicia sesión para entrar a tu Oráculo de Burlesque, Divas y Glamour.",
      },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const { signIn } = useAuth();
  return <SignInForm signIn={signIn} />;
}

function SignInForm({ signIn }: { signIn: (e: string, p: string) => Promise<boolean> }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mx-auto max-w-md w-full">
        <p className="kicker">Tu cuenta de diva</p>
        <h1 className="ora-h1 mt-4 text-4xl">Configura tu acceso</h1>
        <div className="ora-divider mt-5">
          <span className="ora-diamond" />
        </div>
        <p className="mt-6 text-marfil/85">
          Si ya configuraste tu contraseña con el email que te enviamos al pagar, ingresa aquí para
          entrar a tu oráculo.
        </p>
        <form
          className="mt-8 space-y-4 text-left"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            signIn(String(f.get("email")), String(f.get("password")));
          }}
        >
          <input
            name="email"
            type="email"
            required
            placeholder="Email"
            className="w-full rounded-lg border border-dorado/40 bg-negro/60 px-3 py-2 text-marfil outline-none focus:border-dorado"
          />
          <input
            name="password"
            type="password"
            required
            placeholder="Contraseña"
            className="w-full rounded-lg border border-dorado/40 bg-negro/60 px-3 py-2 text-marfil outline-none focus:border-dorado"
          />
          <button type="submit" className="ora-pill ora-pill-solid w-full">
            Entrar a mi oráculo
          </button>
        </form>
        <p className="mt-6 text-sm text-marfil/65">
          ¿Aún no configuras tu contraseña? Revisa el email que te enviamos al pagar.{" "}
          <Link to="/" className="text-dorado underline">
            Volver al inicio
          </Link>
        </p>
      </div>
    </div>
  );
}
