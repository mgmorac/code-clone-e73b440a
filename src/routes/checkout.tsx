import { createFileRoute } from "@tanstack/react-router";
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PaymentCheckoutBlock, isCheckoutReturn } from "@/integrations/payments";
import { supabase } from "@/integrations/supabase/client";
import { ORACLE_PRICE_ID, TIRADAS_PRICE_ID } from "@/lib/oracle-checkout";
import { trackCheckoutPurchase } from "@/lib/crm-tracking";
import { provisionOracleBuyer } from "@/lib/oracle-access.functions";
import type { CheckoutOrder } from "@/integrations/payments";

const SELECTION_KEY = "vibe.checkout.selection.v1";

// Order-bump product details (display only — the real price comes from the
// configured product, looked up by priceId at checkout time).
const BUMP_NAME = "Manual de Tiradas del Oráculo";
const BUMP_PRICE = 6;

type Selection = { items: Array<{ priceId: string; quantity: number }> };

function readSelection(): Selection | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SELECTION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Selection;
    if (!parsed || !Array.isArray(parsed.items)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeSelection(includeBump: boolean) {
  if (typeof window === "undefined") return;
  const items: Array<{ priceId: string; quantity: number }> = [
    { priceId: ORACLE_PRICE_ID, quantity: 1 },
  ];
  if (includeBump) items.push({ priceId: TIRADAS_PRICE_ID, quantity: 1 });
  try {
    window.localStorage.setItem(SELECTION_KEY, JSON.stringify({ items }));
  } catch {
    /* ignore quota / private mode */
  }
}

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
  const [bump, setBump] = useState(false);
  const [ready, setReady] = useState(false);

  // Default checkout mode: this page prepares the oracle selection itself.
  // On a payment return, keep the existing selection untouched so the block
  // can finish the payment; otherwise start with the oracle only.
  useEffect(() => {
    if (!isCheckoutReturn()) {
      writeSelection(false);
      setBump(false);
    } else {
      const sel = readSelection();
      setBump(Boolean(sel?.items.some((i) => i.priceId === TIRADAS_PRICE_ID)));
    }
    setReady(true);
  }, []);

  function toggleBump() {
    const next = !bump;
    // Persist the new selection BEFORE changing the block key, so the remount
    // reads the updated items.
    writeSelection(next);
    setBump(next);
  }

  // After a successful payment: track the purchase, create the buyer's account
  // and open her session right here, so she lands inside the oracle without a
  // second step (no password to create, no email to wait for).
  async function handlePaid(order: CheckoutOrder) {
    setProvisioning(true);
    try {
      const buyerName = order.buyer?.name;
      trackCheckoutPurchase({
        name: buyerName ? buyerName : undefined,
        email: order.buyer?.email ?? "",
      });
    } catch {
      /* tracking is best-effort; never block the purchase */
    }

    let tokenHash: string | null = null;
    try {
      const res = await provisionOracleBuyer({
        data: {
          email: order.buyer?.email ?? "",
          name: order.buyer?.name,
          orderId: order.orderId,
          amount: order.amount,
          currency: order.currency,
        },
      });
      tokenHash = res?.tokenHash ?? null;
    } catch {
      /* still go to /gracias; the password flow there also provisions */
    }

    // Sign the buyer in with the one-time token. If this fails, /gracias still
    // offers the password step as a fallback.
    if (tokenHash) {
      try {
        const { error } = await supabase.auth.verifyOtp({
          type: "magiclink",
          token_hash: tokenHash,
        });
        if (error) console.error("[checkout] auto sign-in failed:", error.message);
      } catch (e) {
        console.error("[checkout] auto sign-in threw:", e);
      }
    }

    setProvisioning(false);
    navigate({ to: "/gracias" });
  }

  // Remount the block whenever the bump toggles, so it reads the new selection.
  const blockKey = bump ? "oracle-with-bump" : "oracle-only";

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
            Completa tu pago con tu nombre y correo. Al terminar entras directo al oráculo, ya
            dentro de tu cuenta — sin crear contraseña y sin esperar ningún email. Además te llegará
            un correo de bienvenida con tu enlace de acceso permanente para volver a tus cartas
            siempre que quieras.
          </p>
        </div>

        {/* Order bump — add the Tiradas manual to this same payment */}
        <div className="mx-auto mt-8 max-w-5xl">
          <button
            type="button"
            onClick={toggleBump}
            aria-pressed={bump}
            className="ora-bump flex w-full items-center gap-4 rounded-2xl p-5 text-left transition-colors"
            style={{
              border: `1.5px solid ${bump ? "var(--dorado)" : "oklch(0.78 0.13 85 / 40%)"}`,
              background: bump
                ? "linear-gradient(135deg, oklch(0.45 0.08 320 / 45%), oklch(0.14 0.02 295))"
                : "rgba(58,21,64,.30)",
            }}
          >
            <span
              className="ora-bump-check flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md"
              style={{
                border: `1.5px solid var(--dorado)`,
                background: bump ? "var(--dorado)" : "transparent",
                color: "var(--negro)",
              }}
            >
              {bump ? "✓" : ""}
            </span>
            <span className="flex-1">
              <span className="kicker block" style={{ color: "var(--dorado-cl)" }}>
                Oferta exclusiva · solo en este pago
              </span>
              <span className="ora-h2 mt-1 block text-xl text-dorado-cl">{BUMP_NAME}</span>
              <span className="mt-1 block text-sm text-marfil/80">
                Este manual te enseña a sacarle todo el jugo a las tres tiradas de tu app: con ellas
                puedes consultar sobre el amor, tu cuerpo, tu imagen, tu trabajo, tu dinero y tu
                forma de brillar.
              </span>
            </span>
            <span className="flex-shrink-0 text-right">
              <span className="block text-xs uppercase tracking-widest text-dorado/70">Sumar</span>
              <span className="block text-xl font-bold text-dorado-cl">+{BUMP_PRICE} USD</span>
            </span>
          </button>
        </div>

        <div className="mx-auto mt-6 w-full max-w-5xl rounded-2xl p-4 ora-card md:p-6">
          {ready && <PaymentCheckoutBlock key={blockKey} onSuccess={handlePaid} />}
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
