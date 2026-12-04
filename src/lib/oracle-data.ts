// Los 37 cartas del Oráculo de Burlesque, Divas y Glamour.
// Tres palos: Burlesque (el arte de revelar), Glamour (el brillo y los sentidos),
// Divas (11 arquetipos para encarnar).

export type Palo = "Burlesque" | "Glamour" | "Divas";

export interface Carta {
  id: number;
  palo: Palo;
  titulo: string;
  frase: string; // frase magnética corta (frente)
  mensaje: string; // mensaje del cuerpo
  pregunta: string; // pregunta para escribir
  accion: string; // acción de diva con el cuerpo
  esencia: string; // lectura profunda: esencia
  sombra: string; // lectura profunda: sombra
  ritual: string; // lectura profunda: ritual
  afirmacion: string; // afirmación final
}

export const CARTAS: Carta[] = [
  // ── Burlesque (15) ──
  {
    id: 1,
    palo: "Burlesque",
    titulo: "El Telón",
    frase: "Antes de mostrarte, respira.",
    mensaje:
      "El telón no separa el escenario de la vida: separa el miedo del juego. Tu entrada siempre empieza con una respiración.",
    pregunta: "¿Qué quieres dejar atrás del telón hoy?",
    accion: "Inhala contando hasta cuatro, exhala soltando los hombros. Repite tres veces.",
    esencia:
      "El telón es el umbral entre tu versión cotidiana y tu versión escénica. Atravesarlo es un acto consciente, no automático.",
    sombra: "Usar el telón para esconderte siempre, sin atreverte a cruzarlo.",
    ritual:
      "Enciende una vela. Imagina un telón rojo. Ábrelo con las manos y di: «Hoy salgo a escena».",
    afirmacion: "Mi telón se abre cuando yo decido brillar.",
  },
  {
    id: 2,
    palo: "Burlesque",
    titulo: "La Pluma",
    frase: "Lo que acaricias, te pertenece.",
    mensaje:
      "El burlesque enseña que el toque es poder. Tocarse con ternura es reclamar el cuerpo como propio, no como objeto.",
    pregunta: "¿Qué parte de tu cuerpo llevas tiempo sin acariciar?",
    accion: "Pasa una mano por tu cuello, despacio. Siente la textura. No te apresures.",
    esencia:
      "La pluma simboliza el contacto delicado y consciente. Acariciar es reconocer, no consumir.",
    sombra: "Desconectar del tacto, vivir solo desde la cabeza.",
    ritual: "Con una pluma real o la punta de los dedos, recorre tus antebrazos. Cierra los ojos.",
    afirmacion: "Mi cuerpo es mi casa y lo habito con placer.",
  },
  {
    id: 3,
    palo: "Burlesque",
    titulo: "El Guante",
    frase: "Quitarse algo puede ser más potente que ponérselo.",
    mensaje:
      "Revelar de a poco es un arte. Quitarse un guante con calma es una declaración: el misterio se entrega, no se regala.",
    pregunta: "¿Qué estás lista para soltar, despacio, hoy?",
    accion: "Imagina que te quitas un guante. Muévelo con elegancia. Suelta.",
    esencia: "El guante enseña el arte de retirar con gracia, dejar que algo caiga en su tiempo.",
    sombra: "Arrancar de golpe, sin presencia, por vergüenza.",
    ritual: "Elige una prenda. Déjala caer con intención. Observa cómo cae.",
    afirmacion: "Suelto con elegancia lo que ya no me sirve.",
  },
  {
    id: 4,
    palo: "Burlesque",
    titulo: "El Foco",
    frase: "La mirada no te define; la que tú pones, sí.",
    mensaje:
      "En el escenario el foco ilumina a quien sabe habitarlo. Tú eliges dónde pones la luz: en el miedo o en el brillo.",
    pregunta: "¿A qué le estás dando el foco hoy?",
    accion: "Cierra los ojos. Imagina un foco cálido sobre ti. Quédate ahí 30 segundos.",
    esencia:
      "El foco es la atención dirigida. Brillar no depende de que miren, sino de dónde pones la luz.",
    sombra: "Vivir bajo el foco de los demás, sin encender el propio.",
    ritual: "Enciende una linterna o vela. Siéntate bajo su luz y di tu nombre en voz alta.",
    afirmacion: "Enciendo mi propio foco y habito la luz.",
  },
  {
    id: 5,
    palo: "Burlesque",
    titulo: "La Espalda",
    frase: "Girar y seguir siendo mirada es un arte.",
    mensaje:
      "Mostrar la espalda es confianza. Es decir: «sigo aquí, pero a mi ritmo». El misterio también se muestra de lado.",
    pregunta: "¿De qué lado te muestras hoy?",
    accion: "Gira los hombros despacio, como si saludas a alguien detrás. Regresa.",
    esencia: "La espalda expuesta es vulnerabilidad habitada, no abandono.",
    sombra: "Dar la espalda por huir, no por elegir cuándo volver.",
    ritual: "De espaldas a un espejo, mírate por encima del hombro. Sonríe.",
    afirmacion: "Mi espalda también cuenta mi historia.",
  },
  {
    id: 6,
    palo: "Burlesque",
    titulo: "El Abanico",
    frase: "Lo que ocultas con intención brilla más.",
    mensaje:
      "El abanico cubre y revela a la vez. Es el juego del burlesque: mostrar sin entregarlo todo, dejar que la imaginación complete.",
    pregunta: "¿Qué quieres cubrir hoy y qué revelar?",
    accion: "Acerca una mano al rostro como si te abanicaras. Baja la vista. Sube. Sonríe.",
    esencia: "El abanico es la danza entre mostrar y ocultar. El misterio es un imán, no un muro.",
    sombra: "Ocultar todo por miedo y nunca revelar nada.",
    ritual: "Con una hoja de papel como abanico, cubre medio rostro. Descúbrelo despacio.",
    afirmacion: "Juego con el misterio y dejo que la curiosidad me siga.",
  },
  {
    id: 7,
    palo: "Burlesque",
    titulo: "El Taconeo",
    frase: "Cada paso marca tu ritmo.",
    mensaje:
      "El tacón no es para verse bien: es para escucharse llegar. Tu ritmo es tu presencia antes de que digas una palabra.",
    pregunta: "¿A qué ritmo caminas hoy?",
    accion: "Da tres pasos lentos. Siente el tacón. No te apresures.",
    esencia: "El taconeo es la firma sonora del cuerpo. Caminar con ritmo es declarar que existes.",
    sombra: "Apresurarse para no ocupar espacio.",
    ritual: "Camina por tu casa contando cada paso. Hazlo lento, lento, lento.",
    afirmacion: "Mis pasos marcan el ritmo de mi vida.",
  },
  {
    id: 8,
    palo: "Burlesque",
    titulo: "El Labios Rojos",
    frase: "Tu boca dice más que palabras.",
    mensaje:
      "Los labios son el primer escenario. Un rojo bien puesto es una declaración: «estoy aquí y me elijo».",
    pregunta: "¿Qué quieres decir hoy sin palabras?",
    accion: "Pasa la lengua por el labio inferior. Sonríe apenas. Baja la vista.",
    esencia: "Los labios rojos son un símbolo de presencia deliberada. No decoran: afirman.",
    sombra: "Morderse los labios por nerviosismo, no por juego.",
    ritual: "Ponte tu labial favorito mirándote a los ojos en el espejo.",
    afirmacion: "Mi boca dice lo que quiero, cuando quiero.",
  },
  {
    id: 9,
    palo: "Burlesque",
    titulo: "La Mirada",
    frase: "Quien mira desde el placer, no pide permiso.",
    mensaje:
      "La mirada de la diva no busca aprobación: ofrece presencia. Mira desde adentro hacia afuera.",
    pregunta: "¿Desde dónde miras hoy?",
    accion: "Fija la mirada en un punto. Baja la barbilla. Sonríe con los ojos.",
    esencia: "La mirada es la primera frontera del magnetismo. Ver es un acto de soberanía.",
    sombra: "Bajar la mirada por costumbre, ceder el foco.",
    ritual: "Mírate en el espejo sin criticarte durante 60 segundos.",
    afirmacion: "Miro desde el placer y elijo lo que veo.",
  },
  {
    id: 10,
    palo: "Burlesque",
    titulo: "El Corset",
    frase: "Lo que te sostiene también te define.",
    mensaje: "El corset aprieta para revelar la forma. Tus límites no te encarcelan: te esculpen.",
    pregunta: "¿Qué límite te está esculpiendo hoy?",
    accion: "Estira la espalda. Respira hondo. Siente cómo te sostienes.",
    esencia: "El corset enseña que la estructura no es lo opuesto al placer: lo enmarca.",
    sombra: "Apretar tanto que no puedes respirar ni sentir.",
    ritual: "Inhala hasta sentir el corset invisible. Exhala soltando los hombros.",
    afirmacion: "Mis límites me esculpen, no me encierran.",
  },
  {
    id: 11,
    palo: "Burlesque",
    titulo: "La Bisagra",
    frase: "El movimiento está entre las cosas.",
    mensaje:
      "Lo que parece trivial —cruzar las piernas, girar la cabeza— es donde vive el magnetismo. La diva habita las bisagras.",
    pregunta: "¿Qué gesto pequeño estás dejando pasar hoy?",
    accion: "Mueve una muñeca despacio. Observa la articulación. Siente.",
    esencia:
      "La bisagra es el detalle. El magnetismo vive en las transiciones, no en las grandes declaraciones.",
    sombra: "Pensar que solo lo grande cuenta y despreciar lo pequeño.",
    ritual: "Tómate un minuto para hacer un solo gesto, muy despacio. Nada más.",
    afirmacion: "El magnetismo vive en mis detalles.",
  },
  {
    id: 12,
    palo: "Burlesque",
    titulo: "La Rotación",
    frase: "Volver la cara es empezar de nuevo.",
    mensaje:
      "Una diva no sigue recta si no lo desea: gira, regresa, reinicia. Cambiar de dirección no es inseguridad, es arte.",
    pregunta: "¿Hacia dónde quieres girar hoy?",
    accion: "Gira los hombros 90 grados. Quédate ahí. Respira.",
    esencia: "La rotación es el arte de reorientar sin perder el centro.",
    sombra: "Girar de puro miedo, sin habitar el cambio.",
    ritual: "Da media vuelta entera. Vuelve a darla. Quédate donde se sienta mejor.",
    afirmacion: "Cambio de dirección con gracia y vuelvo cuando quiero.",
  },
  {
    id: 13,
    palo: "Burlesque",
    titulo: "El Pañuelo",
    frase: "Lo que cae con suavidad también transforma.",
    mensaje:
      "Dejar caer una prenda con calma es una declaración. No es striptease: es entrega deliberada al momento.",
    pregunta: "¿Qué quieres dejar caer hoy, con suavidad?",
    accion: "Imagina una tela cayendo de tus hombros. Síguela con la mirada.",
    esencia: "El pañuelo enseña que soltar puede ser elegante y consciente.",
    sombra: "Caer de golpe, sin presencia, por vergüenza.",
    ritual: "Deja caer una prenda o tela. Observa cómo cae. Hazlo tres veces.",
    afirmacion: "Suelto con dulzura lo que ya no necesito.",
  },
  {
    id: 14,
    palo: "Burlesque",
    titulo: "El Descanso",
    frase: "La diva también se sienta.",
    mensaje:
      "El escenario exige pausa. Brillar no es no parar nunca: es saber cuándo sentarte y seguir siendo mirada.",
    pregunta: "¿Dónde te gustaría sentarte hoy, a propósito?",
    accion: "Siéntate despacio. Cruza las piernas. Quédate 30 segundos sin hacer nada.",
    esencia: "El descanso es parte del ritmo escénico, no su ausencia.",
    sombra: "Descansar con culpa, sin habitarlo.",
    ritual: "Siéntate como si fueras la dueña del lugar. Porque lo eres.",
    afirmacion: "Mis pausas también son escena.",
  },
  {
    id: 15,
    palo: "Burlesque",
    titulo: "El Telón Final",
    frase: "Cerrar es también un arte.",
    mensaje:
      "Bajar el telón a tiempo es soberanía. No todo se muestra siempre; lo que guardas también es tuyo.",
    pregunta: "¿Qué quieres cerrar hoy con elegancia?",
    accion: "Cierra los ojos. Imagina un telón cayendo. Respira.",
    esencia: "El telón final enseña que el cierre es un acto creativo, no una derrota.",
    sombra: "Cerrar de golpe o por miedo, sin presencia.",
    ritual: "Da por terminado algo hoy con un gesto deliberado: dobla la tela, cierra el cuaderno.",
    afirmacion: "Cierro con gracia lo que decido terminar.",
  },
  // ── Glamour (11) ──
  {
    id: 16,
    palo: "Glamour",
    titulo: "El Brillo",
    frase: "Tu luz no necesita permiso.",
    mensaje:
      "El glamour no es maquillaje: es la decisión de verse y dejar que otros te vean. El brillo empieza por dentro.",
    pregunta: "¿Qué te hace brillar hoy?",
    accion: "Coloca una mano en el pecho. Siente. Di: «hoy brillo».",
    esencia: "El brillo es la presencia que irradia desde la decisión de verse.",
    sombra: "Apagar el brillo para no molestar.",
    ritual: "Mírate al espejo y di tres cosas que te encantan de ti.",
    afirmacion: "Mi brillo enciende la habitación.",
  },
  {
    id: 17,
    palo: "Glamour",
    titulo: "El Perfume",
    frase: "Lo que dejas a tu paso también habla.",
    mensaje:
      "El perfume es la memoria invisible. No necesitas gritar para ser recordada: basta dejar una estela.",
    pregunta: "¿Qué huella quieres dejar hoy?",
    accion: "Imagina tu perfume favorito. Inhala. Sonríe al vacío.",
    esencia: "El perfume es la presencia que permanece cuando el cuerpo se va.",
    sombra: "Exagerar para ser notada, sin dejar estela real.",
    ritual: "Ponte tu aroma en las muñecas y el cuello, despacio.",
    afirmacion: "Dejo una huella que invita a volver.",
  },
  {
    id: 18,
    palo: "Glamour",
    titulo: "El Tacto",
    frase: "Lo que sientes, te transforma.",
    mensaje:
      "El glamour vive en los sentidos. Sentir la tela, la temperatura, la textura es reivindicar el cuerpo.",
    pregunta: "¿Qué textura te llama hoy?",
    accion: "Toca una tela. Cierra los ojos. Siente.",
    esencia: "El tacto es la puerta más directa al placer consciente.",
    sombra: "Anestesiarse, no sentir por costumbre.",
    ritual: "Rodea una prenda con tus manos. Describe en voz baja cómo se siente.",
    afirmacion: "Siento y me dejo tocar por la vida.",
  },
  {
    id: 19,
    palo: "Glamour",
    titulo: "La Seducción",
    frase: "Atraer no es perseguir.",
    mensaje:
      "Seducir es magnetizar, no convencer. La diva no corre tras nadie: hace que quieran acercarse.",
    pregunta: "¿A quién o qué quieres atraer hoy?",
    accion: "Imagina un imán en tu pecho. Siente que atrae, no persigue.",
    esencia: "La seducción es la energía que convoca. No es estrategia: es estado.",
    sombra: "Persistir, insistir, desesperar por atención.",
    ritual: "Escribe lo que quieres atraer. Léelo en voz baja. Quema el papel.",
    afirmacion: "Atraigo sin perseguir, desde mi magnetismo.",
  },
  {
    id: 20,
    palo: "Glamour",
    titulo: "El Oído",
    frase: "Escucharte es el primer glamor.",
    mensaje: "La diva escucha su cuerpo antes de pedir que la escuchen. Lo que nombra, lo habita.",
    pregunta: "¿Qué te dice tu cuerpo hoy?",
    accion: "Cierra los ojos. Escucha tu respiración 30 segundos. No cambies nada.",
    esencia: "El oído interior es la base del autoconocimiento profundo.",
    sombra: "Ignorar la voz propia para contentar a otras.",
    ritual: "Pon música lenta. Escúchala con todo el cuerpo, no solo los oídos.",
    afirmacion: "Me escucho primero y me honro.",
  },
  {
    id: 21,
    palo: "Glamour",
    titulo: "El Sabor",
    frase: "Degustar la vida es un acto de poder.",
    mensaje:
      "El glamour también es la boca. Comer despacio, saborear, disfrutar es rechazar la prisa como virtud.",
    pregunta: "¿Qué quieres saborear hoy?",
    accion: "Toma un sorbo de algo que te guste. Hazlo lento. Siente.",
    esencia: "El sabor es el placer consciente, opuesto al consumo automático.",
    sombra: "Tragar sin masticar, vivir sin saborear.",
    ritual: "Come algo que amas, despacio, sin pantalla.",
    afirmacion: "Saboreo mi vida, bocado a bocado.",
  },
  {
    id: 22,
    palo: "Glamour",
    titulo: "La Piel",
    frase: "Tu envoltura es tu templo.",
    mensaje:
      "La piel no es envoltorio: es frontera y celebración. Cuidarla es reconocer que habitas un cuerpo sagrado.",
    pregunta: "¿Cómo cuidas tu piel hoy?",
    accion: "Pasa una crema o aceite por las manos. Siente el calor.",
    esencia: "La piel es la casa del placer. Cuidarla es habitarla.",
    sombra: "Descuidar el cuerpo por considerarlo poco importante.",
    ritual: "Úngete con aceite después de bañarte, mirándote.",
    afirmacion: "Mi piel es mi templo y la habito con cuidado.",
  },
  {
    id: 23,
    palo: "Glamour",
    titulo: "El Color",
    frase: "Lo que vibra en ti también pinta tu día.",
    mensaje: "El color no es adorno: es estado. Elegir un color es elegir cómo quieres sentirte.",
    pregunta: "¿De qué color te sientes hoy?",
    accion: "Imagina tu color. Vístelo en la mente. Sonríe.",
    esencia: "El color es la emoción hecha luz. Usarlo es declarar tu estado.",
    sombra: "Vivir solo en negro para no molestar.",
    ritual: "Elige una prenda de tu color de hoy. Póntela a propósito.",
    afirmacion: "Mi color del día es mi declaración.",
  },
  {
    id: 24,
    palo: "Glamour",
    titulo: "La Lentejuela",
    frase: "Lo pequeño refleja más que lo grande.",
    mensaje:
      "Las lentejuelas brillan con el movimiento. Sin él, son puntos. Tú das vida a lo que llevas.",
    pregunta: "¿Qué pequeño detalle quieres que brille hoy?",
    accion: "Imagina una lentejuela en tu muñeca. Mueve la mano. Brilla.",
    esencia: "La lentejuela enseña que el detalle brillante solo vive cuando te mueves.",
    sombra: "Quedarse inmóvil esperando que todo brille solo.",
    ritual: "Agrega un detalle brillante a tu día: labial, anillo, pañuelo.",
    afirmacion: "Mi movimiento hace brillar los detalles.",
  },
  {
    id: 25,
    palo: "Glamour",
    titulo: "El Misterio",
    frase: "Lo que no dices también atrae.",
    mensaje:
      "El misterio no es esconderse: es dosificar. Reservar algo para ti es un acto de poder y de glamour.",
    pregunta: "¿Qué quieres guardarte hoy?",
    accion: "Inhala. Cierra la boca. Sonríe sin explicar. Quédate ahí.",
    esencia: "El misterio es el silencio cargado de presencia.",
    sombra: "Esconderte por miedo y llamarlo misterio.",
    ritual: "Hoy responde una vez menos de lo que podrías. Quédate con el silencio.",
    afirmacion: "Mi silencio también es poder.",
  },
  {
    id: 26,
    palo: "Glamour",
    titulo: "El Reflejo",
    frase: "Lo que ves en ti, otros lo verán.",
    mensaje:
      "El espejo no miente: devuelve lo que llevas. Si te ves con amor, eso reflejas. El glamour empieza en cómo te miras.",
    pregunta: "¿Cómo te miras en el espejo?",
    accion: "Mírate un minuto sin criticarte. Di una cosa bonita en voz alta.",
    esencia: "El reflejo es la proyección interior hecha imagen.",
    sombra: "Evitarte los espejos o usarte solo para corregir.",
    ritual: "Mírate a los ojos en el espejo y di: «me gusta lo que veo».",
    afirmacion: "Me veo con amor y eso reflejo al mundo.",
  },
  // ── Divas (11) ──
  {
    id: 27,
    palo: "Divas",
    titulo: "La Diva",
    frase: "Ella sabe que el escenario es suyo.",
    mensaje:
      "La Diva no pide permiso para ocupar espacio. Llega, respira y deja que su presencia haga el resto. Encarnarla es recordar que el escenario —cualquiera— también es tuyo.",
    pregunta: "¿En qué escenario te cuesta sentir que eres la diva?",
    accion: "Estira la espalda, baja los hombros, mira al frente. Quédate ahí un minuto.",
    esencia: "La Diva es la soberanía encarnada: presencia sin disculpa.",
    sombra: "Confundir diva con prepotencia; ocupar espacio para pisar, no para habitar.",
    ritual: "Párate en una puerta de tu casa. Cruza como si entraras a tu propio escenario.",
    afirmacion: "El escenario es mío y ocupo mi lugar con placer.",
  },
  {
    id: 28,
    palo: "Divas",
    titulo: "La Musa",
    frase: "Ella inspira primero a sí misma.",
    mensaje:
      "La Musa no espera ser inspirada: se inspira. Cultiva lo que le mueve la sangre para que luego mueva a otras.",
    pregunta: "¿Qué te mueve la sangre hoy?",
    accion: "Piensa en algo que amas. Sonríe por él, sin motivo, 20 segundos.",
    esencia: "La Musa es la creadora de su propio encanto antes de ofrecerlo.",
    sombra: "Esperar siempre que otros te inspiren, sin encender la propia llama.",
    ritual: "Escucha una canción que te encienda. Baila sola, con los ojos cerrados.",
    afirmacion: "Me inspiro y enciendo mi propia llama.",
  },
  {
    id: 29,
    palo: "Divas",
    titulo: "La Domadora",
    frase: "Ella doma primero su propio miedo.",
    mensaje:
      "La Domadora conoce la fiera que lleva dentro: la sensualidad indomable. No la reprimen: la guía, la monta, la conduce.",
    pregunta: "¿Qué fiera tuya lleva tiempo sin salir?",
    accion: "Cierra los puños. Respira. Ábrelos despacio. Suelta la fiera.",
    esencia: "La Domadora gobierna su energía instintiva sin negarla.",
    sombra: "Reprimir la sensualidad hasta olvidar que existe, o soltarla sin control.",
    ritual: "Escribe lo que temes de ti misma. Léelo. Quémalo con respeto.",
    afirmacion: "Domino mi fiera y la llevo de la mano.",
  },
  {
    id: 30,
    palo: "Divas",
    titulo: "La Pin-up",
    frase: "Ella juega con la mirada, no le pide permiso.",
    mensaje:
      "La Pin-up coquetea con el mundo desde la complicidad. No busca ser querida: se divierte siendo vista, a su manera.",
    pregunta: "¿Cómo juegas hoy con la mirada?",
    accion: "Guiña un ojo al espejo. Sonríe pícara. Quédate con esa energía.",
    esencia: "La Pin-up es el placer lúdico de verse y dejarse ver.",
    sombra: "Depender de la mirada ajena para sentirte viva.",
    ritual: "Tómate una foto sin filtro, jugando. No la publique: guárdala para ti.",
    afirmacion: "Juego con la mirada y me divierto siendo vista.",
  },
  {
    id: 31,
    palo: "Divas",
    titulo: "La Vedette",
    frase: "Ella encanta porque está encantada.",
    mensaje:
      "La Vedette disfruta su propia música. No baila para que aplaudan: baila porque la habita, y eso enamora.",
    pregunta: "¿Qué te encanta hacer por el solo placer?",
    accion: "Pon música. Muévete como te dé ganas, sin público.",
    esencia: "La Vedette es el encanto que emana de quien se disfruta.",
    sombra: "Realizar solo para aplausos, sin habitar el propio deleite.",
    ritual: "Pon tu canción favorita y baila tres minutos, sola.",
    afirmacion: "Estoy encantada conmigo y eso enamora.",
  },
  {
    id: 32,
    palo: "Divas",
    titulo: "La Cabaret",
    frase: "Ella crea intimidad en cualquier sala.",
    mensaje:
      "La Cabaret transforma cualquier espacio en una carpa íntima. No necesita grandes luces: crea cercanía con la mirada y la voz.",
    pregunta: "¿En qué espacio quieres crear intimidad hoy?",
    accion: "Baja la voz. Mírate a los ojos en el espejo. Habla suave.",
    esencia: "La Cabaret es la maestra de la cercanía y la atmósfera.",
    sombra: "Pensar que la intimidad requiere condiciones perfectas.",
    ritual: "Enciende una vela. Habla en voz baja sobre algo que amas.",
    afirmacion: "Creo intimidad donde sea que esté.",
  },
  {
    id: 33,
    palo: "Divas",
    titulo: "La Estrella",
    frase: "Ella brilla sin competir con nadie.",
    mensaje:
      "La Estrella no opaca a otras: ilumina su constancia. Brillar es un acto solitario y generoso a la vez.",
    pregunta: "¿Con quién te estás comparando hoy?",
    accion: "Cierra los ojos. Respira. Di: «mi brillo es único».",
    esencia: "La Estrella es el brillo que no compite: solo existe.",
    sombra: "Comparar tu brillo con el de otras hasta apagarte.",
    ritual: "Mírate en el espejo y di: «yo soy mi propia constelación».",
    afirmacion: "Brillo sin competir, porque mi luz es única.",
  },
  {
    id: 34,
    palo: "Divas",
    titulo: "La Reina",
    frase: "Ella gobierna desde el placer, no desde el control.",
    mensaje:
      "La Reina no necesita gritar para mandar. Su poder viene de habitar su cuerpo y su deseo. Gobernar es servirse primero.",
    pregunta: "¿Desde dónde gobiernas tu día?",
    accion: "Estira la columna. Levanta el mentón. Respira hondo.",
    esencia: "La Reina es el poder asentado en el cuerpo, no en el miedo.",
    sombra: "Gobernar desde el control o la culpa, no desde el placer.",
    ritual: "Hoy di que no a algo que no te nutre. No expliques.",
    afirmacion: "Gobernar mi vida desde el placer es mi soberanía.",
  },
  {
    id: 35,
    palo: "Divas",
    titulo: "La Hechicera",
    frase: "Ella transforma con su mirada.",
    mensaje:
      "La Hechicera no ruega: encanta. Transforma la realidad con su presencia, su voz y su intención. Lo que toca, lo cambia.",
    pregunta: "¿Qué quieres transformar hoy?",
    accion: "Mírate en el espejo. Di una intención en voz baja. Quédate.",
    esencia: "La Hechicera es la presencia que altera la realidad sin esfuerzo.",
    sombra: "Usar la energía para manipular, no para transformar.",
    ritual: "Escribe una intención. Léela tres veces, suave.",
    afirmacion: "Mi presencia transforma lo que toca.",
  },
  {
    id: 36,
    palo: "Divas",
    titulo: "La Traviesa",
    frase: "Ella juega donde otras se avergüenzan.",
    mensaje:
      "La Traviesa se ríe de lo que otras temen. Toma la vergüenza y la convierte en juego, en gesto, en chispa.",
    pregunta: "¿De qué quieres reírte hoy?",
    accion: "Sonríe pícara al espejo. Guiña un ojo. Quédate con esa chispa.",
    esencia: "La Traviesa es la que burla el miedo con humor y gracia.",
    sombra: "Usar la risa para esconder sin transformar.",
    ritual: "Piensa en algo que te da vergüenza. Hazle una broma en voz alta.",
    afirmacion: "Juego con la vergüenza y la vuelvo chispa.",
  },
  {
    id: 37,
    palo: "Divas",
    titulo: "La Soberana",
    frase: "Ella se pertenece por completo.",
    mensaje:
      "La Soberana es la suma de todas las divas. No pide, no ruega, no se disculpa: habita. Es la mujer que volvió a sí misma y decidió quedarse.",
    pregunta: "¿A qué volviste hoy que es tuyo?",
    accion: "Pon una mano en el pecho. Di: «me pertenezco». Respira.",
    esencia: "La Soberana es la soberanía escénica plena: ser dueña de uno mismo.",
    sombra: "Entregar la soberanía por miedo a quedarte sola.",
    ritual: "Mírate en el espejo a los ojos y di: «soy mía, soy completa».",
    afirmacion: "Me pertenezco por completo y elijo quedarme conmigo.",
  },
];

// Símbolos por palo para el dorso/reverso
export const PALO_SVG: Record<Palo, string> = {
  Burlesque: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 18h18M4 14c3 2 13 2 16 0M5 10c3-2 11-2 14 0M6 6c3-1 9-1 12 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  Glamour: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2l2.4 7.4H22l-6 4.4 2.3 7.2-6.3-4.6L5.7 21l2.3-7.2-6-4.4h7.6z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
  Divas: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3c4 4 7 7 7 11a7 7 0 11-14 0c0-4 3-7 7-11z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
};

export const PALO_SUBTITULO: Record<Palo, string> = {
  Burlesque: "el arte de revelar",
  Glamour: "el brillo y los sentidos",
  Divas: "arquetipos para encarnar",
};

// Las tiradas
export interface Tirada {
  id: string;
  nombre: string;
  sub: string;
  posiciones: string[];
}

export const TIRADAS: Tirada[] = [
  {
    id: "diva",
    nombre: "La Diva del Día",
    sub: "Tu mensaje y tu ritual de placer para hoy.",
    posiciones: ["Tu diva de hoy"],
  },
  {
    id: "numero",
    nombre: "El Número de Burlesque",
    sub: "La entrada, el juego y la revelación.",
    posiciones: ["El telón", "El número", "El aplauso"],
  },
  {
    id: "camerino",
    nombre: "El Camerino de la Diva",
    sub: "Una consulta profunda sobre tu sensualidad y tu magnetismo.",
    posiciones: ["Esencia", "Sombra", "Acción", "Ritual", "Afirmación"],
  },
];
