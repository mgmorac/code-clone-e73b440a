import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { PaymentCheckoutBlock, type CheckoutFields } from "@/integrations/payments";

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
        <div className="mx-auto mt-10 w-full max-w-5xl rounded-2xl p-4 md:p-6 ora-card">
          <PaymentCheckoutBlock checkoutMode="all" fields={ORACLE_FIELDS} />
        </div>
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
