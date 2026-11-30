import { createFileRoute } from "@tanstack/react-router";
import { useNavigate } from "@tanstack/react-router";
import { buyOracle } from "@/lib/oracle-checkout";
import { CreatorSection } from "@/components/CreatorSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Oráculo de Burlesque, Divas y Glamour · 37 cartas para reconectar con tu sensualidad",
      },
      {
        name: "description",
        content:
          "Un oráculo de 37 cartas ilustradas, en tu celular, para reconectar con tu sensualidad, tu placer y tu magnetismo. Lanzamiento: 17 USD.",
      },
      {
        property: "og:title",
        content: "Oráculo de Burlesque, Divas y Glamour",
      },
      {
        property: "og:description",
        content:
          "Un oráculo de 37 cartas ilustradas para reconectar con tu sensualidad, tu placer y tu magnetismo. Lanzamiento: 17 USD.",
      },
      {
        property: "og:image",
        content:
          "https://vibe.filesafe.space/1795995560295154502/assets/022e7024-8e99-4d18-ba79-0ebc4e9bbfb2.png",
      },
      {
        name: "twitter:image",
        content:
          "https://vibe.filesafe.space/1795995560295154502/assets/022e7024-8e99-4d18-ba79-0ebc4e9bbfb2.png",
      },
    ],
  }),
  component: SalesPage,
});

const HERO =
  "https://vibe.filesafe.space/1795995560295154502/assets/022e7024-8e99-4d18-ba79-0ebc4e9bbfb2.png";
const CARDS =
  "https://vibe.filesafe.space/1795995560295154502/assets/0cf1455a-4b6c-43b3-9d69-2f4040e541ff.png";
const CURTAIN =
  "https://vibe.filesafe.space/1795995560295154502/assets/65cc72f2-11aa-4ae0-b3f4-75fa4c8cbe31.png";

const MONICA =
  "https://vibe.filesafe.space/1795995560295154502/attachments/9aaf7f27-72cb-41ef-b762-031a7a8d802b.jpg";

function SalesPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen">
      <Hero onBuy={() => buyOracle(navigate)} />
      <DemoStrip />
      <Discover />
      <FirstCTA onBuy={() => buyOracle(navigate)} />
      <Reframe />
      <Benefits />
      <IsForYou />
      <HowItWorks />
      <WhatYouGet />
      <BenefitsCTA onBuy={() => buyOracle(navigate)} />
      <Launch onBuy={() => buyOracle(navigate)} />
      <CreatorSection onBuy={() => buyOracle(navigate)} />
      <FAQ />
      <FinalCTA onBuy={() => buyOracle(navigate)} />
      <Footer />
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero({ onBuy }: { onBuy: () => void }) {
  return (
    <header
      className="relative flex min-h-[88vh] flex-col items-center justify-center px-5 py-20 text-center"
      style={{
        backgroundImage: `linear-gradient(0deg, oklch(0.14 0.02 295 / 0.96), oklch(0.14 0.02 295 / 0.92)), radial-gradient(0.75 0.6 at 50% 36%, oklch(0.14 0.02 295 / 0.45), oklch(0.14 0.02 295 / 0)), url(${HERO})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-3xl">
        <p className="kicker ora-anim-in">Oráculo · Burlesque · Divas · Glamour</p>
        <h1 className="ora-h1 mt-5 text-5xl sm:text-6xl md:text-7xl ora-anim-in">
          Oráculo de Burlesque,
          <br />
          <span style={{ fontStyle: "italic", color: "var(--marfil)" }}>Divas y Glamour</span>
        </h1>
        <div className="ora-divider mt-7">
          <span className="ora-diamond" />
        </div>
        <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-marfil/90 sm:text-xl">
          Un oráculo de <span className="text-dorado-cl font-semibold">37 cartas ilustradas</span>,
          en tu celular, para la mujer que siente que su sensualidad y su brillo quedaron guardados
          y quiere volver a habitar su cuerpo, su placer y su magnetismo.
        </p>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-marfil/80 sm:text-lg">
          A través de las cartas, sus rituales y las tiradas inspiradas en el escenario burlesque,
          vas a reconectar cada día con la diva que eres y salir a escena — o a la vida — desde el
          disfrute.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button onClick={onBuy} className="ora-pill ora-pill-solid">
            ¡Estoy lista!
          </button>
          <a
            href="#descubre"
            className="ora-pill ora-pill-ghost"
            style={{ textDecoration: "none" }}
          >
            Quiero ver más
          </a>
        </div>
        <p className="mt-6 text-sm tracking-widest text-dorado/80">
          Lanzamiento mundial · 37 USD →{" "}
          <span className="text-dorado-cl font-semibold">17 USD</span>
        </p>
      </div>
    </header>
  );
}

/* ---------- Demo: shuffling cards ---------- */
function DemoStrip() {
  // The deck shuffles continuously so the page always feels alive.
  return (
    <section className="px-5 py-16">
      <div className="mx-auto max-w-xl text-center">
        <p className="kicker">El mazo en movimiento</p>
        <div className="relative mx-auto mt-8 h-[230px] w-[150px]">
          <ShuffleCard delay="0s" mixing anim="a" />
          <ShuffleCard delay="0.15s" mixing anim="b" />
          <ShuffleCard delay="0.3s" mixing anim="c" />
        </div>
        <p className="mt-8 text-lg italic text-marfil/85">Respira… piensa en tu pregunta…</p>
      </div>
    </section>
  );
}

function ShuffleCard({
  delay,
  mixing,
  anim,
}: {
  delay: string;
  mixing: boolean;
  anim: "a" | "b" | "c";
}) {
  const style: React.CSSProperties = {
    position: "absolute",
    left: 0,
    top: 0,
    width: 150,
    height: 238,
    borderRadius: 12,
    border: "1.5px solid var(--dorado)",
    background:
      "repeating-linear-gradient(45deg, transparent 0 13px, oklch(0.38 0.08 320 / 35%) 13px 14px), var(--ciruela)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.55)",
  };
  if (mixing) {
    style.animation = `ora-shuffle-${anim} 1.1s ease-in-out infinite ${delay}`;
  }
  return (
    <div style={style}>
      <div
        style={{
          position: "absolute",
          inset: "8%",
          border: "1px solid var(--dorado)",
          borderRadius: 8,
          opacity: 0.6,
        }}
      />
    </div>
  );
}

/* ---------- 2. Discover ---------- */
const DISCOVER = [
  "cómo reconectar con tu sensualidad en solo unos minutos al día para sentirte deseable, segura y viva sin depender de la mirada de nadie.",
  "cómo encarnar el arquetipo de diva que necesitas cada día para entrar a cualquier espacio con presencia y magnetismo.",
  "cómo usar el arte burlesque de mostrar y ocultar para atraer en lugar de perseguir, en tu vida y en tu negocio.",
  'cómo transformar la vergüenza y el miedo a "ser demasiado" en juego y glamour para mostrarte sin pedir disculpas.',
  "cómo crear tus propios rituales de placer para cuidarte, celebrarte y brillar todos los días.",
];
function Discover() {
  return (
    <Section id="descubre">
      <SectionTitle kicker="El proceso" title="Lo que vas a descubrir" />
      <p className="mx-auto mt-5 max-w-xl text-lg text-marfil/85">Con este oráculo descubrirás:</p>
      <ul className="mx-auto mt-7 max-w-xl space-y-4 text-left">
        {DISCOVER.map((d, i) => (
          <li key={i} className="flex gap-3 text-lg leading-relaxed">
            <span className="ora-bullet mt-1">⚡</span>
            <span className="text-marfil/90">{d}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- 3. First CTA ---------- */
function FirstCTA({ onBuy }: { onBuy: () => void }) {
  return (
    <section
      className="px-5 py-20 text-center"
      style={{
        background: "linear-gradient(180deg, transparent, oklch(0.28 0.06 315 / 40%), transparent)",
      }}
    >
      <div className="mx-auto max-w-xl">
        <h2 className="ora-h2 text-3xl sm:text-4xl">
          Únete si estás decidida a dejar de esconder tu brillo
        </h2>
        <p className="mt-5 text-lg text-marfil/85">
          Y quieres tener cada día, en tu bolsillo, un ritual que te recuerde la diva que eres.
        </p>
        <button onClick={onBuy} className="ora-pill ora-pill-solid mt-8">
          ¡Estoy lista!
        </button>
      </div>
    </section>
  );
}

/* ---------- 4. Reframe ---------- */
function Reframe() {
  return (
    <Section>
      <SectionTitle
        kicker="Del problema a la solución"
        title="De sentirte apagada a encender tu brillo"
      />
      <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-marfil/85">
        Pasarás de sentir que tu sensualidad quedó guardada en un cajón, esperando un permiso que
        nunca llegó, a despertar cada mañana sabiendo qué diva te acompaña y cómo encender tu brillo
        en minutos.
      </p>
      <div className="mx-auto mt-10 grid max-w-3xl gap-6 md:grid-cols-2">
        <ReframeCol title="Pasarás de:" items={FROM} />
        <ReframeCol title="A lograr:" items={TO} highlight />
      </div>
    </Section>
  );
}
const FROM = [
  "Sentirte desconectada de tu cuerpo, como si fuera solo algo que cargas de un lado a otro.",
  "Esconderte en fotos, videos y reuniones por miedo a que te juzguen o a ser «demasiado».",
  'Postergar tu placer y tu disfrute hasta que "todo esté listo".',
  "Compararte con otras mujeres y sentir que el glamour es para ellas, no para ti.",
];
const TO = [
  "Habitar tu cuerpo con placer, ternura y orgullo.",
  "Mostrarte con seguridad, misterio y magnetismo, a tu propio ritmo.",
  "Darte permiso diario para disfrutar, celebrarte y brillar.",
  "Reconocer tus facetas (la Diva, la Musa, la Domadora, la Pin-up) y elegir cuál encarnar.",
  "Sentir que el escenario, cualquiera sea, también es tuyo.",
];
function ReframeCol({
  title,
  items,
  highlight,
}: {
  title: string;
  items: string[];
  highlight?: boolean;
}) {
  return (
    <div className="ora-card p-7 text-left">
      <h3 className="kicker mb-4">{title}</h3>
      <ul className="space-y-3">
        {items.map((it, i) => (
          <li key={i} className="flex gap-3 text-base leading-relaxed">
            <span className="ora-bullet mt-1">{highlight ? "✦" : "•"}</span>
            <span className={highlight ? "text-dorado-cl" : "text-marfil/80"}>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- 5. Benefits ---------- */
const BENEFITS = [
  "sentirte más sensual, segura y cómoda en tu propia piel.",
  "empezar tus días con intención, en lugar de con prisa y autoexigencia.",
  "mostrarte en redes, en tus ventas y en tus escenarios con más presencia y magnetismo.",
  "soltar la culpa y la vergüenza que te alejaban de tu placer.",
  "tener una práctica de autoconocimiento lúdica, bella y profunda, siempre a mano.",
];
function Benefits() {
  return (
    <Section>
      <SectionTitle kicker="Los beneficios" title="Lo que el oráculo despierta en ti" />
      <ul className="mx-auto mt-7 max-w-xl space-y-4 text-left">
        {BENEFITS.map((b, i) => (
          <li key={i} className="flex gap-3 text-lg leading-relaxed">
            <span className="ora-bullet mt-1">🔥</span>
            <span className="text-marfil/90">{b}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- 6. Is it for you ---------- */
const FORYOU = [
  "Sientes que tu sensualidad y tu brillo quedaron apagados y quieres volver a encenderlos.",
  "Te cuesta mostrarte en redes, en una venta o en un escenario sin sentir que eres «demasiado».",
  "Quieres reconectar con tu cuerpo y tu placer de una forma lúdica, elegante y profunda.",
  "Amas los oráculos, el cabaret, lo vintage y los rituales que te devuelven a ti.",
  "Buscas una práctica diaria corta que te recuerde quién eres cuando el mundo te apura.",
];
function IsForYou() {
  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-2xl">
        <SectionTitle
          kicker="¿Es para ti?"
          title="El Oráculo de Burlesque, Divas y Glamour es para ti si…"
        />
        <div
          className="mt-7 rounded-2xl p-7 md:p-9"
          style={{
            border: "1px solid oklch(0.78 0.13 85 / 35%)",
            backgroundImage: `linear-gradient(rgba(13,10,15,0.7), rgba(13,10,15,0.7)), url(${CURTAIN})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <ul className="space-y-4">
            {FORYOU.map((f, i) => (
              <li key={i} className="flex gap-3 text-lg leading-relaxed">
                <span className="ora-bullet mt-1 text-dorado">✦</span>
                <span className="text-marfil/90">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. How it works ---------- */
const STEPS = [
  {
    n: "01",
    t: "Ábrelo donde estés",
    d: "El oráculo vive en tu celular: lo abres desde un link, sin descargar nada, y lo guardas en tu pantalla de inicio como cualquier app.",
  },
  {
    n: "02",
    t: "Elige tu tirada y baraja",
    d: "Eliges una tirada, el mazo empieza a barajarse, respiras, piensas en tu pregunta y tú decides cuándo detenerlo.",
  },
  {
    n: "03",
    t: "Recibe tu carta",
    d: "Cada carta te da un mensaje, una pregunta para escribir, una acción de diva para hacer con el cuerpo y una frase magnética para llevarte el día.",
  },
  {
    n: "04",
    t: "3 minutos bastan",
    d: "Nada de estudiar ni memorizar significados: todo está explicado en la propia carta. Y los días en que quieras ir más profundo, abres su lectura completa con la esencia, la sombra, un ritual y una afirmación.",
  },
];
function HowItWorks() {
  return (
    <Section>
      <SectionTitle kicker="Cómo funciona" title="Un ritual de 3 minutos al día" />
      <div className="mx-auto mt-9 grid max-w-3xl gap-5 md:grid-cols-2">
        {STEPS.map((s) => (
          <div key={s.n} className="ora-card p-6 text-left">
            <span className="text-3xl font-semibold text-dorado/70">{s.n}</span>
            <h3 className="ora-h2 mt-2 text-xl">{s.t}</h3>
            <p className="mt-2 text-base leading-relaxed text-marfil/80">{s.d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- 8. What you get ---------- */
const INCLUDES = [
  "37 cartas ilustradas en estilo cabaret vintage, en tres palos: Burlesque (el arte de revelar), Glamour (el brillo y los sentidos) y Divas (11 arquetipos para encarnar).",
  "3 tiradas propias: La Diva del Día (1 carta), El Número de Burlesque (3 cartas) y El Camerino de la Diva (5 cartas).",
  "El librito completo dentro de la app, con la lectura profunda de cada carta.",
  "Acceso desde cualquier celular o computador, guardándola como app.",
];
const BONUSES = [
  "Tirada colectiva para empezar 2027, en vivo durante la clase «Tu Entrada Triunfal» del 17 de diciembre, con un momento especial donde leo la carta de cada compradora por su nombre.",
  "Acceso anticipado y precio preferencial a la edición física del oráculo (fecha a confirmar, 2027).",
];
function WhatYouGet() {
  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-2xl">
        <SectionTitle kicker="Qué te llevas" title="Tu oráculo completo, siempre a mano" />
        <div
          className="mt-8 overflow-hidden rounded-2xl"
          style={{ border: "1px solid oklch(0.78 0.13 85 / 40%)" }}
        >
          <img
            src={CARDS}
            alt="37 cartas ilustradas del Oráculo de Burlesque, Divas y Glamour"
            className="h-56 w-full object-cover md:h-72"
          />
        </div>
        <h3 className="kicker mt-9">Al unirte tendrás acceso a:</h3>
        <ul className="mt-4 space-y-3 text-left">
          {INCLUDES.map((it, i) => (
            <li key={i} className="flex gap-3 text-lg leading-relaxed">
              <span className="ora-bullet mt-1">✦</span>
              <span className="text-marfil/90">{it}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 rounded-xl p-6" style={{ border: "1px solid var(--dorado)" }}>
          <h3 className="kicker text-dorado-cl">Bonos de la primera semana</h3>
          <ul className="mt-4 space-y-3 text-left">
            {BONUSES.map((b, i) => (
              <li key={i} className="flex gap-3 text-base leading-relaxed">
                <span className="ora-bullet mt-1">★</span>
                <span className="text-marfil/90">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 9. Benefits CTA ---------- */
function BenefitsCTA({ onBuy }: { onBuy: () => void }) {
  return (
    <section
      className="px-5 py-20 text-center"
      style={{
        background: "linear-gradient(180deg, transparent, oklch(0.28 0.06 315 / 45%), transparent)",
      }}
    >
      <div className="mx-auto max-w-xl">
        <h2 className="ora-h2 text-3xl sm:text-4xl">
          Únete hoy al Oráculo de Burlesque, Divas y Glamour
        </h2>
        <p className="mt-5 text-lg text-marfil/85">
          Si estás lista para sentirte sensual en tu propia piel, mostrarte con magnetismo y darte
          permiso de brillar, en solo unos minutos al día.
        </p>
        <button onClick={onBuy} className="ora-pill ora-pill-solid mt-8">
          ¡Estoy dentro!
        </button>
      </div>
    </section>
  );
}

/* ---------- 10. Launch ---------- */
function Launch({ onBuy }: { onBuy: () => void }) {
  return (
    <Section>
      <SectionTitle
        kicker="Lanzamiento mundial"
        title="Sé de las primeras divas del mundo en tenerlo"
      />
      <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-marfil/85">
        Este oráculo se lanza hoy por primera vez. No existe otro oráculo de burlesque como este:
        nació del escenario real, de años como actriz, locutora, directora de teatro y performista
        de burlesque, y de acompañar a mujeres a brillar desde Soberanía Escénica.
      </p>
      <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-marfil/85">
        Las que entren ahora son las primeras divas en estrenarlo. Y como en todo estreno, la
        primera fila es para las que se atreven a llegar primero.
      </p>
      <button onClick={onBuy} className="ora-pill ora-pill-solid mt-8">
        Quiero ser parte
      </button>
    </Section>
  );
}

/* ---------- 11. FAQ ---------- */
const FAQS = [
  {
    q: "¿Tengo que descargar algo?",
    a: "No. La app se abre desde un link en tu celular o computador. Si quieres, la guardas en tu pantalla de inicio y se ve como cualquier app.",
  },
  {
    q: "¿Funciona en mi celular?",
    a: "Sí, funciona en iPhone y Android, y también en computador.",
  },
  {
    q: "¿Necesito saber leer oráculos?",
    a: "No. Cada carta te explica su mensaje y qué hacer con él. Es intuitivo desde la primera tirada.",
  },
  {
    q: "¿Y si nunca me he sentido sensual o glamorosa?",
    a: "Este oráculo es justamente para ti. No necesitas sentirte diva para empezar: las cartas te acompañan paso a paso, con acciones pequeñas y amorosas.",
  },
  {
    q: "¿Cuánto tiempo al día necesito?",
    a: "Con 3 minutos basta para tu carta del día. Las tiradas profundas las haces cuando quieras.",
  },
  {
    q: "¿Por cuánto tiempo tengo acceso?",
    a: "De por vida. Una vez que te unes, el oráculo es tuyo para siempre.",
  },
  {
    q: "¿Habrá versión física?",
    a: "Eso es una sorpresa… pero quienes tengan el oráculo virtual serán las primeras en enterarse.",
  },
  {
    q: "¿Puedo regalarlo?",
    a: "Sí, es un regalo perfecto para esta Navidad. Lo compras y le envías el acceso a tu amiga.",
  },
];
function FAQ() {
  return (
    <Section>
      <SectionTitle kicker="Tus dudas, respondidas" title="Preguntas frecuentes" />
      <div className="mx-auto mt-8 max-w-2xl space-y-3 text-left">
        {FAQS.map((f, i) => (
          <details key={i} className="ora-card group p-5" style={{ borderRadius: 12 }}>
            <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold text-dorado-cl">
              {f.q}
              <span className="text-dorado transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-marfil/80">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

/* ---------- 12. Final CTA ---------- */
function FinalCTA({ onBuy }: { onBuy: () => void }) {
  return (
    <section
      className="px-5 py-24 text-center"
      style={{
        background:
          "linear-gradient(180deg, transparent, oklch(0.28 0.06 315 / 55%), oklch(0.14 0.02 295))",
      }}
    >
      <div className="mx-auto max-w-2xl">
        <p className="ora-italic text-2xl text-marfil/90">El mazo ya está barajado.</p>
        <p className="ora-italic mt-2 text-2xl text-marfil/90">
          La diva que llevas dentro está esperándote detrás del gran telón.
        </p>

        <div
          className="mx-auto mt-12 max-w-lg overflow-hidden rounded-3xl"
          style={{
            border: "2px solid var(--dorado)",
            boxShadow:
              "0 24px 60px rgba(0,0,0,0.6), 0 0 0 6px oklch(0.14 0.02 295), 0 0 80px oklch(0.78 0.13 85 / 18%)",
          }}
        >
          {/* Banda superior */}
          <div
            className="px-7 py-5 text-center"
            style={{
              background: "linear-gradient(135deg, oklch(0.45 0.08 320), oklch(0.28 0.06 315))",
              borderBottom: "1px solid var(--dorado)",
            }}
          >
            <p className="kicker text-dorado-cl">App Diva · Edición de lanzamiento</p>
            <h2 className="ora-h2 mt-1 text-4xl text-dorado-cl sm:text-5xl">
              Oráculo de Burlesque, Divas y Glamour
            </h2>
          </div>

          {/* Bloque de precio destacado */}
          <div
            className="px-7 py-8 text-center"
            style={{
              background: "linear-gradient(180deg, oklch(0.18 0.03 300), oklch(0.14 0.02 295))",
            }}
          >
            <p className="text-sm tracking-widest text-dorado uppercase">Valor oficial</p>
            <p className="mt-1 text-3xl text-marfil/40 line-through sm:text-4xl">37 USD</p>

            <p className="mt-6 text-sm tracking-widest text-dorado-cl uppercase">
              Precio de lanzamiento
            </p>
            <p className="mt-1 text-5xl font-bold text-dorado-cl sm:text-6xl">
              17<span className="text-2xl font-semibold align-top"> USD</span>
            </p>

            <p
              className="mt-3 inline-block rounded-full px-4 py-1.5 text-sm font-semibold tracking-wide text-negro"
              style={{ background: "var(--dorado)" }}
            >
              Acceso para siempre · de por vida
            </p>
          </div>

          {/* Incluye */}
          <div
            className="px-7 py-7 text-left"
            style={{ borderTop: "1px solid oklch(0.78 0.13 85 / 40%)" }}
          >
            <h3 className="kicker mb-4 text-center">Incluye</h3>
            <ul className="mx-auto max-w-sm space-y-3 text-base text-marfil/90">
              <li className="flex gap-3">
                <span className="ora-bullet mt-1">✦</span>
                La app con las <strong className="text-dorado-cl">37 cartas</strong> ilustradas
              </li>
              <li className="flex gap-3">
                <span className="ora-bullet mt-1">✦</span>
                Las <strong className="text-dorado-cl">3 tiradas</strong> propias del oráculo
              </li>
              <li className="flex gap-3">
                <span className="ora-bullet mt-1">✦</span>
                El <strong className="text-dorado-cl">librito completo</strong> con la lectura
                profunda
              </li>
              <li className="flex gap-3">
                <span className="ora-bullet mt-1">✦</span>
                <strong className="text-dorado-cl">Bonos de la primera semana</strong> (tirada
                colectiva en vivo + acceso anticipado a la edición física)
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="px-7 pb-8 text-center">
            <button
              onClick={onBuy}
              className="ora-pill ora-pill-solid w-full"
              style={{ animation: "ora-latido 2.2s ease-in-out infinite", fontSize: 16 }}
            >
              ¡Me quiero unir!
            </button>
          </div>
        </div>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-relaxed text-dorado/80">
          El precio de lanzamiento de <strong className="text-dorado-cl">17 USD</strong> es solo
          hasta el <strong className="text-dorado-cl">31 de diciembre</strong>. Desde el 1 de enero,
          el oráculo vuelve a su valor oficial de <strong>37 USD</strong>. Los bonos son solo para
          quienes compren la primera semana.
        </p>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="px-5 py-12 text-center">
      <div className="ora-divider mb-4">
        <span className="ora-diamond" />
      </div>
      <p className="text-sm tracking-[0.3em] text-dorado/70">
        ORÁCULO DE BURLESQUE · DIVAS Y GLAMOUR
      </p>
      <p className="mt-3 text-xs text-marfil/50">
        © 2026 · Hecho con brillo, plumas y Soberanía Escénica.
      </p>
    </footer>
  );
}

/* ---------- shared bits ---------- */
function Section({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="px-5 py-20">
      <div className="mx-auto max-w-3xl text-center">{children}</div>
    </section>
  );
}
function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <>
      <p className="kicker">{kicker}</p>
      <h2 className="ora-h2 mt-3 text-3xl sm:text-4xl">{title}</h2>
      <div className="ora-divider mt-4">
        <span className="ora-diamond" />
      </div>
    </>
  );
}
