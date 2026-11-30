import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { readCheckoutOrder } from "@/integrations/payments";
import type { CheckoutOrder } from "@/integrations/payments";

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
  const [order, setOrder] = useState<CheckoutOrder | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOrder(readCheckoutOrder());
    setReady(true);
  }, []);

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
