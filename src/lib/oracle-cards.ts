// Las 37 cartas del Oráculo de Burlesque, Divas y Glamour.
export interface OraCarta {
  n: number;
  palo: string;
  titulo: string;
  mensaje: string;
  pregunta: string;
  accion: string;
  frase: string;
  esencia: string;
  escena: string;
  sombra: string;
  ritual: string;
  escribir: string[];
  afirmacion: string;
}

export const ORA_CARTAS: OraCarta[] = [
  {
    n: 0,
    palo: "Carta 0",
    titulo: "El Gran Telón",
    mensaje:
      "Detrás del gran telón no hay culpa ni vergüenza: hay juego, deseo y una mujer que se permite disfrutar de sí misma.",
    pregunta: "¿Qué placer te estás negando por miedo a lo que digan?",
    accion:
      "Pon una canción que te haga sentir sensual. Camina despacio por tu casa como si cruzaras un gran telón y entraras a tu propio cabaret.",
    frase: "Bienvenida a mi escenario. Aquí el placer está permitido.",
    esencia:
      "El Gran Telón es la puerta de entrada a un mundo donde el placer está permitido. Detrás de él no hay culpa, juicio ni vergüenza: hay una mujer que se da permiso para jugar, desear y disfrutar de sí misma. Esta carta abre el mazo porque nada de lo que viene es posible sin ese permiso.",
    escena:
      'Cuando El Gran Telón está activo, te permites ser sensual sin pedir disculpas. Te vistes, te mueves y hablas desde el disfrute. En tu trabajo, muestras tu lado más magnético sin miedo a "ser demasiado".',
    sombra:
      "Esta carta puede aparecer cuando cargas mandatos que te dicen que el placer es peligroso, frívolo o de otras. También puede señalar que vives tu sensualidad solo en secreto, como si no fuera parte de quien eres.",
    ritual:
      'Elige una tela roja: un pañuelo, una cortina, una prenda. Cuélgala en una puerta de tu casa. Cada vez que la cruces durante siete días, di en voz baja: "Aquí el placer está permitido", y entra caminando como si salieras a escena.',
    escribir: [
      "¿Qué me enseñaron sobre el placer y la sensualidad?",
      "¿Qué placer me estoy negando?",
      "¿Cómo sería mi vida si el disfrute fuera una prioridad?",
    ],
    afirmacion: "Cruzo el gran telón. Mi placer es mío y está permitido.",
  },
  {
    n: 1,
    palo: "Burlesque",
    titulo: "La Pluma",
    mensaje:
      "La suavidad también es poder. No necesitas empujar: una caricia leve también deja huella.",
    pregunta: "¿Dónde estás usando fuerza cuando bastaría la suavidad?",
    accion:
      "Recorre tu brazo con la yema de los dedos, muy lento, como si fuera una pluma. Respira y nota cómo cambia tu energía.",
    frase: "Lo suave también conquista.",
    esencia:
      "La Pluma es la sensualidad de lo leve. En el burlesque, una pluma roza la piel y despierta más que cualquier gesto brusco. Esta carta te recuerda que la suavidad no es debilidad: es una forma refinada de poder.",
    escena:
      "Con La Pluma activa, hablas con un tono más suave y el público se acerca para escucharte. Tus movimientos son lentos y elegantes. Seduces sin empujar.",
    sombra:
      "Puede indicar que vas por la vida con la guardia alta, usando fuerza donde no hace falta. O lo contrario: una suavidad que se vuelve sumisión y no te deja poner límites.",
    ritual:
      "Con una pluma o con la yema de tus dedos, recorre lentamente tus brazos, cuello y rostro durante cinco minutos, con música suave. Respira profundo y nota qué se despierta en tu cuerpo.",
    escribir: [
      "¿Dónde uso la fuerza cuando bastaría la suavidad?",
      "¿Qué me hace sentir delicada y poderosa a la vez?",
      "¿Cómo sería seducir sin esfuerzo?",
    ],
    afirmacion: "Mi suavidad es poder. Lo leve en mí deja huella.",
  },
  {
    n: 2,
    palo: "Burlesque",
    titulo: "El Abanico",
    mensaje:
      "Mostrar y ocultar es un arte. Lo que insinúas atrae más que lo que entregas de golpe.",
    pregunta: "¿Qué estás mostrando entero antes de tiempo?",
    accion:
      "Con un abanico o con tus manos, cubre tu rostro y descúbrelo lentamente, sosteniendo la mirada al final.",
    frase: "Esto es solo el comienzo.",
    esencia:
      "El Abanico es el símbolo máximo del juego entre mostrar y ocultar. Se abre, se cierra, cubre y revela. Esta carta enseña que el magnetismo vive en la anticipación: lo que insinúas atrae más que lo que entregas de golpe.",
    escena:
      "Cuando El Abanico está activo, cuentas tus historias por capas. En tus redes, generas curiosidad antes de revelar. En una conversación, guardas algo para el final.",
    sombra:
      "Puede señalar que te muestras entera de inmediato y luego sientes que no queda misterio. O que te escondes tanto detrás del abanico que nadie llega a verte.",
    ritual:
      "Con un abanico o con tus manos, practica frente al espejo: cubre tu rostro, deja ver solo tus ojos, luego tu sonrisa, y al final revélate completa sosteniendo la mirada. Repítelo con distintas canciones.",
    escribir: [
      "¿Qué muestro demasiado pronto?",
      "¿Qué escondo por miedo y no por estrategia?",
      "¿Cómo puedo crear más anticipación en mi vida y mi trabajo?",
    ],
    afirmacion: "Muestro y oculto a mi ritmo. Mi misterio es mi encanto.",
  },
  {
    n: 3,
    palo: "Burlesque",
    titulo: "El Guante",
    mensaje:
      "El placer está en el proceso, no solo en el final. Disfruta cada paso como si fuera un acto.",
    pregunta: "¿Qué estás apurando que merece ser saboreado?",
    accion:
      "Haz una tarea cotidiana, como ponerte crema o servirte un té, con la lentitud y la intención de quien se quita un guante en escena.",
    frase: "Me tomo mi tiempo, y vale la pena esperarme.",
    esencia:
      "El Guante representa el arte de saborear el proceso. En el burlesque, quitarse un guante puede durar una canción entera, dedo por dedo. Esta carta te invita a dejar de correr hacia el final y a disfrutar cada momento.",
    escena:
      "Con El Guante activo, haces las cosas con intención y lentitud. Tu público disfruta del camino contigo. En la vida, te das tiempo para comer, vestirte y descansar con placer.",
    sombra:
      "Puede indicar que vives con prisa y te pierdes el disfrute. O que postergas tanto el final que nunca llegas a concretar.",
    ritual:
      "Elige una rutina diaria (vestirte, ducharte, tomar café) y hazla durante una semana el doble de lento, prestando atención a cada sensación como si fuera un acto en escena.",
    escribir: [
      "¿Qué hago con prisa que podría disfrutar?",
      "¿Qué parte del proceso me estoy perdiendo?",
      "¿Cómo se siente hacer algo solo por placer?",
    ],
    afirmacion: "Saboreo cada paso. Vale la pena esperarme.",
  },
  {
    n: 4,
    palo: "Burlesque",
    titulo: "El Corsé",
    mensaje:
      "La estructura te sostiene, pero no debe asfixiarte. Revisa qué límites te cuidan y cuáles te aprietan.",
    pregunta: "¿Qué regla te impusiste que ya no te deja respirar?",
    accion:
      "Pon las manos en tu cintura, inhala ampliando las costillas contra tus palmas y exhala soltando una tensión.",
    frase: "Elijo lo que me sostiene y suelto lo que me aprieta.",
    esencia:
      "El Corsé habla de la estructura que te da forma y de la que te aprieta. Bien ajustado, te sostiene y te hace sentir poderosa. Demasiado apretado, no te deja respirar. Esta carta te invita a revisar tus límites, mandatos y reglas.",
    escena:
      "Cuando El Corsé está en equilibrio, tienes disciplina sin rigidez. Sabes qué te sostiene y lo usas a tu favor. Tu postura y tu presencia transmiten seguridad.",
    sombra:
      "Puede aparecer cuando vives atrapada en exigencias: el cuerpo perfecto, la imagen perfecta, la mujer perfecta. O cuando no tienes ninguna estructura y te sientes sin forma.",
    ritual:
      'Escribe en dos columnas: "lo que me sostiene" y "lo que me aprieta". Elige una regla de la segunda columna y suéltala esta semana. Cada noche, pon las manos en tu cintura y respira ampliando las costillas.',
    escribir: [
      "¿Qué exigencia me está quitando el aire?",
      "¿Qué estructura me hace sentir poderosa?",
      "¿De quién son las reglas que sigo?",
    ],
    afirmacion: "Elijo lo que me sostiene. Suelto lo que me aprieta.",
  },
  {
    n: 5,
    palo: "Burlesque",
    titulo: "La Media",
    mensaje:
      "Lo sensual está en el detalle. Una línea, una textura, un gesto pequeño pueden encender todo.",
    pregunta: "¿Qué detalle de ti misma has dejado de cuidar?",
    accion:
      "Elige un detalle para hoy (unas medias, un aroma, un anillo) y diséñalo solo para tu propio placer.",
    frase: "El encanto está en los detalles.",
    esencia:
      "La Media representa la sensualidad del detalle. Una línea en la pierna, una textura, un encaje: lo pequeño puede ser lo más provocador. Esta carta te invita a cuidar los detalles que te hacen sentir deseable para ti misma.",
    escena:
      "Con La Media activa, tu imagen tiene detalles que te distinguen. Cuidas lo que otros no ven a primera vista. Tu público descubre algo nuevo de ti cada vez que te mira.",
    sombra:
      "Puede señalar que dejaste de arreglarte para ti y solo lo haces para otros. O que te pierdes en los detalles y te olvidas del conjunto.",
    ritual:
      "Cada mañana durante una semana, elige un detalle sensual solo para ti: una prenda, un aroma, un accesorio. No tiene que verlo nadie. Al final del día, anota cómo te hizo sentir.",
    escribir: [
      "¿Qué detalle me hace sentir sensual?",
      "¿Para quién me arreglo?",
      "¿Qué detalle quiero que sea mi sello?",
    ],
    afirmacion: "Me cuido en los detalles. Mi encanto está en lo pequeño.",
  },
  {
    n: 6,
    palo: "Burlesque",
    titulo: "La Liga",
    mensaje:
      "Tienes secretos que son solo tuyos. No todo tiene que ser mostrado para ser poderoso.",
    pregunta: "¿Qué parte de ti quieres guardar solo para ti?",
    accion:
      "Ponte algo que nadie vea y que te haga sentir sensual. Lleva ese secreto contigo todo el día.",
    frase: "Hay cosas de mí que solo conocen quienes se acercan.",
    esencia:
      "La Liga es el secreto sensual que solo tú conoces. No todo lo poderoso tiene que ser visible. Esta carta honra tu intimidad, tus placeres privados y esa parte de ti que no le debes a nadie.",
    escena:
      "Con La Liga activa, caminas con una sonrisa cómplice porque sabes algo que otros no saben. Tu energía tiene profundidad y misterio. Compartes lo justo y guardas lo sagrado.",
    sombra:
      "Puede indicar que sientes que debes mostrarlo todo para ser valorada. O que guardas tanto que nadie llega a conocerte de verdad.",
    ritual:
      "Durante tres días, lleva contigo algo sensual que nadie vea: una prenda, un aroma en la piel, un objeto en el bolsillo. Cada vez que lo recuerdes, respira y sonríe para ti.",
    escribir: [
      "¿Qué parte de mí quiero guardar solo para mí?",
      "¿Qué secretos de placer me pertenecen?",
      "¿Dónde siento que tengo que mostrar de más?",
    ],
    afirmacion: "Mis secretos son míos. Mi intimidad es sagrada.",
  },
  {
    n: 7,
    palo: "Burlesque",
    titulo: "La Boa",
    mensaje: "Exagera un poco. El exceso con humor y estilo también es una forma de libertad.",
    pregunta: '¿Dónde te estás quedando corta por miedo a ser "demasiado"?',
    accion: "Ponte el accesorio más exagerado que tengas y baila una canción entera con él.",
    frase: "Si voy a brillar, que sea con todo.",
    esencia:
      'La Boa es el exceso con estilo. Plumas largas, movimiento amplio, presencia que ocupa espacio. Esta carta te invita a dejar de achicarte y a permitirte ser "demasiado" con humor y glamour.',
    escena:
      "Cuando La Boa está activa, te vistes con audacia, te ríes fuerte y te mueves amplio. En tus contenidos te atreves con colores, frases y gestos que te diferencian. Tu público te recuerda porque no pasas desapercibida.",
    sombra:
      "Puede indicar que te contienes por miedo a que te juzguen. O que usas el exceso como armadura para no mostrar tu vulnerabilidad.",
    ritual:
      'Arma un "look de boa": el conjunto más exagerado que puedas crear con lo que tienes. Póntelo, pon tu canción más teatral y baila sin pudor. Tómate una foto como recuerdo de tu versión más grande.',
    escribir: [
      '¿Cuándo me dijeron que era "demasiado"?',
      "¿Qué haría si no tuviera miedo de exagerar?",
      "¿Dónde me estoy quedando corta?",
    ],
    afirmacion: "Ocupo mi espacio con estilo. Ser mucho es mi derecho.",
  },
  {
    n: 8,
    palo: "Burlesque",
    titulo: "Las Borlas",
    mensaje: "El juego y la picardía son parte de tu sensualidad. No todo tiene que ser solemne.",
    pregunta: "¿Cuándo fue la última vez que te sentiste traviesa?",
    accion: "Haz algo juguetón hoy: un baile tonto, un mensaje coqueto, una foto divertida.",
    frase: "Me tomo en serio mi derecho a jugar.",
    esencia:
      "Las Borlas son la picardía y el humor del burlesque. Giran, juegan y hacen reír. Esta carta te recuerda que la sensualidad no tiene que ser solemne: también puede ser divertida, traviesa y liberadora.",
    escena:
      "Con Las Borlas activas, mezclas humor y sensualidad. Te ríes de ti misma, juegas con tu público y creas momentos inesperados. Tu energía alegre es contagiosa.",
    sombra:
      "Puede señalar que te tomas tu cuerpo y tu imagen con demasiada seriedad. O que usas el chiste para no mostrar tu lado más profundo.",
    ritual:
      "Haz algo travieso cada día durante una semana: un baile tonto, un mensaje coqueto, una foto divertida, una broma. Anota qué se despierta en ti cuando juegas.",
    escribir: [
      "¿Cuándo fue la última vez que me sentí traviesa?",
      "¿Qué me impide jugar?",
      "¿Cómo sería mi sensualidad si fuera más divertida?",
    ],
    afirmacion: "Juego con mi sensualidad. Mi risa también seduce.",
  },
  {
    n: 9,
    palo: "Burlesque",
    titulo: "El Shimmy",
    mensaje:
      "Tu cuerpo necesita moverse para soltar lo que carga. El placer vive en el movimiento.",
    pregunta: "¿Qué emoción tienes guardada en el cuerpo?",
    accion: "Pon música y sacude los hombros y el pecho durante un minuto, riendo si te sale.",
    frase: "Mi cuerpo sabe disfrutar.",
    esencia:
      "El Shimmy es el movimiento que sacude y libera. Hombros, pecho y cadera vibran y sueltan lo que el cuerpo carga. Esta carta te invita a mover lo que está estancado y a reconectar con el placer a través del cuerpo.",
    escena:
      "Cuando El Shimmy está activo, tu cuerpo está suelto y vivo. Te mueves con naturalidad, tus gestos fluyen y tu energía se siente. El público percibe tu disfrute.",
    sombra:
      "Puede indicar que tu cuerpo está rígido, cargado de tensión o de emociones no expresadas. O que te desconectas del cuerpo y vives solo en la cabeza.",
    ritual:
      "Cada día durante una semana, pon una canción alegre y haz shimmy durante tres minutos: sacude hombros, pecho y caderas. Termina con las manos en el pecho, respirando y sintiendo tu corazón.",
    escribir: [
      "¿Qué emoción tengo guardada en el cuerpo?",
      "¿Cuándo me siento más viva en mi cuerpo?",
      "¿Qué necesito sacudirme de encima?",
    ],
    afirmacion: "Mi cuerpo se mueve y se libera. Disfruto en movimiento.",
  },
  {
    n: 10,
    palo: "Burlesque",
    titulo: "El Guiño",
    mensaje:
      "La complicidad seduce. Un gesto pequeño puede crear una conexión enorme con tu público.",
    pregunta: "¿Cómo puedes crear complicidad con quienes te miran?",
    accion:
      "En tu próximo video o encuentro, incluye un gesto cómplice: un guiño, una sonrisa de lado, una pausa traviesa.",
    frase: "Esto queda entre tú y yo.",
    esencia:
      "El Guiño es la complicidad hecha gesto. En el burlesque, la artista le guiña al público y lo hace parte del secreto. Esta carta habla de crear conexión íntima con quienes te miran.",
    escena:
      "Con El Guiño activo, tu público siente que le hablas a cada una en particular. Usas el humor cómplice, los guiños internos y los gestos que crean comunidad.",
    sombra:
      "Puede señalar que te comunicas de forma distante o demasiado formal. O que buscas complicidad con todo el mundo y pierdes autenticidad.",
    ritual:
      "En tus próximos tres contenidos o encuentros, incluye un gesto cómplice: un guiño, una frase que solo tu comunidad entienda, una sonrisa de lado. Observa cómo responde tu público.",
    escribir: [
      "¿Cómo creo complicidad con las personas?",
      "¿Qué bromas internas tiene mi comunidad?",
      "¿Con quién quiero sentirme más cercana?",
    ],
    afirmacion: "Creo complicidad con una mirada. Mi público es parte del secreto.",
  },
  {
    n: 11,
    palo: "Burlesque",
    titulo: "El Hombro",
    mensaje:
      "La mirada por encima del hombro es la del misterio. También puedes seducir mientras te alejas.",
    pregunta: "¿Qué pasaría si dejaras de perseguir y empezaras a dejarte buscar?",
    accion:
      "Camina unos pasos de espaldas al espejo y mírate por encima del hombro con media sonrisa.",
    frase: "Si quieres más, ya sabes dónde encontrarme.",
    esencia:
      "El Hombro es la mirada por encima del hombro: el gesto de quien se aleja y aun así atrae. Esta carta habla del magnetismo de no perseguir, de dejarte buscar y de confiar en tu poder de atracción.",
    escena:
      "Cuando El Hombro está activo, no ruegas atención. Te muestras, invitas y dejas espacio para que otros se acerquen. Tu seguridad genera deseo.",
    sombra:
      "Puede indicar que persigues personas, oportunidades o clientas, y eso te quita poder. O que te alejas tanto que cortas toda posibilidad de conexión.",
    ritual:
      "Frente al espejo, camina unos pasos de espaldas, gira la cabeza y mírate por encima del hombro con media sonrisa. Repítelo hasta que te salga natural. Luego elige una situación donde dejarás de perseguir esta semana.",
    escribir: [
      "¿A quién o qué estoy persiguiendo?",
      "¿Qué pasaría si me dejara buscar?",
      "¿Cómo se siente confiar en mi atracción?",
    ],
    afirmacion: "No persigo. Atraigo con mi forma de irme.",
  },
  {
    n: 12,
    palo: "Burlesque",
    titulo: "La Revelación",
    mensaje:
      "Llegó el momento de mostrar lo que has guardado. La revelación es el clímax de toda función.",
    pregunta: "¿Qué parte de ti está lista para ser vista?",
    accion:
      "Comparte hoy algo de ti que nunca hayas mostrado: un talento, una historia, una faceta.",
    frase: "Esto soy yo, sin velos.",
    esencia:
      "La Revelación es el clímax del acto de burlesque: el momento en que la artista muestra lo que había guardado. Esta carta te dice que llegó la hora de dejar ver esa parte de ti que has protegido por tanto tiempo.",
    escena:
      "Con La Revelación activa, compartes algo nuevo de ti: un talento, una historia, una faceta. Tu público siente que te conoce más y te admira por tu valentía.",
    sombra:
      "Puede señalar que te quedas en la espera eterna, sin animarte a mostrarte. O que te revelas sin cuidado, en espacios que no te sostienen.",
    ritual:
      "Escribe qué parte de ti está lista para ser vista. Elige un espacio seguro (una amiga, tu comunidad, tus redes) y compártela esta semana. Después, celebra tu valentía con un gesto de placer.",
    escribir: [
      "¿Qué parte de mí nunca he mostrado?",
      "¿Qué temo que pase si me revelo?",
      "¿En qué espacios me siento segura para mostrarme?",
    ],
    afirmacion: "Me revelo a mi tiempo. Lo que muestro de mí es un regalo.",
  },
  {
    n: 13,
    palo: "Glamour",
    titulo: "La Lentejuela",
    mensaje: "Estás hecha para brillar. Cada parte de ti refleja la luz de una forma distinta.",
    pregunta: "¿Qué parte de tu brillo estás apagando para no incomodar?",
    accion:
      "Ponte algo que brille hoy, aunque sea pequeño, y mírate con orgullo cada vez que lo veas.",
    frase: "No pido disculpas por brillar.",
    esencia:
      "La Lentejuela es el brillo que refleja la luz desde mil ángulos. Cada faceta tuya brilla de una forma distinta. Esta carta te dice que estás hecha para brillar y que apagarte no protege a nadie.",
    escena:
      "Con La Lentejuela activa, te permites destacar. Usas color, brillo y presencia. En tu trabajo, compartes tus logros y dejas que tu luz inspire a otras.",
    sombra:
      "Puede indicar que bajas tu brillo para no incomodar a otras personas. O que buscas brillar solo hacia afuera, olvidando tu luz interior.",
    ritual:
      'Durante una semana, lleva algo brillante cada día: un accesorio, un maquillaje, una prenda. Cada vez que lo veas, di en voz baja: "No pido disculpas por brillar".',
    escribir: [
      "¿Dónde apago mi brillo?",
      "¿Qué faceta mía merece más luz?",
      "¿Quién me enseñó a no destacar?",
    ],
    afirmacion: "Brillo desde todos mis ángulos. Mi luz no pide permiso.",
  },
  {
    n: 14,
    palo: "Glamour",
    titulo: "El Labial",
    mensaje:
      "Tu boca dice tu verdad. El labial es una declaración: hoy hablo y quiero ser escuchada.",
    pregunta: "¿Qué tienes que decir y estás callando?",
    accion:
      "Pinta tus labios con intención frente al espejo y di en voz alta algo que quieres decir hace tiempo.",
    frase: "Mis palabras tienen color.",
    esencia:
      'El Labial es una declaración. Pintarse los labios es decir "hoy hablo y quiero ser escuchada". Esta carta conecta tu boca, tu voz y tu deseo: lo que dices también puede ser sensual y poderoso.',
    escena:
      "Cuando El Labial está activo, hablas con seguridad y color. Te atreves a decir lo que piensas, a pedir lo que quieres y a usar tu voz para seducir y persuadir.",
    sombra:
      "Puede señalar que callas lo que necesitas decir. O que usas palabras para agradar en lugar de expresar tu verdad.",
    ritual:
      "Elige tu labial de poder. Cada vez que lo uses, pínte los labios con intención frente al espejo y di en voz alta una frase que quieras decirle al mundo. Hazlo antes de cada conversación importante.",
    escribir: [
      "¿Qué estoy callando?",
      "¿Qué color tendrían mis palabras hoy?",
      "¿Qué quiero que mi boca pida?",
    ],
    afirmacion: "Mis palabras tienen color. Hablo y soy escuchada.",
  },
  {
    n: 15,
    palo: "Glamour",
    titulo: "El Perfume",
    mensaje: "Tu presencia deja estela. Lo que dejas en el aire cuando te vas también habla de ti.",
    pregunta: "¿Qué quieres que la gente recuerde de ti cuando te vas?",
    accion:
      "Elige un aroma que sea tu firma y úsalo de forma ritual antes de cada encuentro importante.",
    frase: "Me voy, pero me quedo en tu memoria.",
    esencia:
      "El Perfume es tu estela invisible. Es lo que queda de ti cuando ya te fuiste. Esta carta habla de la huella que dejas en las personas y de la importancia de elegir con intención cómo quieres ser recordada.",
    escena:
      "Con El Perfume activo, tu presencia se recuerda. La gente habla de ti después de un encuentro. Tu marca tiene una esencia reconocible.",
    sombra:
      "Puede indicar que pasas desapercibida o que dejas una huella que no elegiste. También puede señalar que te preocupa tanto cómo te recuerdan que no disfrutas del momento.",
    ritual:
      'Elige un aroma como firma personal. Antes de cada encuentro importante, aplícalo con un ritual: respira hondo, pon una gota en tus muñecas y en tu cuello, y repite: "Me quedo en la memoria".',
    escribir: [
      "¿Cómo quiero que me recuerden?",
      "¿Qué huella dejo hoy en las personas?",
      "¿A qué oloría mi esencia?",
    ],
    afirmacion: "Dejo una estela inolvidable. Mi esencia permanece.",
  },
  {
    n: 16,
    palo: "Glamour",
    titulo: "El Tacón",
    mensaje: "Pisa firme y con estilo. La elegancia también es una forma de caminar por la vida.",
    pregunta: "¿Cómo caminas cuando nadie te mira?",
    accion:
      "Camina por tu casa con tacones o descalza de puntillas, cadera suelta y mentón alto, durante una canción.",
    frase: "Cada paso mío tiene intención.",
    esencia:
      "El Tacón habla de la elegancia de caminar con intención. No se trata del zapato, sino de cómo pisas por la vida. Esta carta te invita a moverte con firmeza, estilo y conciencia de cada paso.",
    escena:
      "Cuando El Tacón está activo, entras a los espacios con presencia. Tu caminar comunica seguridad. Avanzas en tus proyectos con paso firme y sin pedir permiso.",
    sombra:
      "Puede señalar que caminas con prisa, insegura o escondida. O que te exiges una elegancia incómoda que no disfrutas.",
    ritual:
      "Durante una semana, camina tres minutos al día como una diva: con tacones o descalza en puntillas, cadera suelta, mentón alto y mirada al frente. Pon una canción que te haga sentir imparable.",
    escribir: [
      "¿Cómo camino cuando nadie me mira?",
      "¿Hacia dónde quiero avanzar con paso firme?",
      "¿Qué me hace sentir elegante de verdad?",
    ],
    afirmacion: "Cada paso mío tiene intención. Camino como la diva que soy.",
  },
  {
    n: 17,
    palo: "Glamour",
    titulo: "El Espejo",
    mensaje:
      "La primera persona que debe enamorarse de ti eres tú. Mírate con los ojos con los que miras a quien amas.",
    pregunta: "¿Qué te dices cuando te miras al espejo?",
    accion:
      "Mírate al espejo durante un minuto y nombra en voz alta tres cosas que te encantan de ti.",
    frase: "Me miro y me gusta lo que veo.",
    esencia:
      "El Espejo te devuelve la mirada que tú te das. Esta carta habla de amor propio, autoimagen y de la relación más importante de tu vida: la que tienes contigo misma. Antes de seducir al mundo, se trata de enamorarte de ti.",
    escena:
      "Con El Espejo activo, te miras con cariño y eso se nota. Te sientes cómoda en cámara, en fotos y en el escenario. Tu seguridad no depende de la aprobación de otros.",
    sombra:
      "Puede indicar que te miras con crítica, buscando defectos. O que necesitas la mirada de otros para sentir que vales.",
    ritual:
      "Cada mañana, durante una semana, mírate al espejo durante un minuto y nombra en voz alta tres cosas que te encantan de ti: una física, una de tu carácter y una de tu talento.",
    escribir: [
      "¿Qué me digo cuando me miro al espejo?",
      "¿Qué parte de mi cuerpo necesita más amor?",
      "¿Cómo me miraría si me viera con los ojos de quien me ama?",
    ],
    afirmacion: "Me miro y me gusta lo que veo. Soy mi primer amor.",
  },
  {
    n: 18,
    palo: "Glamour",
    titulo: "La Copa",
    mensaje: "Mereces celebrar, brindar y recibir. El placer no es un premio: es un derecho.",
    pregunta: "¿Qué logro tuyo merece un brindis hoy?",
    accion: "Sírvete tu bebida favorita en tu copa más bonita y brinda por ti en voz alta.",
    frase: "Brindo por la mujer que soy.",
    esencia:
      "La Copa es la celebración, el brindis y el derecho a recibir. Esta carta te recuerda que el placer y el disfrute no son premios que se ganan con sacrificio: son parte de una vida plena.",
    escena:
      "Cuando La Copa está activa, celebras tus logros, por pequeños que sean. Recibes halagos, regalos y pagos con gratitud. Te das momentos de disfrute sin culpa.",
    sombra:
      'Puede señalar que no te das permiso de disfrutar hasta que "termines todo". O que celebras para evadir en lugar de para honrar.',
    ritual:
      "Una vez por semana, elige un logro y celebra con un ritual: sírvete tu bebida favorita en tu copa más bonita, pon música y brinda por ti en voz alta, nombrando lo que lograste.",
    escribir: [
      "¿Qué logro mío no he celebrado?",
      "¿Qué me impide disfrutar sin culpa?",
      "¿Cómo quiero celebrar mi próxima victoria?",
    ],
    afirmacion: "Brindo por mí. Mi placer es un derecho.",
  },
  {
    n: 19,
    palo: "Glamour",
    titulo: "La Piel",
    mensaje: "Tu piel guarda memoria y placer. Habitarla con ternura es volver a casa.",
    pregunta: "¿Cuándo fue la última vez que te tocaste con cariño?",
    accion: "Date un masaje lento con aceite o crema, prestando atención a cada sensación.",
    frase: "Habito mi cuerpo con placer.",
    esencia:
      "La Piel es tu frontera más íntima y tu mayor fuente de placer sensorial. Guarda memoria, emoción y deseo. Esta carta te invita a habitar tu cuerpo con ternura y a volver a sentir.",
    escena:
      "Con La Piel activa, estás presente en tu cuerpo. Te sientes cómoda en tu propia piel y eso se transmite. Tu energía es cálida y receptiva.",
    sombra:
      "Puede indicar que vives desconectada de tu cuerpo, como si fuera solo un vehículo. O que tu piel está cargada de juicios y necesita ser mirada con más amor.",
    ritual:
      "Una noche por semana, date un masaje lento con aceite o crema, de los pies a la cabeza, con música suave y luz tenue. Presta atención a cada sensación y agradece a cada parte de tu cuerpo.",
    escribir: [
      "¿Cuándo fue la última vez que me toqué con cariño?",
      "¿Qué parte de mi cuerpo evito sentir?",
      "¿Qué texturas me dan placer?",
    ],
    afirmacion: "Habito mi piel con placer. Mi cuerpo es mi hogar.",
  },
  {
    n: 20,
    palo: "Glamour",
    titulo: "El Antifaz",
    mensaje: "El misterio te protege y te vuelve fascinante. No tienes que contarlo todo.",
    pregunta: "¿Qué estás explicando de más?",
    accion: "Hoy responde una pregunta con una sonrisa y un silencio, en lugar de una explicación.",
    frase: "Algunas cosas se descubren con el tiempo.",
    esencia:
      "El Antifaz es el misterio que fascina. Cubre una parte y deja ver otra, despertando la imaginación. Esta carta te recuerda que no tienes que explicarte ni contarlo todo para ser interesante.",
    escena:
      "Cuando El Antifaz está activo, hablas con intriga. Dejas preguntas abiertas, guardas sorpresas y tu público quiere saber más de ti. Tu misterio se vuelve parte de tu marca.",
    sombra:
      "Puede señalar que te sobreexplicas por miedo a no ser entendida. O que te escondes detrás del misterio para no mostrar tu vulnerabilidad.",
    ritual:
      "Durante tres días, practica responder con menos palabras. Ante una pregunta, sonríe, haz una pausa y responde en una sola frase. Observa cómo cambia la forma en que te miran.",
    escribir: [
      "¿Qué explico de más?",
      "¿Qué parte de mí despierta curiosidad?",
      "¿Qué misterio quiero cultivar?",
    ],
    afirmacion: "Mi misterio fascina. No necesito explicarme para encantar.",
  },
  {
    n: 21,
    palo: "Glamour",
    titulo: "El Diamante",
    mensaje: "La presión te formó y ahora eres valiosa. Lo que viviste te dio tu brillo más duro.",
    pregunta: "¿Qué momento difícil te convirtió en quien eres?",
    accion: "Escribe tres cualidades que nacieron de tus momentos más duros y léelas en voz alta.",
    frase: "Soy valiosa por todo lo que me formó.",
    esencia:
      "El Diamante nace de la presión y el tiempo. Esta carta te habla de cómo tus momentos más difíciles te pulieron hasta hacerte brillar. Tu valor no es a pesar de lo que viviste: es gracias a ello.",
    escena:
      "Con El Diamante activo, tu historia de superación inspira. Hablas de tus caídas con dignidad. Tu brillo tiene profundidad porque viene de algo real.",
    sombra:
      "Puede indicar que todavía te avergüenzas de lo que viviste. O que te volviste tan dura que no dejas que nadie se acerque.",
    ritual:
      "Escribe tres momentos difíciles de tu vida y, al lado de cada uno, la cualidad que nació de él. Léelas en voz alta y guárdalas junto a una joya o piedra que te represente.",
    escribir: [
      "¿Qué momento difícil me formó?",
      "¿Qué fortaleza nació de mi dolor?",
      "¿Qué parte de mi historia todavía no honro?",
    ],
    afirmacion: "Soy valiosa por todo lo que me formó. Mi brillo es indestructible.",
  },
  {
    n: 22,
    palo: "Glamour",
    titulo: "La Seda",
    mensaje:
      "La delicadeza y el lujo también son para ti. Rodéate de lo que te hace sentir preciosa.",
    pregunta: "¿Qué lujo pequeño te estás negando?",
    accion: "Regala a tus sentidos algo suave hoy: una tela, una sábana, un baño lento.",
    frase: "Merezco lo suave, lo bello y lo fino.",
    esencia:
      "La Seda es el lujo de lo suave y delicado. Esta carta te invita a rodearte de belleza, a cuidar tus sentidos y a darte permiso para disfrutar de lo fino sin sentir que es un exceso.",
    escena:
      "Cuando La Seda está activa, tu entorno refleja tu valor. Cuidas tu espacio, tu imagen y tu forma de recibir a otras. Tu marca transmite elegancia y cuidado.",
    sombra:
      "Puede indicar que te niegas pequeños lujos porque crees que no los mereces. O que buscas en lo material lo que necesitas darte por dentro.",
    ritual:
      "Esta semana, regálale a tus sentidos algo suave cada día: una tela que te guste tocar, una sábana limpia, un baño con aroma, una flor. Disfrútalo con calma.",
    escribir: [
      "¿Qué lujo pequeño me estoy negando?",
      "¿Mi espacio refleja lo que valgo?",
      "¿Qué me hace sentir preciosa?",
    ],
    afirmacion: "Merezco lo suave, lo bello y lo fino.",
  },
  {
    n: 23,
    palo: "Glamour",
    titulo: "El Ritmo",
    mensaje: "Cada mujer tiene su compás. Cuando sigues tu propio ritmo, todo fluye con gracia.",
    pregunta: "¿Estás bailando al ritmo de otras?",
    accion: "Pon una canción y muévete solo como tu cuerpo quiera, sin coreografía ni espejo.",
    frase: "Voy a mi ritmo, y mi ritmo es irresistible.",
    esencia:
      "El Ritmo es tu compás interno. Cada mujer tiene su propio tiempo para crear, descansar y brillar. Esta carta te invita a dejar de bailar al ritmo de otras y a escuchar tu propia música.",
    escena:
      "Con El Ritmo activo, tu forma de hablar y moverte tiene cadencia. Trabajas a tu tiempo y eso se siente natural. Tu público se deja llevar por tu ritmo.",
    sombra:
      "Puede señalar que te comparas con otras y aceleras para seguirles el paso. O que te estancas y no te mueves por miedo a equivocarte.",
    ritual:
      "Cada día durante una semana, pon una canción y muévete como tu cuerpo quiera, sin coreografía ni espejo. Al terminar, anota en una palabra cómo es tu ritmo de hoy.",
    escribir: [
      "¿A qué ritmo vivo hoy?",
      "¿Con quién me estoy comparando?",
      "¿Cómo sería trabajar a mi propio compás?",
    ],
    afirmacion: "Voy a mi ritmo, y mi ritmo es irresistible.",
  },
  {
    n: 24,
    palo: "Glamour",
    titulo: "El Deseo",
    mensaje: "Tu deseo es una brújula. Lo que quieres de verdad te muestra el camino.",
    pregunta: "¿Qué deseas y no te has atrevido a decir en voz alta?",
    accion:
      'Escribe tres deseos sin censura, empezando cada frase con "Deseo…". Léelos en voz alta.',
    frase: "Sé lo que quiero y voy por ello.",
    esencia:
      "El Deseo es tu brújula interna. Lo que quieres de verdad te muestra quién eres y hacia dónde ir. Esta carta te invita a reconocer tus deseos sin censura y a darles un lugar en tu vida.",
    escena:
      "Cuando El Deseo está activo, sabes lo que quieres y lo dices. Tu energía es magnética porque viene de algo vivo. Tus proyectos nacen de lo que te apasiona.",
    sombra:
      "Puede indicar que reprimes tus deseos por miedo, culpa o vergüenza. O que vives deseando lo que otros quieren para ti.",
    ritual:
      'Escribe una lista de diez deseos sin censura, cada uno empezando con "Deseo…". Léela en voz alta. Elige uno y da un paso concreto hacia él esta semana.',
    escribir: [
      "¿Qué deseo y no me he atrevido a decir?",
      "¿Qué deseos son míos y cuáles heredados?",
      "¿Qué pasaría si me permitiera desear más?",
    ],
    afirmacion: "Sé lo que quiero y voy por ello.",
  },
  {
    n: 25,
    palo: "Divas",
    titulo: "La Diva",
    mensaje: "Sabes lo que vales y no lo negocias. La Diva no espera ser elegida: se elige.",
    pregunta: "¿Dónde estás aceptando menos de lo que mereces?",
    accion: "Hoy haz una exigencia amable: pide exactamente lo que quieres, sin justificarte.",
    frase: "Yo no compito. Yo brillo.",
    esencia:
      "La Diva es la mujer que conoce su valor y no lo negocia. No compite, no espera ser elegida y no se disculpa por exigir lo que merece. Esta carta es el arquetipo madre del palo: la soberanía hecha glamour.",
    escena:
      "Cuando La Diva está activa, entras a cualquier espacio como si te estuvieran esperando. Pides con claridad, cobras lo que vales y tus estándares son altos. El público te admira porque te respetas.",
    sombra:
      "Puede indicar que aceptas menos de lo que mereces por miedo a parecer exigente. O el extremo opuesto: una diva que se vuelve arrogante y se desconecta de los demás.",
    ritual:
      "Durante un día entero, encarna a La Diva: vístete como ella, camina como ella y pide exactamente lo que quieres en cada situación, sin justificarte. Por la noche, escribe qué descubriste.",
    escribir: [
      "¿Dónde acepto menos de lo que merezco?",
      "¿Cuáles son mis estándares no negociables?",
      "¿Qué haría hoy una diva en mi lugar?",
    ],
    afirmacion: "Yo no compito. Yo brillo.",
  },
  {
    n: 26,
    palo: "Divas",
    titulo: "La Musa",
    mensaje:
      "Inspiras sin esfuerzo cuando estás conectada contigo. Tu presencia despierta la creatividad de otras.",
    pregunta: "¿Qué te inspira a ti, y lo estás cultivando?",
    accion:
      "Dedica treinta minutos a algo que te inspire (arte, música, belleza) sin objetivo productivo.",
    frase: "Donde estoy, algo bello nace.",
    esencia:
      "La Musa inspira sin esfuerzo. Su presencia despierta la creatividad, la belleza y las ganas de crear en quienes la rodean. Esta carta te recuerda que también eres fuente de inspiración, y que para inspirar necesitas cuidar lo que te inspira a ti.",
    escena:
      "Con La Musa activa, tus contenidos despiertan ideas y emociones. Tus alumnas y clientas salen de tus espacios con ganas de crear. Tu vida misma se vuelve una obra de arte.",
    sombra:
      "Puede señalar que vives inspirando a otras y te olvidas de alimentarte a ti. O que te quedas en el rol de inspiración pasiva y no creas tu propia obra.",
    ritual:
      'Una vez por semana, ten una "cita de musa" contigo: visita un museo, escucha música nueva, lee poesía o camina por un lugar bello. Lleva un cuaderno y anota lo que despierte en ti.',
    escribir: [
      "¿Qué me inspira y lo estoy cultivando?",
      "¿A quién inspiro sin saberlo?",
      "¿Qué obra quiero crear con mi vida?",
    ],
    afirmacion: "Donde estoy, algo bello nace.",
  },
  {
    n: 27,
    palo: "Divas",
    titulo: "La Vedette",
    mensaje: "Eres la estrella del show y está bien ocupar el centro. El escenario te reconoce.",
    pregunta: "¿Dónde te estás poniendo de corista cuando eres la estrella?",
    accion: "Hoy ocupa el centro: en la foto, en la reunión, en la conversación.",
    frase: "Que se encienda la luz: entra la estrella.",
    esencia:
      "La Vedette es la estrella del show, la que encabeza el cartel. Esta carta te invita a dejar de ser corista en tu propia vida y a ocupar el lugar central que te corresponde.",
    escena:
      "Cuando La Vedette está activa, eres la protagonista de tu marca. Te pones en el centro de la foto, del lanzamiento y del escenario. Brillas sin pedir permiso y sin opacar a nadie.",
    sombra:
      "Puede indicar que te pones en segundo plano para que otras brillen. O que necesitas ser siempre el centro y te cuesta compartir el escenario.",
    ritual:
      "Esta semana, elige tres situaciones donde normalmente te harías a un lado y ocupa el centro: la primera fila, la primera palabra, la foto principal. Celebra cada vez que lo logres.",
    escribir: [
      "¿Dónde me pongo de corista siendo la estrella?",
      "¿Qué me da miedo de ocupar el centro?",
      "¿Cómo sería mi cartel de estrella?",
    ],
    afirmacion: "Que se encienda la luz: entra la estrella.",
  },
  {
    n: 28,
    palo: "Divas",
    titulo: "La Femme Fatale",
    mensaje: "Tu misterio es irresistible. No tienes que explicarte para fascinar.",
    pregunta: "¿Qué poder pierdes cuando te explicas demasiado?",
    accion: "Hoy habla menos y mira más. Deja que tu silencio haga parte del trabajo.",
    frase: "No hace falta que lo entiendas para que lo sientas.",
    esencia:
      "La Femme Fatale es el arquetipo del misterio irresistible. Habla poco, mira mucho y su silencio dice más que mil palabras. Esta carta te invita a confiar en tu poder de fascinación sin necesidad de explicarte.",
    escena:
      "Con La Femme Fatale activa, tu presencia es intensa y magnética. No ruegas atención: la provocas. En una venta, dices lo justo y dejas que tu clienta se acerque.",
    sombra:
      "Puede señalar que te explicas demasiado y pierdes tu poder. O que usas el misterio para manipular o para no comprometerte.",
    ritual:
      "Durante un día, encarna a La Femme Fatale: habla menos, mira más, camina despacio y responde con frases cortas. Viste algo oscuro o elegante. Por la noche, anota cómo reaccionaron los demás.",
    escribir: [
      "¿Qué poder pierdo cuando me explico demasiado?",
      "¿Qué parte de mí es intensa y misteriosa?",
      "¿Cómo uso mi silencio?",
    ],
    afirmacion: "No hace falta que lo entiendas para que lo sientas.",
  },
  {
    n: 29,
    palo: "Divas",
    titulo: "La Pin-up",
    mensaje: "La alegría y la coquetería también son magnéticas. Tu luz juguetona atrae.",
    pregunta: "¿Dónde te pusiste demasiado seria?",
    accion: "Tómate una foto con una pose divertida y coqueta, solo para ti o para compartir.",
    frase: "Mi sonrisa es mi mejor accesorio.",
    esencia:
      "La Pin-up es la sensualidad alegre, coqueta y luminosa. Sonríe, posa, juega y disfruta de su imagen con humor. Esta carta te recuerda que la alegría también es magnética y que la sensualidad puede ser liviana.",
    escena:
      "Cuando La Pin-up está activa, tus contenidos son frescos y divertidos. Te ríes en cámara, posas sin miedo y tu energía alegre atrae. El público se siente bien a tu lado.",
    sombra:
      "Puede indicar que te pusiste demasiado seria y perdiste tu chispa. O que usas la sonrisa para esconder lo que realmente sientes.",
    ritual:
      "Organiza una sesión de fotos contigo misma: elige un look coqueto, pon música alegre y tómate al menos diez fotos con poses divertidas. Elige tu favorita y guárdala como recordatorio de tu chispa.",
    escribir: [
      "¿Dónde me puse demasiado seria?",
      "¿Qué me hace sonreír de verdad?",
      "¿Cómo sería mi sensualidad más alegre?",
    ],
    afirmacion: "Mi sonrisa es mi mejor accesorio.",
  },
  {
    n: 30,
    palo: "Divas",
    titulo: "La Domadora",
    mensaje: "Tienes el látigo de tu propia energía. Diriges, ordenas y nadie te pasa por encima.",
    pregunta: "¿Qué situación necesita que tomes el control?",
    accion: "Hoy pon un límite claro con voz firme y postura erguida.",
    frase: "Aquí las reglas las pongo yo.",
    esencia:
      "La Domadora tiene el control de su energía y de su escenario. Dirige, ordena y pone límites con elegancia. Esta carta habla de poder, liderazgo y de no permitir que nadie te pase por encima.",
    escena:
      "Con La Domadora activa, lideras con firmeza. Pones reglas claras en tus programas, sostienes tus límites y diriges a tu público con seguridad. Nadie duda de quién está a cargo.",
    sombra:
      "Puede señalar que dejas que otros decidan por ti o que te cuesta poner límites. O que el control se vuelve rigidez y no dejas espacio para el juego.",
    ritual:
      "Esta semana, identifica una situación que se te está yendo de las manos. Escribe el límite que necesitas poner y dilo en voz alta frente al espejo, con postura erguida, hasta que te suene firme. Luego dilo en la vida real.",
    escribir: [
      "¿Qué situación necesita que tome el control?",
      "¿Qué límite me cuesta poner?",
      "¿Cómo lidero sin perder mi gracia?",
    ],
    afirmacion: "Aquí las reglas las pongo yo.",
  },
  {
    n: 31,
    palo: "Divas",
    titulo: "La Reina del Cabaret",
    mensaje:
      "Eres anfitriona de tu propio mundo. Recibes, entretienes y haces que todas se sientan parte.",
    pregunta: "¿Qué escenario quieres crear para reunir a tu gente?",
    accion: "Invita a alguien a un encuentro que tú diseñes: una cena, un live, una reunión.",
    frase: "Bienvenidas a mi cabaret: aquí todas brillamos.",
    esencia:
      "La Reina del Cabaret es la gran anfitriona. Crea mundos, reúne a su gente y hace que cada persona se sienta parte del show. Esta carta habla de liderazgo cálido, comunidad y del poder de crear tus propios escenarios.",
    escena:
      "Cuando La Reina del Cabaret está activa, tus eventos, clases y comunidades tienen alma. Recibes a tu público como invitadas de honor. La gente vuelve porque se siente en casa contigo.",
    sombra:
      "Puede indicar que esperas que otros te inviten en lugar de crear tu propio espacio. O que te dedicas tanto a atender a todas que te olvidas de disfrutar tu propia fiesta.",
    ritual:
      "Organiza un encuentro diseñado por ti: una cena, un círculo, un live temático. Cuida cada detalle (música, luz, bienvenida) y, durante el encuentro, date un momento para disfrutar como una invitada más.",
    escribir: [
      "¿Qué escenario quiero crear para mi gente?",
      "¿Cómo recibo a quienes llegan a mi mundo?",
      "¿Disfruto mi propia fiesta?",
    ],
    afirmacion: "Bienvenidas a mi cabaret: aquí todas brillamos.",
  },
  {
    n: 32,
    palo: "Divas",
    titulo: "La Ingenua",
    mensaje:
      "La curiosidad y la frescura también seducen. Mira el mundo como si fuera la primera vez.",
    pregunta: "¿Qué te gustaría aprender sin tener que saberlo todo?",
    accion: "Haz algo por primera vez hoy, por pequeño que sea, y disfrútalo como principiante.",
    frase: "Me encanta descubrir.",
    esencia:
      "La Ingenua mira el mundo con ojos nuevos. Su encanto está en la curiosidad, la frescura y la capacidad de asombrarse. Esta carta te invita a soltar la necesidad de saberlo todo y a disfrutar de ser principiante.",
    escena:
      "Con La Ingenua activa, preguntas sin miedo, pruebas cosas nuevas y compartes tu proceso de aprendizaje. Tu público se siente cercano porque no te muestras perfecta.",
    sombra:
      "Puede señalar que te exiges ser experta en todo y eso te paraliza. O que te quedas en la ingenuidad para no asumir tu poder y tu responsabilidad.",
    ritual:
      "Esta semana, haz algo por primera vez: una clase, una receta, un lugar nuevo, un estilo distinto. Hazlo con la curiosidad de una niña y comparte con alguien lo que aprendiste.",
    escribir: [
      "¿Qué me gustaría aprender sin presión?",
      "¿Dónde me exijo saberlo todo?",
      "¿Qué me asombra todavía?",
    ],
    afirmacion: "Me encanta descubrir. Mi curiosidad es encantadora.",
  },
  {
    n: 33,
    palo: "Divas",
    titulo: "La Bruja Glamour",
    mensaje: "Tu intuición es mágica. Mezclas belleza y poder para crear tu propia realidad.",
    pregunta: "¿Qué te está diciendo tu intuición que no estás escuchando?",
    accion: "Enciende una vela, escribe una intención y guárdala en un lugar especial.",
    frase: "Lo que imagino con glamour, lo creo.",
    esencia:
      "La Bruja Glamour une belleza, intuición y magia. Sabe que sus rituales, sus intenciones y su imagen crean realidad. Esta carta te invita a confiar en tu intuición y a usar tu glamour como una forma de magia personal.",
    escena:
      "Cuando La Bruja Glamour está activa, tus decisiones vienen de la intuición y no solo de la lógica. Tu marca tiene un toque mágico y misterioso. Creas rituales que tus clientas recuerdan.",
    sombra:
      "Puede indicar que ignoras tu intuición por miedo a equivocarte. O que te refugias en lo mágico para no tomar acciones concretas.",
    ritual:
      "Crea un ritual de luna o de inicio de semana: enciende una vela, ponte algo que te haga sentir mágica, escribe una intención y guárdala en un lugar especial. Al final del ciclo, léela y anota qué se manifestó.",
    escribir: [
      "¿Qué me está diciendo mi intuición?",
      "¿Qué rituales me conectan con mi poder?",
      "¿Qué realidad quiero crear?",
    ],
    afirmacion: "Lo que imagino con glamour, lo creo.",
  },
  {
    n: 34,
    palo: "Divas",
    titulo: "La Showgirl",
    mensaje:
      "La disciplina también es glamour. Detrás de cada show brillante hay ensayo, sudor y constancia.",
    pregunta: "¿Qué hábito sostiene tu brillo?",
    accion: "Elige una práctica diaria de cuerpo o imagen y sostenla durante siete días.",
    frase: "Mi brillo se entrena todos los días.",
    esencia:
      "La Showgirl sabe que el brillo se entrena. Detrás de cada show deslumbrante hay ensayos, sudor y constancia. Esta carta honra la disciplina como parte del glamour y te recuerda que la magia también se construye.",
    escena:
      "Con La Showgirl activa, tus apariciones tienen calidad porque practicas. Sostienes hábitos de cuerpo, voz e imagen. Tu público ve el resultado brillante y admira tu profesionalismo.",
    sombra:
      "Puede señalar que esperas brillar sin preparación. O que la disciplina se volvió exigencia y perdiste el disfrute.",
    ritual:
      "Elige una práctica diaria que sostenga tu brillo (estiramientos, ejercicios de voz, cuidado de tu piel) y hazla durante siete días seguidos. Marca cada día cumplido con una estrella en tu calendario.",
    escribir: [
      "¿Qué hábito sostiene mi brillo?",
      "¿Dónde espero brillar sin prepararme?",
      "¿Cómo hago que la disciplina sea placentera?",
    ],
    afirmacion: "Mi brillo se entrena todos los días.",
  },
  {
    n: 35,
    palo: "Divas",
    titulo: "La Diosa",
    mensaje: "Eres sagrada tal como eres. Tu cuerpo, tu placer y tu poder son divinos.",
    pregunta: "¿Qué parte de ti todavía no reconoces como sagrada?",
    accion:
      "Prepárate un baño o ducha ritual con música, aroma y luz suave, como un acto de adoración a ti misma.",
    frase: "Soy sagrada, soy placer, soy poder.",
    esencia:
      "La Diosa es el arquetipo más alto del mazo. Representa a la mujer que reconoce su cuerpo, su placer y su poder como sagrados. No hay nada en ella que tenga que ser corregido para ser digno de amor.",
    escena:
      "Cuando La Diosa está activa, te muestras con plenitud. Tu presencia transmite paz, poder y sensualidad a la vez. Tu público siente que está frente a una mujer completa.",
    sombra:
      "Puede indicar que todavía hay partes de ti que juzgas o escondes. O que pones a La Diosa en un pedestal tan alto que sientes que nunca llegarás a ser ella.",
    ritual:
      "Prepárate un baño o ducha ritual: música suave, aroma, velas o luz tenue. Mientras el agua cae, nombra cada parte de tu cuerpo y agradécele. Al salir, vístete con algo que te haga sentir sagrada.",
    escribir: [
      "¿Qué parte de mí no reconozco como sagrada?",
      "¿Cómo sería vivir sabiéndome diosa?",
      "¿Qué ritual me hace sentir completa?",
    ],
    afirmacion: "Soy sagrada, soy placer, soy poder.",
  },
  {
    n: 36,
    palo: "Carta final",
    titulo: "El Gran Final",
    mensaje:
      "Cuando te muestras de verdad, el público quiere más. Tu magnetismo deja ganas de volver.",
    pregunta: "¿Qué parte de ti siempre te piden repetir?",
    accion: "Vuelve a hacer hoy algo que te haya hecho brillar en el pasado, con todo tu placer.",
    frase: "¿Otra? Con gusto.",
    esencia:
      "El Gran Final es el último acto, el momento en que el show llega a lo más alto y el público pide más. Cierra el mazo y el viaje que empezó con El Gran Telón: cuando te permites el placer, el brillo y la sensualidad, el mundo quiere volver a verte. Tu magnetismo deja ganas.",
    escena:
      "Con El Gran Final activo, tus clientas vuelven, te recomiendan y piden tu próximo programa. Tu comunidad espera tus contenidos. Lo que haces deja huella y deseo de repetir.",
    sombra:
      "Puede señalar que te vas del escenario antes de que te pidan volver, o que no recibes el reconocimiento cuando llega. También puede advertir sobre repetir siempre lo mismo por miedo a innovar.",
    ritual:
      'Recuerda un momento en que brillaste y te pidieron más. Vuelve a hacer algo parecido esta semana, con todo tu placer. Al terminar, haz una reverencia y di en voz alta: "¿Otra? Con gusto".',
    escribir: [
      "¿Qué parte de mí siempre me piden repetir?",
      "¿Cómo recibo el deseo de los demás de volver a verme?",
      "¿Qué gran final quiero darle a esta etapa de mi vida?",
    ],
    afirmacion: "Me piden más, y yo vuelvo a brillar.",
  },
];
