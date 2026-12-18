import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { readCheckoutOrder } from "@/integrations/payments";
import type { CheckoutOrder } from "@/integrations/payments";
import { useAuth, checkOracleAccess, recordOraclePurchase } from "@/lib/use-auth";
import {
  provisionOracleBuyerWithPassword,
  recoverOracleAccess,
} from "@/lib/oracle-access.functions";
import { supabase } from "@/integrations/supabase/client";
import { TIRADAS_PRICE_ID } from "@/lib/oracle-checkout";

const TIRADAS_PDF_URL =
  "https://drive.google.com/file/d/1HREYCmG0tqidwBXpN_WERh5QkEiTZiMQ/view?usp=sharing";

export const Route = createFileRoute("/gracias")({
  head: () => ({
    meta: [
      { title: "Gracias · Oráculo de Burlesque, Divas y Glamour" },
      {
        name: "description",
        content:
          "Tu acceso al Oráculo de Burlesque, Divas y Glamour está listo. Crea tu contraseña y entra a tus cartas.",
      },
      { property: "og:title", content: "Gracias · Oráculo de Burlesque, Divas y Glamour" },
      {
        property: "og:description",
        content:
          "Tu acceso al Oráculo de Burlesque, Divas y Glamour está listo. Crea tu contraseña y entra a tus cartas.",
      },
    ],
  }),
  component: GraciasPage,
});

type Stage = "form" | "creating" | "signin" | "ok" | "failed";

function GraciasPage() {
  const { user, loading } = useAuth();
  const [order, setOrder] = useState<CheckoutOrder | null>(null);
  const [hasOrder, setHasOrder] = useState(false);
  const [stage, setStage] = useState<Stage>("form");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [err, setErr] = useState("");
  const [alreadyDone, setAlreadyDone] = useState(false);
  // Signed in right after paying (one-step access) — no password was created.
  const [fresh, setFresh] = useState(false);

  useEffect(() => {
    const ord = readCheckoutOrder();
    setOrder(ord);
    setHasOrder(Boolean(ord));
    // The paid order never carries the buyer (privacy), so the field starts
    // empty and the buyer types the email she used at payment.
    if (ord?.buyer?.email) setEmail(ord.buyer.email);
  }, []);

  // If the buyer is already signed in — either because the payment just opened
  // her session, or because she came back later — confirm access and skip the
  // password step entirely.
  useEffect(() => {
    if (loading || !user) return;
    let active = true;
    (async () => {
      try {
        const has = await checkOracleAccess();
        if (!active) return;
        if (has) {
          const justPaid = Boolean(readCheckoutOrder());
          setStage("ok");
          setFresh(justPaid);
          setAlreadyDone(!justPaid);
        }
      } catch {
        /* ignore */
      }
    })();
    return () => {
      active = false;
    };
  }, [user, loading]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErr("Escribe el correo que usaste al pagar.");
      return;
    }
    if (pw.length < 8) {
      setErr("Tu contraseña necesita al menos 8 caracteres, con letras y números.");
      return;
    }
    if (pw.length > 72) {
      setErr("Tu contraseña es demasiado larga: usa máximo 72 caracteres.");
      return;
    }
    if (pw !== pw2) {
      setErr("Las contraseñas no coinciden.");
      return;
    }
    setStage("creating");
    try {
      // 1) Normal case: the account was created when the payment went through.
      //    Verify the purchase server-side and set the chosen password.
      const rec = await recoverOracleAccess({
        data: { email: cleanEmail, password: pw },
      });

      if (!rec.ok) {
        // 2) No account yet, but this browser just completed a payment: create
        //    the account now with the chosen password.
        if (!order) {
          setErr(
            rec.error ??
              "No encontramos una compra con ese correo. Usa el mismo correo con el que pagaste.",
          );
          setStage("form");
          return;
        }
        const res = await provisionOracleBuyerWithPassword({
          data: {
            email: cleanEmail,
            name: order.buyer?.name,
            password: pw,
            orderId: order.orderId,
            amount: order.amount,
            currency: order.currency,
          },
        });
        if (!res.ok) {
          setErr(res.error ?? "No pudimos crear tu cuenta. Revisa el correo e intenta de nuevo.");
          setStage("form");
          return;
        }
      }

      // Sign in with the email + password just set.
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: pw,
      });
      if (signInError) {
        // Account ready but sign-in failed — fall back to the sign-in form.
        setStage("signin");
        return;
      }
      // Record the purchase as this signed-in user (in case provisioning race missed it).
      if (order) {
        await recordOraclePurchase({
          orderId: order.orderId,
          amount: order.amount,
          currency: order.currency,
        }).catch(() => null);
      }
      setStage("ok");
    } catch {
      setErr("Algo salió mal. Intenta de nuevo.");
      setStage("form");
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-dorado">Abriendo el telón…</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 py-16 text-center">
      <div className="mx-auto max-w-xl">
        <p className="kicker ora-anim-in">El telón se abre</p>
        <h1 className="ora-h1 mt-4 text-4xl sm:text-5xl ora-anim-in">
          Bienvenida a escena, <span style={{ fontStyle: "italic" }}>diva</span>.
        </h1>
        <div className="ora-divider mt-5">
          <span className="ora-diamond" />
        </div>
        <p className="mt-6 text-lg leading-relaxed text-marfil/90 ora-anim-in">
          {stage === "ok"
            ? "Tu pago está hecho y tu acceso al Oráculo de Burlesque, Divas y Glamour ya está activo. No necesitas crear ninguna contraseña: ya estás dentro."
            : "Tu pago está hecho y tu acceso al Oráculo de Burlesque, Divas y Glamour está listo. Crea tu contraseña ahora y entra a tus cartas — sin esperar ningún email."}
        </p>

        {stage === "ok" ? (
          <div className="mt-8 ora-anim-in">
            <p className="text-dorado-cl text-xl">
              {fresh
                ? "¡Listo, diva! Ya estás dentro."
                : alreadyDone
                  ? "Bienvenida de vuelta, diva. Tu acceso está activo."
                  : "¡Listo, diva! Tu acceso está activado."}
            </p>
            <p className="mt-3 text-sm text-marfil/70">
              {fresh
                ? "Tu cuenta quedó abierta en este dispositivo, así que no tienes que crear ninguna contraseña. Si quieres entrar desde otro celular o computador, usa tu correo en la página de acceso y crea tu clave ahí en un minuto."
                : "Te enviamos un correo de bienvenida con tu enlace de acceso. Guárdalo para volver a tus cartas siempre que quieras."}
            </p>
            <Link
              to="/oraculo"
              className="ora-pill ora-pill-solid mt-6 inline-block"
              style={{ textDecoration: "none" }}
            >
              Entrar a mi oráculo
            </Link>
          </div>
        ) : stage === "signin" ? (
          <div className="mt-8 text-left ora-anim-in">
            <p className="text-dorado-cl mb-4">
              Tu cuenta ya está creada. Ingresa con tu contraseña para entrar a tu oráculo.
            </p>
            <Link
              to="/auth"
              className="ora-pill ora-pill-solid inline-block"
              style={{ textDecoration: "none" }}
            >
              Ir a iniciar sesión
            </Link>
          </div>
        ) : (
          <form className="mt-8 mx-auto max-w-md space-y-4 text-left ora-anim-in" onSubmit={submit}>
            <div>
              <label htmlFor="buyer-email" className="mb-1 block text-sm text-dorado">
                Email (el que usaste al pagar)
              </label>
              <input
                id="buyer-email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className="w-full rounded-lg border border-dorado/40 bg-negro/60 px-3 py-2 text-marfil outline-none focus:border-dorado"
              />
              <p className="mt-1 text-xs text-marfil/60">
                Escríbelo tal como lo pusiste en el pago: así encontramos tu compra.
              </p>
            </div>
            <input
              type="password"
              required
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="Crea tu contraseña (letras y números, mín. 8)"
              className="w-full rounded-lg border border-dorado/40 bg-negro/60 px-3 py-2 text-marfil outline-none focus:border-dorado"
            />
            <p className="text-xs text-marfil/60">
              Debe incluir letras y números (mínimo 8 caracteres). Si quieres una más segura, suma
              una mayúscula y un símbolo, por ejemplo Diva2027!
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
            <button
              type="submit"
              disabled={stage === "creating"}
              className="ora-pill ora-pill-solid w-full"
            >
              {stage === "creating" ? "Creando tu acceso…" : "Crear mi contraseña y entrar"}
            </button>
          </form>
        )}

        {stage !== "ok" && (
          <p className="mt-5 text-sm text-marfil/65">
            ¿Ya pagaste antes y no puedes crear tu clave?{" "}
            <Link to="/auth" className="text-dorado underline">
              Recupera tu acceso aquí
            </Link>
          </p>
        )}

        {hasOrder && order ? (
          <div
            className="mx-auto mt-8 max-w-sm rounded-2xl p-6 text-left"
            style={{ border: "1px solid var(--dorado)" }}
          >
            <h2 className="kicker text-center">Tu orden</h2>
            <p className="mt-3 text-sm text-marfil/70">
              N.º de orden: <span className="text-dorado-cl">{order.orderId}</span>
            </p>
            <div className="mt-4 space-y-2">
              {order.lines.map((l, i) => (
                <div key={i} className="flex items-center justify-between gap-3">
                  <span className="text-base text-marfil/90">{l.name}</span>
                  <span className="text-dorado-cl font-semibold">
                    {order.currency} {l.unitAmount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div
              className="mt-4 flex items-center justify-between border-t pt-4"
              style={{ borderColor: "oklch(0.78 0.13 85 / 35%)" }}
            >
              <span className="text-sm uppercase tracking-widest text-dorado">Total</span>
              <span className="text-lg font-bold text-dorado-cl">
                {order.currency} {order.amount.toFixed(2)}
              </span>
            </div>
          </div>
        ) : null}

        {/* Manual de Tiradas PDF — only when the bump was purchased */}
        {hasOrder && order && order.lines.some((l) => l.priceId === TIRADAS_PRICE_ID) ? (
          <div
            className="mx-auto mt-8 max-w-md rounded-2xl p-6 text-center ora-anim-in"
            style={{ border: "1px solid var(--dorado)", background: "rgba(110,20,35,.30)" }}
          >
            <h2 className="kicker">Tu Manual de Tiradas</h2>
            <p className="mt-4 text-sm text-marfil/85">
              Como sumaste el{" "}
              <span className="text-dorado-cl font-semibold">Manual de Tiradas del Oráculo</span> a
              tu compra, aquí tienes tu enlace para descargarlo y empezar a sacarle todo el jugo a
              tus tres tiradas:
            </p>
            <a
              href={TIRADAS_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ora-pill ora-pill-solid mt-5 inline-block"
              style={{ textDecoration: "none" }}
            >
              Descargar el Manual de Tiradas
            </a>
            <p className="mt-3 text-xs text-marfil/60">
              Se abre en una nueva pestaña. Guárdalo para consultarlo siempre que quieras.
            </p>
          </div>
        ) : null}

        {/* Permanent access link + welcome email notice */}
        <div
          className="mx-auto mt-8 max-w-md rounded-2xl p-6 text-center"
          style={{ border: "1px solid var(--dorado)", background: "rgba(58,21,64,.35)" }}
        >
          <h2 className="kicker">Guarda tu enlace de acceso</h2>
          <p className="mt-4 text-sm text-marfil/85">
            Te enviamos un{" "}
            <span className="text-dorado-cl font-semibold">correo de bienvenida</span> con el enlace
            para entrar a tu oráculo. Guárdalo: cada vez que quieras volver a tus cartas, entra
            desde ahí o desde este enlace permanente:
          </p>
          <p
            className="mt-4 break-all rounded-lg px-4 py-3 text-sm font-semibold text-dorado-cl"
            style={{ background: "var(--negro)", border: "1px solid rgba(201,162,77,.4)" }}
          >
            {typeof window !== "undefined" ? window.location.origin : ""}/auth
          </p>
          <p className="mt-3 text-xs text-marfil/60">
            {fresh
              ? "Ahí mismo puedes crear tu contraseña cuando quieras (con tu correo), sin depender de ningún email. Guárdalo para volver a tus cartas desde cualquier dispositivo."
              : "Ingresa con tu correo y la contraseña que acabas de crear. Si alguna vez la olvidas, ahí mismo puedes recuperarla sin depender de ningún email."}
          </p>
        </div>

        <p className="mt-8 text-lg italic text-marfil/85">
          El mazo ya está barajado. La diva que llevas dentro te espera detrás del gran telón.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4">
          <Link
            to="/"
            className="ora-pill ora-pill-ghost"
            style={{ textDecoration: "none", display: "inline-block" }}
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
