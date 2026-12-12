import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/use-auth";
import { recoverOracleAccess } from "@/lib/oracle-access.functions";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Configurar mi cuenta · Oráculo de Burlesque, Divas y Glamour" },
      {
        name: "description",
        content: "Inicia sesión para entrar a tu Oráculo de Burlesque, Divas y Glamour.",
      },
      {
        property: "og:title",
        content: "Configurar mi cuenta · Oráculo de Burlesque, Divas y Glamour",
      },
      {
        property: "og:description",
        content: "Inicia sesión para entrar a tu Oráculo de Burlesque, Divas y Glamour.",
      },
    ],
  }),
  component: AuthPage,
});

type View = "loading" | "signin" | "setpassword" | "sendlink" | "recover";

function AuthPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [view, setView] = useState<View>("loading");
  const [autoRedirected, setAutoRedirected] = useState(false);

  // Detect an invite/recovery token in the URL (supabase-js uses the hash
  // fragment by default). When present, show the set-password flow instead of
  // the sign-in form.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const h = window.location.hash ?? "";
    const s = window.location.search ?? "";
    const isSetup =
      h.includes("type=recovery") ||
      h.includes("type=invite") ||
      h.includes("type=signup") ||
      s.includes("type=recovery") ||
      s.includes("type=invite");
    setView(isSetup ? "setpassword" : "signin");
  }, []);

  // A signed-in user who is NOT coming from a setup link goes straight in.
  useEffect(() => {
    if (user && !loading && view !== "loading" && view !== "setpassword" && !autoRedirected) {
      setAutoRedirected(true);
      navigate({ to: "/oraculo" });
    }
  }, [user, loading, view, autoRedirected, navigate]);

  if (loading || view === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-dorado">Abriendo el telón…</p>
      </div>
    );
  }

  if (view === "setpassword") {
    return (
      <SetPasswordForm
        onDone={() => navigate({ to: "/oraculo" })}
        onBack={() => setView("signin")}
      />
    );
  }

  if (view === "sendlink") {
    return (
      <SendLinkForm
        onBack={() => setView("signin")}
        onSent={() => setView("signin")}
        onRecover={() => setView("recover")}
      />
    );
  }

  if (view === "recover") {
    return (
      <RecoverForm onDone={() => navigate({ to: "/oraculo" })} onBack={() => setView("signin")} />
    );
  }

  return <SignInForm onSendLink={() => setView("sendlink")} onRecover={() => setView("recover")} />;
}

/* ---------- Set password (after invite / recovery link) ---------- */
function SetPasswordForm({ onDone, onBack }: { onDone: () => void; onBack: () => void }) {
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (pw.length < 8) {
      setErr("Tu contraseña necesita al menos 8 caracteres, con letras y números.");
      return;
    }
    if (pw !== pw2) {
      setErr("Las contraseñas no coinciden.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    if (error) {
      const m = error.message.toLowerCase();
      setErr(
        m.includes("weak") || m.includes("easy to guess") || m.includes("pwned")
          ? "Esa contraseña es demasiado común. Elige una más fuerte: al menos 8 caracteres, con letras y números (mejor si sumas una mayúscula y un símbolo)."
          : "No pudimos guardar tu contraseña. Abre el enlace del email de nuevo.",
      );
      setBusy(false);
      return;
    }
    onDone();
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mx-auto w-full max-w-md">
        <p className="kicker">El telón se abre</p>
        <h1 className="ora-h1 mt-4 text-4xl">Crea tu contraseña</h1>
        <div className="ora-divider mt-5">
          <span className="ora-diamond" />
        </div>
        <p className="mt-6 text-marfil/85">
          Elige la contraseña con la que entrarás a tu oráculo cada día. La guardamos y te llevamos
          directo a tus cartas.
        </p>
        <form className="mt-8 space-y-4 text-left" onSubmit={submit}>
          <input
            type="password"
            required
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="Nueva contraseña (letras y números, mín. 8)"
            className="w-full rounded-lg border border-dorado/40 bg-negro/60 px-3 py-2 text-marfil outline-none focus:border-dorado"
          />
          <input
            type="password"
            required
            value={pw2}
            onChange={(e) => setPw2(e.target.value)}
            placeholder="Repite tu contraseña"
            className="w-full rounded-lg border border-dorado/40 bg-negro/60 px-3 py-2 text-marfil outline-none focus:border-dorado"
          />
          {err && <p className="text-sm text-red-300">{err}</p>}
          <button type="submit" disabled={busy} className="ora-pill ora-pill-solid w-full">
            {busy ? "Guardando…" : "Guardar y entrar a mi oráculo"}
          </button>
        </form>
        <button onClick={onBack} className="mt-5 text-sm text-dorado underline">
          Ya tengo contraseña, ingresar
        </button>
      </div>
    </div>
  );
}

/* ---------- Send a setup / recovery link ---------- */
function SendLinkForm({
  onBack,
  onSent,
  onRecover,
}: {
  onBack: () => void;
  onSent: () => void;
  onRecover: () => void;
}) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const redirectTo = typeof window !== "undefined" ? `${window.location.origin}/auth` : undefined;
    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim().toLowerCase(),
      redirectTo ? { redirectTo } : undefined,
    );
    setBusy(false);
    if (error) {
      setErr("No encontramos una cuenta con ese correo. ¿Lo escribiste bien?");
      return;
    }
    setSent(true);
    onSent();
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mx-auto w-full max-w-md">
        <p className="kicker">Tu cuenta de diva</p>
        <h1 className="ora-h1 mt-4 text-4xl">Envíame mi enlace de acceso</h1>
        <div className="ora-divider mt-5">
          <span className="ora-diamond" />
        </div>
        <p className="mt-6 text-marfil/85">
          Si ya compraste pero aún no configuras tu contraseña, escribe tu correo y te enviaremos un
          enlace para crearla y entrar a tu oráculo.
        </p>
        {sent ? (
          <p className="mt-8 rounded-lg border border-dorado/40 bg-negro/60 p-5 text-dorado-cl">
            ¡Listo! Revisa tu correo (incluido el spam) y abre el enlace para crear tu contraseña.
          </p>
        ) : (
          <form className="mt-8 space-y-4 text-left" onSubmit={submit}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Tu correo"
              className="w-full rounded-lg border border-dorado/40 bg-negro/60 px-3 py-2 text-marfil outline-none focus:border-dorado"
            />
            {err && <p className="text-sm text-red-300">{err}</p>}
            <button type="submit" disabled={busy} className="ora-pill ora-pill-solid w-full">
              {busy ? "Enviando…" : "Enviar mi enlace"}
            </button>
          </form>
        )}
        <p className="mt-5 text-sm text-marfil/65">
          ¿No te llegó ningún correo?{" "}
          <button onClick={onRecover} className="text-dorado underline">
            Recupera tu acceso sin email
          </button>
        </p>
        <button onClick={onBack} className="mt-3 text-sm text-dorado underline">
          Volver
        </button>
      </div>
    </div>
  );
}

/* ---------- Recover access without email (verify purchase server-side) ---------- */
function RecoverForm({ onDone, onBack }: { onDone: () => void; onBack: () => void }) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (pw.length < 8) {
      setErr("Tu contraseña necesita al menos 8 caracteres, con letras y números.");
      return;
    }
    if (pw !== pw2) {
      setErr("Las contraseñas no coinciden.");
      return;
    }
    setBusy(true);
    try {
      const res = await recoverOracleAccess({
        data: { email: email.trim().toLowerCase(), password: pw },
      });
      if (!res.ok) {
        setErr(res.error ?? "No pudimos recuperar tu acceso.");
        setBusy(false);
        return;
      }
      const ok = await signIn(email.trim().toLowerCase(), pw);
      setBusy(false);
      if (!ok) return;
      onDone();
    } catch {
      setErr("Algo salió mal. Intenta de nuevo.");
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mx-auto w-full max-w-md">
        <p className="kicker">Recupera tu acceso</p>
        <h1 className="ora-h1 mt-4 text-4xl">Ya pagué, pero no me llegó el correo</h1>
        <div className="ora-divider mt-5">
          <span className="ora-diamond" />
        </div>
        <p className="mt-6 text-marfil/85">
          Si compraste pero no puedes volver a la página de gracias y no te llegó ningún email,
          ingresa aquí el correo que usaste al pagar y crea una contraseña nueva. Verificamos tu
          compra y te damos acceso al instante — sin depender de que llegue ningún correo.
        </p>
        <form className="mt-8 space-y-4 text-left" onSubmit={submit}>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="El correo que usaste al pagar"
            className="w-full rounded-lg border border-dorado/40 bg-negro/60 px-3 py-2 text-marfil outline-none focus:border-dorado"
          />
          <input
            type="password"
            required
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="Crea tu contraseña (letras y números, mín. 8)"
            className="w-full rounded-lg border border-dorado/40 bg-negro/60 px-3 py-2 text-marfil outline-none focus:border-dorado"
          />
          <p className="text-xs text-marfil/60">
            Debe incluir letras y números (mínimo 8 caracteres). Si quieres una más segura, suma una
            mayúscula y un símbolo, por ejemplo Diva2027!
          </p>
          <input
            type="password"
            required
            value={pw2}
            onChange={(e) => setPw2(e.target.value)}
            placeholder="Repite tu contraseña"
            className="w-full rounded-lg border border-dorado/40 bg-negro/60 px-3 py-2 text-marfil outline-none focus:border-dorado"
          />
          {err && <p className="text-sm text-red-300">{err}</p>}
          <button type="submit" disabled={busy} className="ora-pill ora-pill-solid w-full">
            {busy ? "Verificando tu compra…" : "Crear mi acceso y entrar"}
          </button>
        </form>
        <button onClick={onBack} className="mt-5 text-sm text-dorado underline">
          Volver
        </button>
      </div>
    </div>
  );
}

/* ---------- Sign in ---------- */
function SignInForm({ onSendLink, onRecover }: { onSendLink: () => void; onRecover: () => void }) {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const f = new FormData(e.currentTarget as HTMLFormElement);
    try {
      await signIn(String(f.get("email")).trim().toLowerCase(), String(f.get("password")));
      setBusy(false);
      navigate({ to: "/oraculo" });
    } catch (error) {
      setBusy(false);
      setErr(error instanceof Error ? error.message : "Algo salió mal. Intenta de nuevo.");
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mx-auto w-full max-w-md">
        <p className="kicker">Tu cuenta de diva</p>
        <h1 className="ora-h1 mt-4 text-4xl">Configura tu acceso</h1>
        <div className="ora-divider mt-5">
          <span className="ora-diamond" />
        </div>
        <p className="mt-6 text-marfil/85">
          Si ya creaste tu contraseña al comprar, ingresa aquí para entrar a tu oráculo.
        </p>
        <form className="mt-8 space-y-4 text-left" onSubmit={submit}>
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
          {err && <p className="text-sm text-red-300">{err}</p>}
          <button type="submit" disabled={busy} className="ora-pill ora-pill-solid w-full">
            {busy ? "Entrando…" : "Entrar a mi oráculo"}
          </button>
        </form>
        <p className="mt-6 text-sm text-marfil/65">
          ¿Aún no configuras tu contraseña?{" "}
          <button onClick={onSendLink} className="text-dorado underline">
            Envíame mi enlace de acceso
          </button>
        </p>
        <p className="mt-3 text-sm text-marfil/65">
          ¿Compraste pero no te llegó ningún correo?{" "}
          <button onClick={onRecover} className="text-dorado underline">
            Recupera tu acceso sin email
          </button>
        </p>
        <p className="mt-3 text-sm text-marfil/65">
          <Link to="/" className="text-dorado underline">
            Volver al inicio
          </Link>
        </p>
      </div>
    </div>
  );
}
