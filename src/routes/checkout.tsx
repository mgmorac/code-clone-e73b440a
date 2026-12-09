import { createFileRoute } from "@tanstack/react-router";
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  PaymentCheckoutBlock,
  isCheckoutReturn,
  type CheckoutFields,
} from "@/integrations/payments";
import { writeOracleSelection } from "@/lib/oracle-checkout";
import { trackCheckoutPurchase } from "@/lib/crm-tracking";
import { provisionOracleBuyer } from "@/lib/oracle-access.functions";
import type { CheckoutOrder } from "@/integrations/payments";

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
          "Completa tu acceso al Oráculo de Burlesque, Divas y Glamour: 37 cartas con su lectura profunda y 3 tiradas.",
      },
      { property: "og:title", content: "Finalizar compra · Oráculo de Burlesque, Divas y Glamour" },
      {
        property: "og:description",
        content:
          "Completa tu acceso al Oráculo de Burlesque, Divas y Glamour: 37 cartas con su lectura profunda y 3 tiradas.",
      },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const navigate = useNavigate();
  const [provisioning, setProvisioning] = useState(false);
  const [ready, setReady] = useState(false);

  // Default checkout mode: this page prepares the oracle selection itself, so
  // the Tiradas upsell product is never listed as a purchasable line here.
  // On a payment return, keep the existing selection untouched.
  useEffect(() => {
    if (!isCheckoutReturn()) writeOracleSelection();
    setReady(true);
  }, []);

  // After a successful payment, track the purchase in the CRM and go to
  // /gracias, where the buyer creates their password and we provision their
  // account — no email round-trip needed.
  async function handlePaid(order: CheckoutOrder) {
    setProvisioning(true);
    // Fire the CRM tracking event first (best-effort).
    try {
      const buyerName = order.buyer?.name;
      trackCheckoutPurchase({
        name: buyerName ? buyerName : undefined,
        email: order.buyer?.email ?? "",
      });
    } catch {
      /* tracking is best-effort; never block the purchase */
    }
    // Provision the buyer's account NOW, at payment time — not just on
    // /gracias. This way, even if the buyer closes the tab before reaching
    // /gracias, the account + purchase already exist and they can recover
    // access from /auth without depending on email delivery.
    try {
      await provisionOracleBuyer({
        data: {
          email: order.buyer?.email ?? "",
          name: order.buyer?.name,
          orderId: order.orderId,
          amount: order.amount,
          currency: order.currency,
        },
      });
    } catch {
      /* still go to /gracias; the password flow there also provisions */
    }
    setProvisioning(false);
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
            Oráculo de Burlesque, Divas y Glamour — 37 cartas ilustradas con su lectura profunda y 3
            tiradas.{" "}
            <span className="text-dorado-cl font-semibold">
              Precio lanzamiento USD 11 <span className="text-marfil/70">(Val ref. USD 27)</span>
            </span>
          </p>
          <p className="mx-auto mt-3 max-w-lg text-sm text-marfil/65">
            Completa tu pago con tu nombre y correo. Al terminar, crearás tu contraseña y entrarás
            al oráculo — sin esperar ningún email. Además te llegará un correo de bienvenida con tu
            enlace de acceso permanente para volver a tus cartas siempre que quieras.
          </p>
        </div>

        <div className="mx-auto mt-10 w-full max-w-5xl rounded-2xl p-4 ora-card md:p-6">
          {ready && <PaymentCheckoutBlock fields={ORACLE_FIELDS} onSuccess={handlePaid} />}
          {provisioning && (
            <p className="mt-4 text-center text-sm text-dorado">Activando tu acceso…</p>
          )}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="ora-pill ora-pill-ghost"
            style={{ textDecoration: "none", display: "inline-block" }}
          >
            ← Volver a la página de venta
          </Link>
        </div>
      </div>
    </div>
  );
}
