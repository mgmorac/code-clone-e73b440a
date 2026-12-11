import React from "react";

export const MONICA_IMAGE =
  "https://vibe.filesafe.space/1795995560295154502/attachments/9aaf7f27-72cb-41ef-b762-031a7a8d802b.jpg";

export function CreatorSection({ onBuy }: { onBuy: () => void }) {
  return (
    <section className="px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <p className="kicker text-center">Detrás del gran telón</p>
        <h2 className="ora-h2 mt-3 text-center text-3xl sm:text-4xl">
          ¿Quién es la creadora del oráculo?
        </h2>
        <div className="ora-divider mt-4">
          <span className="ora-diamond" />
        </div>

        <div
          className="ora-card mt-10 grid gap-8 overflow-hidden p-7 sm:p-10 md:grid-cols-12 md:items-center"
          style={{
            borderColor: "oklch(0.78 0.13 85 / 55%)",
            boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
          }}
        >
          {/* Columna foto */}
          <div className="flex flex-col items-center md:col-span-5">
            <div
              className="relative aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-2xl"
              style={{
                border: "2px solid var(--dorado)",
                boxShadow: "0 14px 40px rgba(0,0,0,0.6), 0 0 0 4px oklch(0.14 0.02 295)",
              }}
            >
              <img
                src={MONICA_IMAGE}
                alt="Mónica González · Actriz, performista de burlesque y creadora del Oráculo de Burlesque, Divas y Glamour"
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 65%, oklch(0.14 0.02 295 / 0.85) 100%)",
                }}
              />
              <span
                className="absolute bottom-3 left-3 right-3 text-center text-[10px] tracking-[0.25em] text-dorado-cl uppercase"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Mónica González
              </span>
            </div>
            <p className="mt-4 text-center text-lg italic text-dorado-cl">
              «La sensualidad no se muestra, se habita.»
            </p>
          </div>

          {/* Columna texto biografía */}
          <div className="space-y-4 text-left md:col-span-7">
            <p className="kicker text-dorado">Mónica González · Fundadora de Soberanía Escénica</p>
            <h3 className="ora-h2 text-2xl text-dorado-cl sm:text-3xl">
              Más de 25 años sobre los escenarios
            </h3>
            <p className="text-base leading-relaxed text-marfil/90 sm:text-lg">
              Soy Mónica González, artista chilena, y llevo más de 25 años sobre los escenarios.
            </p>
            <p className="text-base leading-relaxed text-marfil/85 sm:text-lg">
              He sido actriz, locutora, actriz de doblaje, directora de teatro, pedagoga teatral y
              performista de burlesque. En el burlesque aprendí algo que cambió mi forma de ver la
              vida:{" "}
              <strong className="text-dorado-cl font-semibold">
                que la sensualidad no es algo que se muestra, es algo que se habita.
              </strong>{" "}
              Que revelar de a poco, jugar con el misterio y brillar sin pedir permiso también es un
              acto de poder.
            </p>
            <p className="text-base leading-relaxed text-marfil/85 sm:text-lg">
              Me tomó 25 años atreverme a decir en voz alta{" "}
              <em className="text-dorado-cl">«soy artista»</em>. Por eso sé lo que se siente tener
              el brillo guardado, esperando un permiso que nunca llega.
            </p>
            <p className="text-base leading-relaxed text-marfil/85 sm:text-lg">
              Hoy soy la fundadora de{" "}
              <span className="text-dorado-cl font-semibold">Soberanía Escénica</span>, donde
              acompaño a mujeres a comunicar con magnetismo y a brillar en sus propios escenarios:
              el de una venta, una charla, una cámara o su propia vida. Creé metodologías como{" "}
              <em className="text-dorado-cl">Burlesque Terapéutico®</em>,{" "}
              <em className="text-dorado-cl">Alquimia Escénica</em> y{" "}
              <em className="text-dorado-cl">Teatro de Poder</em>, y conduzco el podcast{" "}
              <em className="text-dorado-cl">ProvocARTE</em>.
            </p>
            <p className="text-base leading-relaxed text-marfil/90 font-medium sm:text-lg">
              Este oráculo reúne todo lo que aprendí entre bambalinas, bajo el foco y frente al
              espejo del camerino, para que tú también tengas cada día tu propia dosis de glamour.
            </p>
            <div className="pt-2">
              <button onClick={onBuy} className="ora-pill ora-pill-solid">
                ¡Quiero mi dosis de glamour!
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
