import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth, checkOracleAccess } from "@/lib/use-auth";
import { ORA_CARTAS, type OraCarta } from "@/lib/oracle-cards";
import { buyOracle } from "@/lib/oracle-checkout";

export const Route = createFileRoute("/oraculo")({
  head: () => ({
    meta: [
      { title: "El Oráculo · Burlesque, Divas y Glamour" },
      {
        name: "description",
        content: "Tu oráculo de 37 cartas: baraja, elige tu tirada y recibe tu diva del día.",
      },
      { property: "og:title", content: "El Oráculo · Burlesque, Divas y Glamour" },
      {
        property: "og:description",
        content: "Tu oráculo de 37 cartas: baraja, elige tu tirada y recibe tu diva del día.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OraclePage,
});

type TipoTirada = "dia" | "numero" | "camerino";

const TIRADAS: Record<TipoTirada, { titulo: string; intro: string; pos: [string, string][] }> = {
  dia: {
    titulo: "La Diva del Día",
    intro: "Respira, piensa en tu día y toca la carta para darla vuelta.",
    pos: [
      [
        "Tu carta de hoy",
        "Si es una Diva, encárnala durante el día. Si es un objeto o un gesto, úsalo como tu ritual de placer.",
      ],
    ],
  },
  numero: {
    titulo: "El Número de Burlesque",
    intro: "Tres cartas, como los tres momentos de un acto. Dalas vuelta en orden.",
    pos: [
      ["La Entrada", "cómo me presento hoy"],
      ["El Juego", "qué muestro y qué guardo"],
      ["La Revelación", "lo que estoy lista para dejar ver"],
    ],
  },
  camerino: {
    titulo: "El Camerino de la Diva",
    intro: "Una Diva al centro y cuatro cartas a su alrededor, para una consulta profunda.",
    pos: [
      ["La Diva", "el arquetipo que me acompaña en esta etapa"],
      ["El Espejo", "cómo me veo hoy"],
      ["El Velo", "lo que escondo de mi placer"],
      ["El Brillo", "lo que me hace irresistible"],
      ["El Gran Final", "lo que el mundo quiere ver más de mí"],
    ],
  },
};

/* ---------- Símbolos (SVG) ---------- */
function SymAbanico() {
  return (
    <svg viewBox="0 0 100 70">
      <g className="dv-stroke">
        {Array.from({ length: 9 }).map((_, i) => {
          const a = ((160 - i * 17.5) * Math.PI) / 180;
          return (
            <line key={i} x1="50" y1="62" x2={50 + 44 * Math.cos(a)} y2={62 - 44 * Math.sin(a)} />
          );
        })}
        <path d="M8.6 47 A44 44 0 0 1 91.4 47" />
      </g>
      <circle cx="50" cy="62" r="4" className="dv-fill" />
    </svg>
  );
}

function etiqueta(c: OraCarta) {
  return c.n === 0 ? "Carta 0" : c.n === 36 ? "Carta final" : `${c.palo} · ${c.n}`;
}

function shuffle<T>(a: T[]): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j] as T, b[i] as T];
  }
  return b;
}

function range(a: number, b: number) {
  return Array.from({ length: b - a + 1 }, (_, i) => a + i);
}

/* ---------- Carta ---------- */
function CartaView({
  c,
  img,
  flip,
  mini,
  onClick,
}: {
  c: OraCarta;
  img?: string | undefined;
  flip?: boolean;
  mini?: boolean;
  onClick?: () => void;
}) {
  return (
    <div className={`dv-carta ${flip ? "flip" : ""} ${mini ? "mini" : ""}`} onClick={onClick}>
      <div className="in">
        <div className="cara dorso">
          <div className="marco" />
          <div className="medallon">
            <SymAbanico />
            <div className="t">BURLESQUE</div>
            <div className="s">Divas &amp; Glamour</div>
          </div>
          <div className="firma">SOBERANÍA ESCÉNICA</div>
        </div>
        <div className="cara frente">
          <div className="foto" style={img ? { backgroundImage: `url(${img})` } : undefined} />
          <div className="marco" />
          <div className="info">
            <div className="palo">{etiqueta(c)}</div>
            <div className="tit">{c.titulo}</div>
            <div className="fr">“{c.frase}”</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Página ---------- */
type View =
  | { k: "home" }
  | { k: "barajar"; tipo: TipoTirada; id: number }
  | { k: "tirar"; tipo: TipoTirada; sel: OraCarta[]; id: number }
  | { k: "explorar" };

function OraclePage() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [access, setAccess] = useState<boolean | null>(null);
  const [imgs, setImgs] = useState<string[]>([]);
  const [view, setView] = useState<View>({ k: "home" });
  const [lectura, setLectura] = useState<number | null>(null);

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

  // Carga las ilustraciones solo para quien tiene acceso.
  useEffect(() => {
    if (!access) return;
    let active = true;
    import("@/lib/oracle-images").then((m) => active && setImgs(m.CARD_IMAGES));
    return () => {
      active = false;
    };
  }, [access]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  useEffect(() => {
    document.body.style.overflow = lectura !== null ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLectura(null);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lectura]);

  if (loading || access === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-dorado italic">Barajando…</p>
      </div>
    );
  }

  if (!access) {
    return <NoAccess onBuy={() => buyOracle((opts) => navigate(opts))} />;
  }

  const home = () => setView({ k: "home" });
  const barajar = (tipo: TipoTirada) => setView({ k: "barajar", tipo, id: Date.now() });

  return (
    <div className="dv-app">
      {view.k === "home" && (
        <>
          <header className="dv-top">
            <div className="kicker">Soberanía Escénica</div>
            <h1>
              Oráculo de Burlesque<em>Divas y Glamour</em>
            </h1>
            <div className="dv-div">
              <i />
            </div>
          </header>
          <div className="dv-menu">
            <button className="dv-opt" onClick={() => barajar("dia")}>
              <div className="n">1 carta</div>
              <h2>La Diva del Día</h2>
              <p>Tu mensaje y tu ritual de placer para hoy.</p>
            </button>
            <button className="dv-opt" onClick={() => barajar("numero")}>
              <div className="n">3 cartas</div>
              <h2>El Número de Burlesque</h2>
              <p>La entrada, el juego y la revelación.</p>
            </button>
            <button className="dv-opt" onClick={() => barajar("camerino")}>
              <div className="n">5 cartas</div>
              <h2>El Camerino de la Diva</h2>
              <p>Una consulta profunda sobre tu sensualidad y tu magnetismo.</p>
            </button>
            <button className="dv-opt" onClick={() => setView({ k: "explorar" })}>
              <div className="n">37 cartas</div>
              <h2>Explorar el mazo</h2>
              <p>Todas las cartas y su lectura completa.</p>
            </button>
          </div>
          <div className="dv-foot">SOBERANÍA ESCÉNICA</div>
          {user && (
            <p className="dv-user">
              {user.email} ·{" "}
              <button className="underline" onClick={() => signOut()}>
                salir
              </button>
            </p>
          )}
        </>
      )}

      {view.k === "barajar" && (
        <Barajar
          key={view.id}
          tipo={view.tipo}
          onBack={home}
          onDone={() => {
            const t = TIRADAS[view.tipo];
            let sel: OraCarta[];
            if (view.tipo === "camerino") {
              const centro = shuffle(ORA_CARTAS.filter((c) => c.palo === "Divas"))[0] as OraCarta;
              sel = [centro, ...shuffle(ORA_CARTAS.filter((c) => c.n !== centro.n)).slice(0, 4)];
            } else sel = shuffle(ORA_CARTAS).slice(0, t.pos.length);
            setView({ k: "tirar", tipo: view.tipo, sel, id: Date.now() });
          }}
        />
      )}

      {view.k === "tirar" && (
        <Tirada
          key={view.id}
          tipo={view.tipo}
          sel={view.sel}
          imgs={imgs}
          onBack={home}
          onAgain={() => barajar(view.tipo)}
          onRead={setLectura}
        />
      )}

      {view.k === "explorar" && (
        <>
          <button className="dv-back" onClick={home}>
            ‹ Volver
          </button>
          <div className="dv-tirada-head">
            <h2>El mazo completo</h2>
            <p>Toca una carta para leerla.</p>
          </div>
          {(
            [
              ["Carta 0", [0]],
              ["Burlesque", range(1, 12)],
              ["Glamour", range(13, 24)],
              ["Divas", range(25, 35)],
              ["Carta final", [36]],
            ] as [string, number[]][]
          ).map(([g, ns]) => (
            <div key={g}>
              <div className="dv-palo-h">{g}</div>
              <div className="dv-grid">
                {ns.map((n) => (
                  <CartaView
                    key={n}
                    c={ORA_CARTAS[n] as OraCarta}
                    img={imgs[n]}
                    flip
                    mini
                    onClick={() => setLectura(n)}
                  />
                ))}
              </div>
            </div>
          ))}
          <div className="dv-foot">SOBERANÍA ESCÉNICA</div>
        </>
      )}

      {lectura !== null && (
        <Lectura n={lectura} img={imgs[lectura]} onClose={() => setLectura(null)} />
      )}
    </div>
  );
}

/* ---------- Barajar ---------- */
function Barajar({
  tipo,
  onBack,
  onDone,
}: {
  tipo: TipoTirada;
  onBack: () => void;
  onDone: () => void;
}) {
  const [listo, setListo] = useState(false);
  const parar = () => {
    if (listo) return;
    setListo(true);
    setTimeout(onDone, 650);
  };
  const c0 = ORA_CARTAS[0] as OraCarta;
  return (
    <>
      <button className="dv-back" onClick={onBack}>
        ‹ Volver
      </button>
      <div className="dv-tirada-head">
        <h2>{TIRADAS[tipo].titulo}</h2>
        <p>El mazo se está barajando…</p>
      </div>
      <div className={`dv-baraja ${listo ? "stop" : "mix"}`} onClick={parar}>
        <CartaView c={c0} />
        <CartaView c={c0} />
        <CartaView c={c0} />
      </div>
      <p className="dv-instruccion">
        Respira, cierra los ojos un momento y piensa en tu pregunta.
        <br />
        Cuando sientas que es el momento, detén el mazo.
      </p>
      <button className="dv-parar" onClick={parar}>
        {listo ? "Repartiendo…" : "Detener el mazo"}
      </button>
    </>
  );
}

/* ---------- Tirada ---------- */
function Tirada({
  tipo,
  sel,
  imgs,
  onBack,
  onAgain,
  onRead,
}: {
  tipo: TipoTirada;
  sel: OraCarta[];
  imgs: string[];
  onBack: () => void;
  onAgain: () => void;
  onRead: (n: number) => void;
}) {
  const t = TIRADAS[tipo];
  const [abiertas, setAbiertas] = useState<Set<number>>(new Set());
  const cls = tipo === "dia" ? "one" : tipo === "camerino" ? "five" : "three";
  return (
    <>
      <button className="dv-back" onClick={onBack}>
        ‹ Volver
      </button>
      <div className="dv-tirada-head">
        <h2>{t.titulo}</h2>
        <p>{t.intro}</p>
      </div>
      <div className={`dv-mesa ${cls}`}>
        {sel.map((c, i) => {
          const open = abiertas.has(i);
          return (
            <div
              key={c.n}
              className={`dv-slot ${tipo === "camerino" && i === 0 ? "center" : ""} ${open ? "abierta" : ""}`}
            >
              <div className="pos">
                {t.pos[i]?.[0]}
                <b>{t.pos[i]?.[1]}</b>
              </div>
              <CartaView
                c={c}
                img={imgs[c.n]}
                flip={open}
                onClick={() => {
                  if (!open) setAbiertas((p) => new Set(p).add(i));
                  else onRead(c.n);
                }}
              />
              <button className="leer" onClick={() => onRead(c.n)}>
                Leer la carta
              </button>
            </div>
          );
        })}
      </div>
      <div className="dv-acciones">
        <button className="dv-btn" onClick={onAgain}>
          Nueva tirada
        </button>
        <button className="dv-btn ghost" onClick={onBack}>
          Inicio
        </button>
      </div>
    </>
  );
}

/* ---------- Lectura completa ---------- */
function Lectura({
  n,
  img,
  onClose,
}: {
  n: number;
  img?: string | undefined;
  onClose: () => void;
}) {
  const c = ORA_CARTAS[n] as OraCarta;
  return (
    <div className="dv-modal">
      <div className="dv-lectura">
        <button className="cerrar" aria-label="Cerrar" onClick={onClose}>
          ×
        </button>
        {img && <img className="ilu" src={img} alt={c.titulo} />}
        <div className="num">{etiqueta(c)}</div>
        <h2>{c.titulo}</h2>
        <div className="frase">“{c.frase}”</div>
        <div className="caja">
          <h3>Mensaje</h3>
          <p>{c.mensaje}</p>
          <h3>Pregunta</h3>
          <p>
            <em>{c.pregunta}</em>
          </p>
          <h3>Acción de diva</h3>
          <p>{c.accion}</p>
        </div>
        <h3>Esencia</h3>
        <p>{c.esencia}</p>
        <h3>En escena</h3>
        <p>{c.escena}</p>
        <h3>La sombra</h3>
        <p>{c.sombra}</p>
        <h3>Ritual</h3>
        <p>{c.ritual}</p>
        <h3>Para escribir</h3>
        <ul>
          {c.escribir.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        <div className="afirma">{c.afirmacion}</div>
      </div>
    </div>
  );
}

/* ---------- Sin acceso ---------- */
function NoAccess({ onBuy }: { onBuy: () => void }) {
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
        ¿Ya compraste?{" "}
        <Link to="/auth" className="text-dorado underline">
          Inicia sesión para activar tu acceso
        </Link>
        .
      </p>
    </div>
  );
}
