import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import { useAuth, checkOracleAccess } from "@/lib/use-auth";
import {
  CARTAS,
  TIRADAS,
  PALO_SVG,
  PALO_SUBTITULO,
  type Carta,
  type Tirada,
} from "@/lib/oracle-data";
import { buyOracle } from "@/lib/oracle-checkout";

export const Route = createFileRoute("/oraculo")({
  head: () => ({
    meta: [
      {
        title: "El Oráculo · Burlesque, Divas y Glamour",
      },
      {
        name: "description",
        content: "Tu oráculo de 37 cartas: baraja, elige tu tirada y recibe tu diva del día.",
      },
      { property: "og:title", content: "El Oráculo · Burlesque, Divas y Glamour" },
      {
        property: "og:description",
        content: "Tu oráculo de 37 cartas: baraja, elige tu tirada y recibe tu diva del día.",
      },
    ],
  }),
  component: OraclePage,
});

function OraclePage() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [access, setAccess] = useState<boolean | null>(null);
  const [view, setView] = useState<"menu" | "tirada" | "explorar">("menu");
  const [tirada, setTirada] = useState<Tirada | null>(null);
  const [cartas, setCartas] = useState<Carta[]>([]);

  // Verify purchase access for the signed-in user.
  useEffect(() => {
    if (loading) return;
    if (!user) {
      setAccess(false);
      return;
    }
    let active = true;
    checkOracleAccess().then((ok) => active && setAccess(ok));
    return () => {
      active = false;
    };
  }, [user, loading]);

  if (loading || access === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-dorado">Barajando…</p>
      </div>
    );
  }

  if (!access) {
    return <NoAccess onBuy={() => buyOracle((opts) => navigate(opts))} onSignOut={signOut} />;
  }

  return (
    <div className="ora-app">
      <header className="text-center pt-4 pb-2">
        <p className="kicker">Soberanía Escénica</p>
        <h1 className="ora-h1 mt-3 text-3xl">
          Oráculo de Burlesque
          <em className="block font-medium italic text-2xl text-marfil mt-1">Divas y Glamour</em>
        </h1>
        <div className="ora-divider mt-3">
          <span className="ora-diamond" />
        </div>
        {user && (
          <p className="mt-3 text-xs text-marfil/60">
            Bienvenida, <span className="text-dorado-cl">{user.email}</span>{" "}
            <button className="ml-2 text-dorado underline" onClick={() => signOut()}>
              salir
            </button>
          </p>
        )}
      </header>

      {view === "menu" ? (
        <Menu
          onExplore={() => setView("explorar")}
          onChoose={(t) => {
            setTirada(t);
            setCartas(pickCards(t.posiciones.length));
            setView("tirada");
          }}
        />
      ) : view === "tirada" && tirada ? (
        <TiradaView
          tirada={tirada}
          cartas={cartas}
          onBack={() => setView("menu")}
          onReshuffle={() => setCartas(pickCards(tirada.posiciones.length))}
        />
      ) : (
        <Explorar onBack={() => setView("menu")} />
      )}

      <p className="kicker text-center mt-12 opacity-70">Soberanía Escénica</p>
    </div>
  );
}

/* ---------- Access gate ---------- */
function NoAccess({ onBuy, onSignOut }: { onBuy: () => void; onSignOut: () => void }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="kicker">El telón está cerrado</p>
      <h1 className="ora-h1 mt-4 text-4xl">Tu acceso al oráculo</h1>
      <div className="ora-divider mt-4">
        <span className="ora-diamond" />
      </div>
      <p className="mt-6 max-w-md text-lg text-marfil/85">
        El oráculo de 37 cartas espera detrás del gran telón. Únete para barajar, tirar y descubrir
        la diva que te acompaña cada día.
      </p>
      <button onClick={onBuy} className="ora-pill ora-pill-solid mt-8">
        ¡Quiero mi acceso!
      </button>
      <p className="mt-6 text-xs text-marfil/60">
        ¿Ya compraste? Inicia sesión para activar tu acceso.{" "}
        <Link to="/" className="text-dorado underline">
          Volver al inicio
        </Link>
      </p>
    </div>
  );
}

/* ---------- Menu ---------- */
function Menu({ onChoose, onExplore }: { onChoose: (t: Tirada) => void; onExplore: () => void }) {
  return (
    <div className="ora-menu">
      {TIRADAS.map((t, i) => (
        <button key={t.id} className="ora-opt" onClick={() => onChoose(t)}>
          <span className="n">
            {t.posiciones.length} carta{t.posiciones.length > 1 ? "s" : ""}
          </span>
          <h2>{t.nombre}</h2>
          <p>{t.sub}</p>
        </button>
      ))}
      <button className="ora-opt" onClick={onExplore}>
        <span className="n">37 cartas</span>
        <h2>Explorar el mazo</h2>
        <p>Todas las cartas y su lectura completa.</p>
      </button>
    </div>
  );
}

/* ---------- Tirada view: shuffle + reveal ---------- */
function TiradaView({
  tirada,
  cartas,
  onBack,
  onReshuffle,
}: {
  tirada: Tirada;
  cartas: Carta[];
  onBack: () => void;
  onReshuffle: () => void;
}) {
  const [phase, setPhase] = useState<"shuffle" | "reveal">("shuffle");
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const [reading, setReading] = useState<Carta | null>(null);

  const stop = useCallback(() => {
    setPhase("reveal");
  }, []);

  function flip(i: number) {
    setFlipped((prev) => {
      const next = new Set(prev);
      next.add(i);
      return next;
    });
  }

  function revealAll() {
    setFlipped(new Set(cartas.map((_, i) => i)));
  }

  return (
    <div>
      <div className="text-center mb-4">
        <p className="kicker">Tu tirada</p>
        <h2 className="ora-h2 mt-2 text-3xl">{tirada.nombre}</h2>
        <p className="mt-1 text-marfil/80">{tirada.sub}</p>
      </div>

      {phase === "shuffle" ? (
        <div>
          <div className="ora-baraja mix" onClick={stop} role="button" tabIndex={0}>
            <div className="ora-carta-anim" />
            <div className="ora-carta-anim" />
            <div className="ora-carta-anim" />
          </div>
          <p className="text-center italic mt-8 text-marfil/85 text-lg">
            Respira… piensa en tu pregunta… y detén el mazo cuando sientas.
          </p>
          <button
            onClick={stop}
            className="ora-pill ora-pill-solid block mx-auto mt-6"
            style={{ animation: "ora-latido 2.2s ease-in-out infinite" }}
          >
            Detener el mazo
          </button>
        </div>
      ) : (
        <div>
          <div className="ora-mesa">
            {cartas.map((c, i) => (
              <div className="ora-slot" key={i}>
                <span className="pos">{tirada.posiciones[i]}</span>
                <div
                  className={`ora-carta ${flipped.has(i) ? "flip" : ""}`}
                  onClick={() => flip(i)}
                >
                  <div className="in">
                    {/* dorso */}
                    <div className="ora-cara dorso">
                      <div
                        className="medallon"
                        dangerouslySetInnerHTML={{ __html: PALO_SVG[c.palo] }}
                      />
                    </div>
                    {/* frente */}
                    <div className="ora-cara frente">
                      <div className="marco" />
                      <div className="ora-frente-top">
                        <span className="palo">{c.palo}</span>
                        <span
                          className="sym"
                          dangerouslySetInnerHTML={{ __html: PALO_SVG[c.palo] }}
                        />
                        <span className="titu">{c.titulo}</span>
                      </div>
                      <div
                        className="ora-ilu"
                        dangerouslySetInnerHTML={{ __html: PALO_SVG[c.palo] }}
                      />
                      <div className="ora-cuerpo">
                        <span className="msj">{c.mensaje}</span>
                      </div>
                      <div className="ora-pie">«{c.frase}»</div>
                    </div>
                  </div>
                </div>
                {flipped.has(i) && (
                  <button
                    className="text-xs text-dorado underline mt-1"
                    onClick={() => setReading(c)}
                  >
                    Lectura completa
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button onClick={revealAll} className="ora-pill ora-pill-ghost mr-3">
              Voltear todas
            </button>
            <button onClick={onBack} className="ora-pill ora-pill-ghost mr-3">
              ← Menú
            </button>
            <button onClick={onReshuffle} className="ora-pill ora-pill-solid">
              Barajar de nuevo
            </button>
          </div>
        </div>
      )}

      {reading && <ReadingModal carta={reading} onClose={() => setReading(null)} />}
    </div>
  );
}

/* ---------- Explorar el mazo ---------- */
function Explorar({ onBack }: { onBack: () => void }) {
  const [reading, setReading] = useState<Carta | null>(null);
  return (
    <div>
      <div className="text-center mb-6">
        <p className="kicker">37 cartas</p>
        <h2 className="ora-h2 mt-2 text-3xl">Explorar el mazo</h2>
      </div>
      <div className="ora-grid">
        {CARTAS.map((c) => (
          <div key={c.id} className="ora-carta mini" onClick={() => setReading(c)}>
            <div className="in">
              <div className="ora-cara dorso">
                <div className="medallon" dangerouslySetInnerHTML={{ __html: PALO_SVG[c.palo] }} />
              </div>
              <div className="ora-cara frente">
                <div className="marco" />
                <div className="ora-frente-top">
                  <span className="palo">{c.palo}</span>
                  <span className="sym" dangerouslySetInnerHTML={{ __html: PALO_SVG[c.palo] }} />
                  <span className="titu">{c.titulo}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <button onClick={onBack} className="ora-pill ora-pill-ghost">
          ← Menú
        </button>
      </div>
      {reading && <ReadingModal carta={reading} onClose={() => setReading(null)} />}
    </div>
  );
}

/* ---------- Reading modal ---------- */
function ReadingModal({ carta, onClose }: { carta: Carta; onClose: () => void }) {
  return (
    <div className="ora-modal" onClick={onClose}>
      <div className="ora-lectura" onClick={(e) => e.stopPropagation()}>
        <button className="cerrar" onClick={onClose}>
          ×
        </button>
        <p className="kicker text-center mt-2">
          {carta.palo} · {PALO_SUBTITULO[carta.palo]}
        </p>
        <h2>{carta.titulo}</h2>
        <p className="frase">«{carta.frase}»</p>

        <h3>Esencia</h3>
        <p>{carta.esencia}</p>

        <h3>Sombra</h3>
        <p>{carta.sombra}</p>

        <h3>Mensaje</h3>
        <p>{carta.mensaje}</p>

        <div className="caja">
          <h3>Pregunta para escribir</h3>
          <p>{carta.pregunta}</p>
          <h3>Acción de diva</h3>
          <p>{carta.accion}</p>
          <h3>Ritual</h3>
          <p>{carta.ritual}</p>
        </div>

        <p className="afirma">{carta.afirmacion}</p>
      </div>
    </div>
  );
}

/* ---------- helpers ---------- */
function pickCards(n: number): Carta[] {
  const pool = [...CARTAS];
  const out: Carta[] = [];
  for (let i = 0; i < n && pool.length > 0; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    const card: Carta | undefined = pool.splice(idx, 1)[0];
    if (card) out.push(card);
  }
  return out;
}
