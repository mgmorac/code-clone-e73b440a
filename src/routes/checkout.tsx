import { createFileRoute } from "@tanstack/react-router";
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PaymentCheckoutBlock, type CheckoutFields } from "@/integrations/payments";
import { useAuth, recordOraclePurchase } from "@/lib/use-auth";

// Hide the postal/ZIP code from the checkout address. Kept module-level so the
// block sees a stable `fields` object and does not remount mid-payment.
const ORACLE_FIELDS: CheckoutFields = { address: { zip: "hidden" } };

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Finalizar compra · Oráculo de Burlesque, Divas y Glamour" },
      {
        name: "description",
        content:
          "Completa tu acceso al Oráculo de Burlesque, Divas y Glamour: 37 cartas, 3 tiradas y el librito completo.",
      },
      { property: "og:title", content: "Finalizar compra · Oráculo de Burlesque, Divas y Glamour" },
      {
        property: "og:description",
        content:
          "Completa tu acceso al Oráculo de Burlesque, Divas y Glamour: 37 cartas, 3 tiradas y el librito completo.",
      },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [recording, setRecording] = useState(false);

  // After a successful payment, record the purchase for the signed-in user,
  // then go to /gracias. The buyer must be signed in before paying.
  async function handlePaid(order: { orderId: string; amount: number; currency: string }) {
    setRecording(true);
    try {
      await recordOraclePurchase({
        orderId: order.orderId,
        amount: order.amount,
        currency: order.currency,
      });
    } catch {
      /* still go to thanks; access may already exist */
    } finally {
      setRecording(false);
    }
    navigate({ to: "/gracias" });
  }

  return (
    <div className="min-h-screen px-5 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="kicker">El telón se abre</p>
          <h1 className="ora-h1 mt-3 text-4xl sm:text-5xl">Tu entrada a la diva que eres</h1>
          <div className="ora-divider mt-4">
            <span className="ora-diamond" />
          </div>
          <p className="mx-auto mt-4 max-w-xl text-lg text-marfil/80">
            Oráculo de Burlesque, Divas y Glamour — 37 cartas ilustradas, 3 tiradas y el librito
            completo. Precio de lanzamiento:{" "}
            <span className="text-dorado-cl font-semibold">17 USD</span>.
          </p>
        </div>

        {loading ? (
          <p className="mt-16 text-center text-marfil/60">Cargando…</p>
        ) : !user ? (
          <AuthGate />
        ) : (
          <div className="mx-auto mt-10 w-full max-w-5xl rounded-2xl p-4 ora-card md:p-6">
            <p className="mb-4 text-center text-sm text-marfil/70">
              Comprando como <span className="text-dorado-cl">{user.email}</span>
            </p>
            <PaymentCheckoutBlock
              checkoutMode="all"
              fields={ORACLE_FIELDS}
              onSuccess={handlePaid}
            />
            {recording && (
              <p className="mt-4 text-center text-sm text-dorado">
                Activando tu acceso al oráculo…
              </p>
            )}
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="ora-pill ora-pill-ghost"
            style={{ textDecoration: "none", display: "inline-block" }}
          >
            ← Volver al oráculo
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ---------- Auth gate (shown when not signed in) ---------- */
function AuthGate() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [needsConfirm, setNeedsConfirm] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setNeedsConfirm(false);
    setBusy(true);
    try {
      if (mode === "up") {
        await signUp(email, password);
        setNeedsConfirm(true);
      } else {
        await signIn(email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Algo salió mal.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto mt-10 max-w-md">
      <div className="ora-card p-7" style={{ borderColor: "var(--dorado)" }}>
        <p className="kicker text-center">{mode === "in" ? "Inicia sesión" : "Crea tu cuenta"}</p>
        <h2 className="ora-h2 mt-2 text-center text-2xl">
          {mode === "in" ? "Bienvenida de vuelta, diva" : "Tu cuenta de diva"}
        </h2>
        <p className="mt-3 text-center text-sm text-marfil/70">
          Necesitas una cuenta para vincular tu compra y acceder al oráculo desde cualquier
          dispositivo.
        </p>

        <form className="mt-6 space-y-4 text-left" onSubmit={submit}>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-dorado">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-dorado/40 bg-negro/60 px-3 py-2 text-marfil outline-none focus:border-dorado"
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-dorado">Contraseña</span>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-dorado/40 bg-negro/60 px-3 py-2 text-marfil outline-none focus:border-dorado"
            />
          </label>
          {error && <p className="text-sm text-red-400">{error}</p>}
          {needsConfirm && (
            <p className="text-sm text-dorado-cl">
              Te enviamos un email de confirmación. Revisa tu bandeja y vuelve para ingresar.
            </p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="ora-pill ora-pill-solid w-full"
            style={{ fontSize: 14 }}
          >
            {busy ? "Un momento…" : mode === "in" ? "Ingresar" : "Crear cuenta"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-marfil/70">
          {mode === "in" ? "¿Aún no tienes cuenta?" : "¿Ya tienes cuenta?"}{" "}
          <button
            className="text-dorado-cl underline"
            onClick={() => {
              setMode(mode === "in" ? "up" : "in");
              setError("");
              setNeedsConfirm(false);
            }}
          >
            {mode === "in" ? "Créala aquí" : "Inicia sesión"}
          </button>
        </p>
      </div>
    </div>
  );
}
