import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { readCheckoutOrder } from "@/integrations/payments";
import type { CheckoutOrder } from "@/integrations/payments";
import { useAuth, checkOracleAccess, recordOraclePurchase } from "@/lib/use-auth";

export const Route = createFileRoute("/gracias")({
  head: () => ({
    meta: [
      { title: "Gracias · Oráculo de Burlesque, Divas y Glamour" },
      {
        name: "description",
        content:
          "Tu acceso al Oráculo de Burlesque, Divas y Glamour está listo. Bienvenida a escena, diva.",
      },
      { property: "og:title", content: "Gracias · Oráculo de Burlesque, Divas y Glamour" },
      {
        property: "og:description",
        content:
          "Tu acceso al Oráculo de Burlesque, Divas y Glamour está listo. Bienvenida a escena, diva.",
      },
    ],
  }),
  component: GraciasPage,
});

function GraciasPage() {
  const { user, loading } = useAuth();
  const [order, setOrder] = useState<CheckoutOrder | null>(null);
  const [ready, setReady] = useState(false);
  const [accessState, setAccessState] = useState<"checking" | "ok" | "fixing" | "failed">(
    "checking",
  );

  useEffect(() => {
    const ord = readCheckoutOrder();
    setOrder(ord);
  }, []);

  // Backup activation: if the buyer is signed in but the purchase didn't
  // record (e.g. they closed the tab right after paying), re-record it from
  // the order the browser still holds, then confirm access.
  useEffect(() => {
    if (loading || !user || !order) return;
    let active = true;
    (async () => {
      try {
        const has = await checkOracleAccess();
        if (!active) return;
        if (has) {
          setAccessState("ok");
          setReady(true);
          return;
        }
        setAccessState("fixing");
        await recordOraclePurchase({
          orderId: order.orderId,
          amount: order.amount,
          currency: order.currency,
        });
        if (!active) return;
        const ok = await checkOracleAccess();
        if (!active) return;
        setAccessState(ok ? "ok" : "failed");
      } catch {
        if (active) setAccessState("failed");
      } finally {
        if (active) setReady(true);
      }
    })();
    return () => {
      active = false;
    };
  }, [user, loading, order]);

  const fixing = accessState === "fixing";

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
          Tu acceso al Oráculo de Burlesque, Divas y Glamour está listo. El mazo ya es tuyo: 37
          cartas, 3 tiradas y el librito completo te esperan para reconectar cada día con tu
          sensualidad, tu placer y tu magnetismo.
        </p>

        {fixing && (
          <p className="mt-6 text-sm text-dorado ora-anim-in">Activando tu acceso al oráculo…</p>
        )}

        {accessState === "failed" && user && (
          <div
            className="mt-6 mx-auto max-w-md rounded-xl p-5 text-left text-sm"
            style={{ border: "1px solid oklch(0.78 0.13 85 / 50%)" }}
          >
            <p className="text-dorado-cl font-semibold">Tu pago está hecho, diva.</p>
            <p className="mt-2 text-marfil/80">
              Estamos activando tu acceso. Si tarda más de unos minutos, escríbenos y lo confirmamos
              manualmente.
            </p>
          </div>
        )}

        {ready && order ? (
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

        <p className="mt-8 text-lg italic text-marfil/85">
          El mazo ya está barajado. La diva que llevas dentro te espera detrás del gran telón.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4">
          <Link
            to="/oraculo"
            className="ora-pill ora-pill-solid"
            style={{ textDecoration: "none", display: "inline-block" }}
          >
            Entrar a mi oráculo
          </Link>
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
