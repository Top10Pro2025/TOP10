import type { SlideData } from '../types';
import {
  Hack1Image,
  Hack2Image,
  Hack3Image,
  Hack4Image,
  Hack5Image,
  Hack6Image,
  Hack7Image,
  Hack8Image,
  Hack9Image,
  Hack10Image,
  ClosingImage,
} from '../components/SlideImages';

export const presentationData: SlideData[] = [
  {
    id: 0,
    type: 'title',
    slide: {
      title: 'TOP 10 HACKS PARA EXPONER COMO UN PRO',
      subtitle: 'La guía definitiva para dejar de sufrir y empezar a brillar en la U.',
      quote: 'Hablar bien no es un don, es una habilidad. Y hoy la vas a empezar a construir.',
    },
    technicalScript: {
      title: 'Introducción',
      content: ['¡Bienvenidos! Esta es una guía pensada para ustedes, futuros arquitectos y creadores. El objetivo de hoy es darles herramientas prácticas para que sus ideas no solo se queden en el plano o la maqueta, sino que cobren vida a través de sus palabras. Vamos a transformar el miedo escénico en poder escénico.'],
    },
    relaxedScript: {
      title: '',
      content: [''],
    },
  },
  {
    id: 1,
    type: 'point',
    slide: {
      title: '1. DOMINA EL MIEDO ESCÉNICO',
      points: [
        'Acepta los nervios, no luches contra ellos. Son energía pura.',
        'Canaliza esa energía en pasión por tu proyecto.',
        'Recuerda: al público le interesa tu idea, no juzgarte.',
      ],
      quote: 'El coraje no es la ausencia de miedo, es actuar a pesar de él.',
      imageComponent: Hack1Image,
    },
    technicalScript: {
      title: 'Fundamentos de la Oratoria: Venciendo el Miedo',
      content: [
        'La oratoria es el arte de hablar en público para informar, persuadir o conmover. El primer paso es entender el miedo escénico: es una respuesta fisiológica natural, adrenalina pura. No intentes eliminarlo, sino reinterpretarlo. Piensa que esos nervios son la energía que necesitas para estar alerta y conectar.',
        'Técnica de Reencuadre: Antes de salir, en lugar de pensar "estoy nervioso", dite a ti mismo "estoy emocionado por compartir esto". Este simple cambio de perspectiva modifica tu estado mental y te prepara para una presentación más dinámica y auténtica.',
      ],
    },
    relaxedScript: {
      title: 'Ok, ¿pero por qué me tiembla hasta el alma?',
      content: [
        'A ver, seamos honestos. El 99% del pánico viene de pensar que somos el centro del universo y que todos están esperando que la reguemos para reírse. Spoiler alert: no somos tan importantes. La gente tiene sus propios problemas.',
        'Piensa en la última vez que alguien expuso mal. ¿Te acuerdas de su cara? ¿De su nombre? Probablemente no. Exacto. Nadie se va a acordar de tu pequeño lapsus en dos horas. Así que respira y deja de pensar que eres el protagonista de un stand-up de Netflix. Eres un estudiante compartiendo una idea cool. Ya está.',
      ],
    },
  },
  {
    id: 2,
    type: 'point',
    slide: {
      title: '2. PROYECTA PODER CON TU POSTURA',
      points: [
        'Pies firmes, anclados al piso, a la altura de los hombros.',
        'Espalda recta y hombros relajados. Proyecta seguridad.',
        'Manos visibles y expresivas. ¡Sácalas de los bolsillos!',
      ],
      quote: 'Tu cuerpo es el prólogo de tu discurso.',
      imageComponent: Hack2Image,
    },
    technicalScript: {
      title: 'Lenguaje Corporal y Presencia Escénica',
      content: [
        'Antes de emitir una sola palabra, tu postura ya comunicó algo. Una postura erguida proyecta confianza y dominio. Párate con los pies alineados con tus hombros para tener una base estable. Mantén la espalda recta pero sin rigidez, y los hombros hacia atrás y abajo. Esto no solo te hace ver más seguro, sino que abre tu caja torácica, mejorando la respiración y la proyección de la voz.',
        'Evita gestos que te cierran, como cruzar los brazos o meter las manos en los bolsillos. Usa tus manos para enfatizar puntos clave. Un gesto abierto y natural acompaña tu mensaje y lo hace más memorable.',
      ],
    },
    relaxedScript: {
      title: 'Cómo no parecer un fideo con miedo',
      content: [
        '¿Has visto a The Rock o a Beyoncé en un escenario? No están encorvados pidiendo perdón por existir. ¡Están ocupando su espacio! Son dueños de cada centímetro. Eso es lo que tienes que hacer tú. Imagina que el piso es tuyo, que pagaste por él. Párate como si lo valieras.',
        'Y por favor, saca las manos de los bolsillos. No estás esperando el bus. Tus manos son como los subtítulos de tu discurso. Si las escondes, la gente se pierde la mitad de la película. Úsalas para dibujar tus ideas en el aire. Créeme, te verás 100% más pro.',
      ],
    },
  },
  {
    id: 3,
    type: 'point',
    slide: {
      title: '3. CONECTA CON LA MIRADA',
      points: [
        'No mires al piso ni al techo. Mira a las personas.',
        'Recorre al público con calma, como escaneando el ambiente.',
        'Haz contacto visual de 2-3 segundos por persona.',
      ],
      quote: 'Los ojos son las ventanas del alma... y de una buena calificación.',
      imageComponent: Hack3Image,
    },
    technicalScript: {
      title: 'El Poder del Contacto Visual',
      content: [
        'La mirada es la herramienta más poderosa para crear una conexión genuina. Evitar el contacto visual transmite inseguridad o desinterés. La técnica correcta es "barrer" la sala suavemente, deteniéndote en diferentes personas o grupos por unos segundos.',
        'Al hacer contacto visual, no solo muestras confianza, sino que involucras al público. Haces que cada persona se sienta parte de una conversación, no de un monólogo. Esto mantiene su atención y hace que tu mensaje sea mucho más personal y persuasivo.',
      ],
    },
    relaxedScript: {
      title: 'Deja de hablarle a la lámpara, por favor',
      content: [
        'Si le estás hablando a una esquina del techo, ¿adivina qué? La esquina no te va a contratar, ni te va a poner un 10. Tu profesor y tus futuros clientes son personas, ¡míralas!',
        'No se trata de mirar a alguien fijamente hasta que se sienta incómodo, modo psicópata. Es más como un "hola, te veo", "hey, esto también es para ti". Imagina que le estás contando una historia a un grupo de amigos. Natural, tranquilo. Así creas un vínculo y la gente realmente te escucha, en lugar de estar planeando qué van a almorzar.',
      ],
    },
  },
  {
    id: 4,
    type: 'point',
    slide: {
      title: '4. RESPIRA PARA VENCER EL PÁNICO',
      points: [
        'Inhala por la nariz (4s), sostén (2s), exhala lento por la boca (6s).',
        'Usa el diafragma, que se infle la barriga, no el pecho.',
        'Una buena respiración calma la mente y le da poder a tu voz.',
      ],
      quote: 'Controla tu aliento, controla tu presentación.',
      imageComponent: Hack4Image,
    },
    technicalScript: {
      title: 'La Voz: Respiración Diafragmática',
      content: [
        'La base de una voz potente y estable es la respiración. La mayoría respiramos de forma superficial, con el pecho. La respiración diafragmática o abdominal es más profunda y eficiente. Permite un mayor control del aire, lo que se traduce en una voz más fuerte, sin temblores y sin necesidad de gritar.',
        'Ejercicio práctico: Coloca una mano en tu abdomen. Inhala por la nariz contando hasta 4, sintiendo cómo tu abdomen se expande. Retén el aire por 2 segundos. Exhala lentamente por la boca contando hasta 6, sintiendo cómo el abdomen se contrae. Practica esto minutos antes de exponer para calmar el sistema nervioso.',
      ],
    },
    relaxedScript: {
      title: 'El truco Jedi para no sonar como un pito',
      content: [
        '¿Sientes que te quedas sin aire a media frase y terminas hablando como si hubieras corrido una maratón? Es porque estás respirando mal. Respirar con el pecho es el modo "pánico". Respirar con la barriga es el modo "tengo todo bajo control".',
        'Piensa en los cantantes de ópera o en Adele. No están rojos y a punto de explotar. Usan el diafragma. Es tu motor interno. Antes de empezar, tómate 30 segundos, haz este ejercicio y verás cómo tu voz sale más sólida. Es como inflar bien una llanta antes de un viaje largo. Evita que te quedes tirado a mitad de camino.',
      ],
    },
  },
  {
    id: 5,
    type: 'point',
    slide: {
      title: '5. MODULA TU VOZ: TU SUPERPODER',
      points: [
        'Varía tu tono, ritmo y volumen. No seas un robot.',
        'Usa las pausas estratégicas para crear suspenso y darle peso a tus ideas.',
        'Proyecta la voz con energía, sin necesidad de gritar.',
      ],
      quote: 'Un discurso monótono es la mejor canción de cuna.',
      imageComponent: Hack5Image,
    },
    technicalScript: {
      title: 'Modulación, Ritmo y Pausas Efectivas',
      content: [
        'Hablar en un tono monótono es la forma más rápida de perder a tu audiencia. La modulación consiste en variar el tono (agudo/grave), el ritmo (rápido/lento) y el volumen (alto/bajo) para mantener el interés y enfatizar las ideas importantes. Sube el tono para generar emoción, bájalo para crear intriga.',
        'Las pausas son igual de importantes. Un silencio estratégico antes de una idea clave le da más peso. También te da tiempo a ti para ordenar tus pensamientos y al público para procesar la información. No le temas al silencio; es una herramienta poderosa.',
      ],
    },
    relaxedScript: {
      title: 'No seas el robot de Loquendo',
      content: [
        'Si hablas todo el tiempo igual, la gente se va a dormir. Es un hecho científico. Tu voz es música. ¿Te imaginas una canción con una sola nota? Sería una tortura. ¡Pues lo mismo con tu exposición! Sube la voz, bájala, habla más rápido, haz una pausa dramática... ¡juega con ella!',
        'Piensa en los trailers de las películas. No te dicen "próximamente... una película... de acción..." con voz de aburrimiento. ¡Te gritan, susurran, ponen música épica! Tu voz es tu propia banda sonora. Úsala para que la gente sienta lo que estás diciendo, no solo para que lo oiga.',
      ],
    },
  },
  {
    id: 6,
    type: 'point',
    slide: {
      title: '6. ESTRUCTURA TU DISCURSO',
      points: [
        'Inicio: Engancha en los primeros 30 segundos. Una pregunta, un dato, una historia.',
        'Desarrollo: 3 ideas clave. No más. Fáciles de recordar.',
        'Cierre: Deja una huella memorable. Una reflexión o un llamado a la acción.',
      ],
      quote: 'Una buena estructura es el esqueleto invisible de una idea poderosa.',
      imageComponent: Hack6Image,
    },
    technicalScript: {
      title: 'Estructura Clásica de un Discurso',
      content: [
        'Toda presentación memorable sigue una estructura clara. La regla de oro es: Inicio, Desarrollo y Cierre. El Inicio debe captar la atención inmediatamente: usa una pregunta, una anécdota, un dato sorprendente o una historia corta. Tienes menos de un minuto para que decidan escucharte.',
        'El Desarrollo debe ser simple. Limítate a un máximo de tres ideas principales. Como en la arquitectura, menos es más. Cada idea debe estar bien fundamentada con ejemplos o datos. El Cierre es tu última oportunidad para impactar. Resume tu idea central y termina con un llamado a la acción, una reflexión emocional o una frase poderosa.',
      ],
    },
    relaxedScript: {
      title: 'Tu presentación no es un capítulo de "Lost"',
      content: [
        'No te enredes. La gente no vino a descifrar un jeroglífico. Vinieron a entender tu proyecto. Tu presentación es como diseñar un edificio: una entrada impactante (la fachada), un recorrido claro y funcional (los espacios interiores) y una salida que los deje con ganas de volver (la vista desde la terraza).',
        'Empieza con algo que los despierte. Luego, dales tus tres mejores ideas, claritas, sin rodeos. Y al final, ¡BOOM! Lanza tu mejor frase, esa que se les quede grabada. No termines con un "y... pues ya". Termina como si acabaras de salvar el mundo. Conclusión épica, aplausos, fin.',
      ],
    },
  },
  {
    id: 7,
    type: 'point',
    slide: {
      title: '7. VENDE CON STORYTELLING',
      points: [
        'Toda maqueta tiene una historia. ¿Cuál es el problema que resuelve?',
        'Habla del proceso, de los retos y de la solución final.',
        'Usa metáforas que todos entiendan ("este edificio respira").',
      ],
      quote: 'Los datos informan, pero las historias conectan y venden.',
      imageComponent: Hack7Image,
    },
    technicalScript: {
      title: 'El Arte de Contar Historias (Storytelling)',
      content: [
        'El cerebro humano está programado para recordar historias, no listas de datos. Aplica el storytelling a tus proyectos. No presentes solo "un edificio de 5 pisos". Presenta "la solución a la falta de espacios verdes en un barrio denso, a través de un diseño que integra la naturaleza en cada nivel".',
        'Estructura tu narrativa: presenta un conflicto (el problema a resolver), un viaje (tu proceso de diseño, los desafíos) y una resolución (tu propuesta como la heroína de la historia). Usa un lenguaje visual y emocional para que el público pueda "ver" y "sentir" tu proyecto antes de que exista.',
      ],
    },
    relaxedScript: {
      title: 'Deja de ser un catálogo de Homecenter',
      content: [
        'No estás vendiendo ladrillos y cemento. Estás vendiendo un sueño, una experiencia. ¿Steve Jobs vendía "un dispositivo con 4GB de RAM y una pantalla de 3.5 pulgadas"? ¡No! Vendía "mil canciones en tu bolsillo". ¡Eso es storytelling!',
        'Tu proyecto no es solo concreto y vidrio. Es el lugar donde una familia va a crecer, o la oficina que va a inspirar la próxima gran idea. Cuéntanos esa historia. ¿Por qué esa forma? ¿Qué sentiste al diseñarlo? Haz que nos enamoremos de tu idea. Véndela como si fuera la próxima película de Christopher Nolan. Con misterio, emoción y un final que nos vuele la cabeza.',
      ],
    },
  },
  {
    id: 8,
    type: 'point',
    slide: {
      title: '8. DISEÑA DIAPOSITIVAS MINIMALISTAS',
      points: [
        'Una sola idea por diapositiva. ¡Una!',
        'Usa imágenes de alta calidad o gráficos limpios. No satures.',
        'Texto grande y legible. Dile adiós a los párrafos.',
      ],
      quote: 'Tus diapositivas son el fondo de pantalla, no el guion.',
      imageComponent: Hack8Image,
    },
    technicalScript: {
      title: 'Diseño de Apoyos Visuales Efectivos',
      content: [
        'Las diapositivas son un apoyo visual, no un documento para leer. Su función es reforzar tu mensaje, no contenerlo todo. Sigue la regla del "menos es más". Utiliza una idea central por diapositiva. Prioriza imágenes potentes, renders, esquemas limpios o gráficos sencillos sobre bloques de texto.',
        'Elige una paleta de colores consistente y tipografías legibles. El texto debe ser un titular o una frase corta, no un párrafo. El público debe poder captar la idea de la diapositiva en 3 segundos. Si se quedan leyendo, han dejado de escucharte.',
      ],
    },
    relaxedScript: {
      title: 'Por el amor de Dios, ¡no más diapositivas con 500 palabras!',
      content: [
        'Si tu diapositiva parece un testamento, algo estás haciendo muy mal. La gente sabe leer, no necesitas leerles tú. La diapositiva es como el póster de la película, no la película entera. Debe ser sexy, intrigante, que la gente diga "wow, quiero saber más de eso".',
        'Piensa en los arquitectos famosos, como Zaha Hadid o Bjarke Ingels. Sus presentaciones son puro impacto visual. Una imagen brutal y una frase. ¡PUM! Ya te compraron. Tú tienes que hacer lo mismo. Muestra tu render más espectacular y deja que tu voz haga el resto. No mates tu propia presentación con un PowerPoint de 1998.',
      ],
    },
  },
  {
    id: 9,
    type: 'point',
    slide: {
      title: '9. LA PRÁCTICA HACE AL PRO',
      points: [
        'Ensaya en voz alta, no solo en tu mente. El sonido cambia todo.',
        'Grábate con el celular. Descubre tus muletillas y gestos raros.',
        'Controla tu tiempo. Es la mayor muestra de respeto a tu audiencia.',
      ],
      quote: 'La improvisación es para los genios. El resto de nosotros, ensayamos.',
      imageComponent: Hack9Image,
    },
    technicalScript: {
      title: 'Preparación y Ensayo',
      content: [
        'La confianza viene de la preparación. No basta con saber el tema; debes practicar cómo lo vas a comunicar. Ensaya en voz alta, de pie, simulando las condiciones reales. Esto te ayuda a internalizar el flujo de la presentación y a identificar frases que no suenan naturales.',
        'Grábate en video. Es la herramienta de feedback más honesta. Podrás ver tus muletillas, tus gestos nerviosos y tu postura. Finalmente, cronometra tu ensayo para asegurarte de que te ajustas al tiempo asignado. Es una señal de profesionalismo y respeto por el público.',
      ],
    },
    relaxedScript: {
      title: 'No llegues a improvisar como si fueras un rapero en una batalla',
      content: [
        'Creer que te va a salir bien "en el momento" es el error número 1 del principiante. ¡No va a pasar! Vas a tartamudear, a decir "ehhh" mil veces y te vas a olvidar de la mitad. Tienes que ensayar. ¿Crees que un actor sale al escenario sin haberse aprendido el guion? No.',
        'Habla solo, frente al espejo, grábate con el celular, preséntale a tu perro... lo que sea. Suena raro, pero funciona. Cada ensayo es como una capa de barniz que le pones a tu presentación. Al final, quedará pulida, brillante y a prueba de balas (y de nervios).',
      ],
    },
  },
  {
    id: 10,
    type: 'point',
    slide: {
      title: '10. SÉ AUTÉNTICO, SÉ PRO',
      points: [
        'No intentes ser alguien que no eres. Se nota y se siente falso.',
        'Usa tu propio humor y tu pasión real por el proyecto.',
        'La gente no conecta con expositores perfectos, conecta con personas reales.',
      ],
      quote: 'La mejor técnica es tener algo importante que decir... y decirlo con el corazón.',
      imageComponent: Hack10Image,
    },
    technicalScript: {
      title: 'Conectar desde la Autenticidad',
      content: [
        'Todas las técnicas que hemos visto son herramientas para liberar tu propia voz, no para crear un personaje falso. La autenticidad es clave para generar confianza. Habla de tu proyecto con la pasión que te llevó a crearlo. Si algo te emociona, muéstralo. Si algo te parece divertido, compártelo (con medida).',
        'El público valora la honestidad y la vulnerabilidad controlada. Ser profesional no significa ser un robot. Significa combinar tu conocimiento y preparación con tu personalidad única para entregar un mensaje memorable y genuino.',
      ],
    },
    relaxedScript: {
      title: 'Tu "factor X" es ser... tú.',
      content: [
        'Al final del día, la gente no solo compra un proyecto, te compra a ti. Quieren ver la pasión en tus ojos, la convicción en tu voz. No intentes sonar como tu profesor o como un arquitecto famoso que viste en YouTube. Suena como tú.',
        'Si eres chistoso, haz un chiste. Si eres más serio, sé profundo. Usa tu propia salsa. La autenticidad es magnética. Cuando dejas de fingir y empiezas a disfrutar el momento, el público lo siente y se relaja contigo. Ahí es cuando dejas de "exponer" y empiezas a "conectar". Y eso, mis amigos, es ganar el juego.',
      ],
    },
  },
  {
    id: 11,
    type: 'closing',
    slide: {
      title: '¡A ROMPERLA!',
      subtitle: 'Estas herramientas son tuyas. Úsalas, adáptalas y hazlas parte de ti.',
      quote: 'El futuro de la arquitectura no solo se diseña, también se comunica. Ahora te toca a ti.',
      imageComponent: ClosingImage,
    },
    technicalScript: {
      title: 'Conclusión',
      content: ['Gracias por su atención. Recuerden que la habilidad de comunicar sus ideas de forma efectiva es tan importante como la calidad de las ideas mismas. Empiecen a practicar desde hoy. No esperen a la entrega final. Cada pequeña interacción es una oportunidad para mejorar. ¡Mucho éxito!'],
    },
    relaxedScript: {
      title: '',
      content: [''],
    },
  },
];