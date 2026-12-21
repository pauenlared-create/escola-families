// Textos de les entrades per a famílies, mestres i escoles, i de Loudo.
// Loudo és un prototip: presentar-lo sempre com «en desenvolupament» i convidar
// mestres i escoles al pilot, mai com un producte disponible.
import type { Lang } from "@/lib/translations";

export type MoreCard = {
  title: string;
  body: string;
  status?: string;
  href?: string;
  cta?: string;
};

const ca = {
  families: {
    eyebrow: "Per a famílies",
    title: "Comprendre els fills i filles. Entendre l'escola.",
    lead: "Educar avui no és senzill, i ningú no hauria de fer-ho sol. Aquí trobareu les eines i els espais que hem creat per acompanyar-vos a casa i per acostar-vos a l'escola.",
    items: [
      {
        title: "Recursos per parlar del mòbil",
        body: "El contracte del primer mòbil, una plantilla d'acord familiar i dotze preguntes per parlar-ne. Lliures i sense registre.",
        href: "/recursos",
        cta: "Veure els recursos",
      },
      {
        title: "Famílies que canvien escoles",
        body: "Un llibre per entendre com funciona l'escola per dins i saber què podeu fer, juntes, perquè tingui en compte cada infant.",
        href: "/llibre",
        cta: "Coneix el llibre",
      },
      {
        title: "Escoles que inspiren",
        body: "Experiències reals d'escoles ordinàries que atenen bé la diversitat i on les famílies en formen part. Llegiu-les o expliqueu la vostra.",
        href: "/experiencies",
        cta: "Llegir experiències",
      },
      {
        title: "FamilyAri",
        body: "Una app que us ajuda a entendre què hi ha darrere del comportament dels vostres fills i filles i a trobar respostes adaptades a la vostra família.",
        href: "/familyari",
        cta: "Descobreix FamilyAri",
      },
    ] as MoreCard[],
    plus: {
      eyebrow: "Families+1",
      title: "El primer mòbil, parlat entre infants i famílies.",
      body: "Quan arriba el primer mòbil, arriben també els dubtes i les discussions. Families+1 és un programa que es fa a l'escola perquè infants i famílies s'escoltin i arribin a acords. Són tres trobades:",
      steps: [
        { title: "Escoltem els infants", body: "Què els il·lusiona del mòbil, què els preocupa i per què el volen." },
        { title: "Escoltem les famílies", body: "Les pors, els límits i els dubtes de mares i pares." },
        { title: "Ens trobem", body: "Infants i famílies es posen en la pell de l'altre i construeixen acords junts." },
      ],
      askTitle: "El voleu a la vostra escola?",
      askBody: "El pot demanar l'AFA o el mateix centre. Passeu-los la informació i nosaltres en parlem amb ells.",
      cta: "Coneix el programa",
      share: "Envia-ho a la teva AFA",
      mailSubject: "Families+1, un programa per a la nostra escola",
      mailBody: "Hola,\n\nHe trobat aquest programa per parlar amb els infants i les famílies de l'arribada del primer mòbil. Es fa a l'escola i el pot demanar l'AFA. Creieu que el podríem portar a la nostra?\n\nAquí hi ha la informació: https://www.escoladefamilies.cat/families-plus\n\nGràcies!",
    },
    closingTitle: "Escola i família, al costat de cada infant.",
    closingBody: "Si teniu dubtes o ens voleu proposar alguna cosa, escriviu-nos.",
    closingCta: "Parlem",
  },
  mestres: {
    eyebrow: "Per a mestres",
    title: "Arribar a cada alumne no hauria de dependre de multiplicar-se.",
    lead: "Ho sabeu millor que ningú: a cada aula hi ha vint-i-cinc infants, i cadascun és en un punt diferent. Volem ajudar-vos a acompanyar-los al seu ritme, amb eines i idees pensades des de dins de l'aula.",
    cta1: "Coneix Loudo",
    cta2: "Vull participar",
    moreTitle: "També per a mestres",
    more: [
      {
        title: "Mestres que canvien escoles",
        status: "En preparació",
        body: "Un nou llibre i un programa per passar de les idees a l'acció: com organitzar l'aula i l'escola perquè cada infant avanci al seu ritme.",
      },
      {
        title: "Escoles que inspiren",
        body: "Experiències reals d'escoles ordinàries, amb els mateixos recursos que les altres, que s'han organitzat d'una altra manera.",
        href: "/experiencies",
        cta: "Llegir experiències",
      },
      {
        title: "Famílies que canvien escoles",
        body: "El llibre perquè les famílies entenguin l'escola per dins. Un bon punt de partida per parlar-ne amb elles.",
        href: "/llibre",
        cta: "Coneix el llibre",
      },
    ] as MoreCard[],
  },
  escoles: {
    eyebrow: "Per a escoles i AFAs",
    title: "Organitzar l'escola perquè atengui cada infant.",
    lead: "Us acompanyem a personalitzar l'aprenentatge i a fer-ho de la mà de les famílies. I si sou una AFA, us ajudem a reunir-les i a acostar-les a l'escola.",
    cta1: "Coneix Loudo",
    cta2: "Vull participar",
    cta3: "Recursos per al centre",
    afaEyebrow: "Per a escoles i AFAs",
    afaTitle: "Recursos per al vostre centre",
    afaLead: "Propostes per acostar les famílies a l'escola i per atendre millor cada infant. Les pot demanar l'escola, l'AFA o totes dues juntes.",
    afa: [
      {
        title: "Families+1",
        body: "Un programa on alumnes i famílies parlen de l'arribada del primer mòbil, s'escolten i construeixen acords junts dins del centre.",
        href: "/families-plus",
        cta: "Coneix el programa",
      },
      {
        title: "Una xerrada amb les famílies",
        body: "A partir del llibre «Famílies que canvien escoles»: com funciona l'escola per dins i què poden fer les famílies, juntes, perquè tingui en compte cada infant.",
        href: "/llibre",
        cta: "Coneix el llibre",
      },
      {
        title: "Recursos per compartir",
        body: "El contracte del primer mòbil, una plantilla d'acord familiar i dotze preguntes per parlar-ne. Els podeu fer arribar a les famílies, lliures i sense registre.",
        href: "/recursos",
        cta: "Veure els recursos",
      },
      {
        title: "Loudo",
        status: "En desenvolupament",
        body: "Una eina perquè cada alumne avanci al seu ritme, amb un mestre que l'acompanya, i que fa de pont amb les famílies. Busquem escoles per construir-la junts.",
        href: "/loudo",
        cta: "Coneix Loudo",
      },
      {
        title: "Mestres que canvien escoles",
        status: "En preparació",
        body: "Un nou llibre i un programa d'implantació per passar de les idees a l'acció, pensat per a claustres i equips directius.",
      },
    ] as MoreCard[],
    afaClosing: "Expliqueu-nos com és la vostra escola i què us preocupa, i ho pensem junts.",
    afaCta: "Escriviu-nos",
  },
  loudo: {
    eyebrow: "Loudo",
    badge: "Prototip en desenvolupament",
    title: "Cada infant al seu ritme, amb un mestre que l'acompanya.",
    teaser: "Una eina perquè cada alumne avanci al seu ritme, amb un mestre que l'acompanya.",
    lead: "Loudo és l'eina que ho fa possible. Però la manera de treballar va primer: una sense l'altra no funciona.",
    ctaBook: "Comença pel llibre",
    cta: "Vull participar",
    caption: "Prototip en desenvolupament. Les dades són inventades.",
    enlarge: "Obre la pantalla a mida completa",
    decree: "I tot això ja ho demana el currículum: seguiment de cada alumne, materials per a ritmes diferents i avaluació contínua (Decret 175/2022, art. 13, 14, 18, 22 i 23).",
    book: {
      title: "Abans de Loudo, el llibre",
      body: "«Famílies que canvien escoles» explica per què l'escola necessita organitzar-se d'una altra manera. És el millor punt de partida, però no cal haver-lo llegit per escriure'ns.",
      cta: "Coneix el llibre",
      coverAlt: "Coberta del llibre «Famílies que canvien escoles»",
      keysTitle: "Les cinc claus de la metodologia",
      keys: ["La mirada", "L'organització", "Els rols", "El seguiment", "La comunitat"],
    },
    does: {
      title: "Què fa Loudo",
      day: {
        title: "Comença el dia sabent on és cadascú",
        body: "El mestre veu qui necessita atenció i per què, qui espera el seu vistiplau i quines tutories té avui.",
        alt: "Pantalla «El meu grup avui»: infants que necessiten atenció, feines que esperen el vistiplau i tutories previstes",
      },
      screens: [
        {
          image: "pantalla-infant",
          title: "L'infant sap què ha de fer",
          body: "Tria com vol fer cada projecte, segueix els passos i comprova ell mateix si ho ha fet bé. El mestre l'acompanya.",
          alt: "Pantalla d'una alumna: els seus projectes, els passos d'«Un conte per als petits», les comprovacions del pas i els missatges amb el mestre",
        },
        {
          image: "fitxa-alumne",
          title: "El mestre coneix cada infant",
          body: "On és a cada àrea, què treballa i què li costa. La fitxa passa d'un curs a l'altre.",
          alt: "Fitxa d'una alumna: estrella de progressió, estrella de treball, nivell de català i competències transversals",
        },
        {
          image: "projecte-passos",
          title: "Un projecte, tres versions",
          body: "Bàsica, mitjana i avançada: els passos són els mateixos i canvia el repte.",
          alt: "Projecte «Els ocells del pati» en versió avançada: sis passos, amb els criteris d'èxit i les evidències de cadascun",
        },
        {
          image: "tancament",
          title: "El progrés es veu",
          body: "L'infant explica què ha après i el mestre ho valora. Quan està a punt per al nivell següent, Loudo ho proposa i l'equip ho decideix.",
          alt: "Tancament d'un projecte: què explica l'alumna, les evidències i les competències consolidades a cada àrea",
        },
      ],
      cards: [
        {
          title: "Un banc compartit",
          body: "El que prepara un mestre, ho revisen i ho fan servir tots els de l'etapa.",
        },
      ],
    },
    leo: {
      title: "Per una vegada, la tortuga va més de pressa que vosaltres.",
      body: "Leo és l'assistent del mestre, i s'hi mira molt. Converteix un tema del llibre o una idea en una unitat de treball. És només per al mestre: els infants no fan servir IA, i el dissenyem perquè no rebi dades d'alumnes.",
      alt: "Leo, una tortuga mediterrània que somriu mentre camina",
    },
    works: {
      title: "Funciona amb el que ja feu",
      lead: "Llibres, temes o projectes: no cal canviar-ho tot per començar.",
      years: [
        { when: "Primer any", body: "Continueu treballant com ara i comenceu el seguiment de cada infant." },
        { when: "Segon any", body: "Amb el temari a dins, cada infant pot avançar amb més autonomia." },
      ],
    },
    familiesTitle: "Què hi veuen les famílies",
    familiesLead: "En quins projectes treballa el seu fill o filla, com avança i què en diu el mestre. Al mòbil, sense notes ni comparacions.",
    familiesImages: [
      { image: "familia-inici", alt: "Vista de la família al mòbil: què ha fet la setmana, els projectes, com creix i la propera trobada" },
      { image: "familia-projecte", alt: "Un projecte vist per la família: el repte, què hi aprèn, en quin pas és i com ajudar-la a casa" },
    ],
  },
  form: {
    title: "Construïm Loudo amb vosaltres",
    lead: "Busquem mestres i escoles que ens ajudin a millorar-lo i vulguin formar part del pilot. Què us faria la feina més fàcil?",
    name: "El teu nom",
    email: "El teu correu electrònic",
    role: "Rol",
    roles: ["Mestre", "Equip directiu", "Altres"],
    school: "Escola o institut",
    stage: "Etapa",
    stages: ["Infantil", "Primària", "Secundària"],
    choose: "Tria…",
    message: "Què ens voleu explicar?",
    messagePlaceholder: "Què us seria útil, què hi trobeu a faltar, com us organitzeu ara…",
    submit: "Enviar",
    sending: "Enviant…",
    sentTitle: "Moltes gràcies!",
    sentBody: "Hem rebut el teu missatge. Ens posarem en contacte amb tu aviat.",
    error: "No s'ha pogut enviar. Torna-ho a provar o escriu-nos a hola@escoladefamilies.cat.",
  },
};

const es: typeof ca = {
  families: {
    eyebrow: "Para familias",
    title: "Comprender a los hijos e hijas. Entender la escuela.",
    lead: "Educar hoy no es sencillo, y nadie debería hacerlo solo. Aquí encontraréis las herramientas y los espacios que hemos creado para acompañaros en casa y acercaros a la escuela.",
    items: [
      {
        title: "Recursos para hablar del móvil",
        body: "El contrato del primer móvil, una plantilla de acuerdo familiar y doce preguntas para hablarlo. Libres y sin registro.",
        href: "/recursos",
        cta: "Ver los recursos",
      },
      {
        title: "Familias que cambian escuelas",
        body: "Un libro para entender cómo funciona la escuela por dentro y saber qué podéis hacer, juntas, para que tenga en cuenta a cada niño.",
        href: "/llibre",
        cta: "Conoce el libro",
      },
      {
        title: "Escuelas que inspiran",
        body: "Experiencias reales de escuelas ordinarias que atienden bien la diversidad y donde las familias forman parte. Leedlas o contad la vuestra.",
        href: "/experiencies",
        cta: "Leer experiencias",
      },
      {
        title: "FamilyAri",
        body: "Una app que os ayuda a entender qué hay detrás del comportamiento de vuestros hijos e hijas y a encontrar respuestas adaptadas a vuestra familia.",
        href: "/familyari",
        cta: "Descubre FamilyAri",
      },
    ],
    plus: {
      eyebrow: "Families+1",
      title: "El primer móvil, hablado entre niños y familias.",
      body: "Cuando llega el primer móvil, llegan también las dudas y las discusiones. Families+1 es un programa que se hace en la escuela para que niños y familias se escuchen y lleguen a acuerdos. Son tres encuentros:",
      steps: [
        { title: "Escuchamos a los niños", body: "Qué les ilusiona del móvil, qué les preocupa y por qué lo quieren." },
        { title: "Escuchamos a las familias", body: "Los miedos, los límites y las dudas de madres y padres." },
        { title: "Nos encontramos", body: "Niños y familias se ponen en la piel del otro y construyen acuerdos juntos." },
      ],
      askTitle: "¿Lo queréis en vuestra escuela?",
      askBody: "Puede pedirlo el AFA o el propio centro. Pasadles la información y nosotros lo hablamos con ellos.",
      cta: "Conoce el programa",
      share: "Envíaselo a tu AFA",
      mailSubject: "Families+1, un programa para nuestra escuela",
      mailBody: "Hola:\n\nHe encontrado este programa para hablar con los niños y las familias de la llegada del primer móvil. Se hace en la escuela y puede pedirlo el AFA. ¿Creéis que podríamos llevarlo a la nuestra?\n\nAquí está la información: https://www.escoladefamilies.cat/families-plus\n\n¡Gracias!",
    },
    closingTitle: "Escuela y familia, al lado de cada niño.",
    closingBody: "Si tenéis dudas o queréis proponernos algo, escribidnos.",
    closingCta: "Hablemos",
  },
  mestres: {
    eyebrow: "Para docentes",
    title: "Llegar a cada alumno no debería depender de multiplicarse.",
    lead: "Lo sabéis mejor que nadie: en cada aula hay veinticinco niños, y cada uno está en un punto distinto. Queremos ayudaros a acompañarlos a su ritmo, con herramientas e ideas pensadas desde dentro del aula.",
    cta1: "Conoce Loudo",
    cta2: "Quiero participar",
    moreTitle: "También para docentes",
    more: [
      {
        title: "Maestros que cambian escuelas",
        status: "En preparación",
        body: "Un nuevo libro y un programa para pasar de las ideas a la acción: cómo organizar el aula y la escuela para que cada niño avance a su ritmo.",
      },
      {
        title: "Escuelas que inspiran",
        body: "Experiencias reales de escuelas ordinarias, con los mismos recursos que las demás, que se han organizado de otra manera.",
        href: "/experiencies",
        cta: "Leer experiencias",
      },
      {
        title: "Familias que cambian escuelas",
        body: "El libro para que las familias entiendan la escuela por dentro. Un buen punto de partida para hablarlo con ellas.",
        href: "/llibre",
        cta: "Conoce el libro",
      },
    ],
  },
  escoles: {
    eyebrow: "Para escuelas y AFAs",
    title: "Organizar la escuela para que atienda a cada niño.",
    lead: "Os acompañamos a personalizar el aprendizaje y a hacerlo de la mano de las familias. Y si sois un AFA, os ayudamos a reunirlas y a acercarlas a la escuela.",
    cta1: "Conoce Loudo",
    cta2: "Quiero participar",
    cta3: "Recursos para el centro",
    afaEyebrow: "Para escuelas y AFAs",
    afaTitle: "Recursos para vuestro centro",
    afaLead: "Propuestas para acercar a las familias a la escuela y para atender mejor a cada niño. Las puede pedir la escuela, el AFA o las dos juntas.",
    afa: [
      {
        title: "Families+1",
        body: "Un programa donde alumnos y familias hablan de la llegada del primer móvil, se escuchan y construyen acuerdos juntos dentro del centro.",
        href: "/families-plus",
        cta: "Conoce el programa",
      },
      {
        title: "Una charla con las familias",
        body: "A partir del libro «Familias que cambian escuelas»: cómo funciona la escuela por dentro y qué pueden hacer las familias, juntas, para que tenga en cuenta a cada niño.",
        href: "/llibre",
        cta: "Conoce el libro",
      },
      {
        title: "Recursos para compartir",
        body: "El contrato del primer móvil, una plantilla de acuerdo familiar y doce preguntas para hablarlo. Podéis hacerlos llegar a las familias, libres y sin registro.",
        href: "/recursos",
        cta: "Ver los recursos",
      },
      {
        title: "Loudo",
        status: "En desarrollo",
        body: "Una herramienta para que cada alumno avance a su ritmo, con un docente que lo acompaña, y que hace de puente con las familias. Buscamos escuelas para construirla juntos.",
        href: "/loudo",
        cta: "Conoce Loudo",
      },
      {
        title: "Maestros que cambian escuelas",
        status: "En preparación",
        body: "Un nuevo libro y un programa de implantación para pasar de las ideas a la acción, pensado para claustros y equipos directivos.",
      },
    ],
    afaClosing: "Contadnos cómo es vuestra escuela y qué os preocupa, y lo pensamos juntos.",
    afaCta: "Escribidnos",
  },
  loudo: {
    eyebrow: "Loudo",
    badge: "Prototipo en desarrollo",
    title: "Cada niño a su ritmo, con un docente que lo acompaña.",
    teaser: "Una herramienta para que cada alumno avance a su ritmo, con un docente que lo acompaña.",
    lead: "Loudo es la herramienta que lo hace posible. Pero la manera de trabajar va primero: una sin la otra no funciona.",
    ctaBook: "Empieza por el libro",
    cta: "Quiero participar",
    caption: "Prototipo en desarrollo, en catalán. Los datos son inventados.",
    enlarge: "Abre la pantalla a tamaño completo",
    decree: "Y todo esto ya lo pide el currículo: seguimiento de cada alumno, materiales para ritmos distintos y evaluación continua (Decreto 175/2022 de Cataluña, art. 13, 14, 18, 22 y 23).",
    book: {
      title: "Antes de Loudo, el libro",
      body: "«Familias que cambian escuelas» explica por qué la escuela necesita organizarse de otra manera. Es el mejor punto de partida, pero no hace falta haberlo leído para escribirnos.",
      cta: "Conoce el libro",
      coverAlt: "Portada del libro «Familias que cambian escuelas»",
      keysTitle: "Las cinco claves de la metodología",
      keys: ["La mirada", "La organización", "Los roles", "El seguimiento", "La comunidad"],
    },
    does: {
      title: "Qué hace Loudo",
      day: {
        title: "Empieza el día sabiendo dónde está cada uno",
        body: "El docente ve quién necesita atención y por qué, quién espera su visto bueno y qué tutorías tiene hoy.",
        alt: "Pantalla «Mi grupo hoy»: niños que necesitan atención, trabajos que esperan el visto bueno y tutorías previstas",
      },
      screens: [
        {
          image: "pantalla-infant",
          title: "El niño sabe qué tiene que hacer",
          body: "Elige cómo quiere hacer cada proyecto, sigue los pasos y comprueba él mismo si lo ha hecho bien. El docente lo acompaña.",
          alt: "Pantalla de una alumna: sus proyectos, los pasos de «Un cuento para los pequeños», las comprobaciones del paso y los mensajes con el docente",
        },
        {
          image: "fitxa-alumne",
          title: "El docente conoce a cada niño",
          body: "Dónde está en cada área, qué trabaja y qué le cuesta. La ficha pasa de un curso a otro.",
          alt: "Ficha de una alumna: estrella de progresión, estrella de trabajo, nivel de catalán y competencias transversales",
        },
        {
          image: "projecte-passos",
          title: "Un proyecto, tres versiones",
          body: "Básica, media y avanzada: los pasos son los mismos y cambia el reto.",
          alt: "Proyecto «Los pájaros del patio» en versión avanzada: seis pasos, con los criterios de éxito y las evidencias de cada uno",
        },
        {
          image: "tancament",
          title: "El progreso se ve",
          body: "El niño explica qué ha aprendido y el docente lo valora. Cuando está listo para el nivel siguiente, Loudo lo propone y el equipo lo decide.",
          alt: "Cierre de un proyecto: qué explica la alumna, las evidencias y las competencias consolidadas en cada área",
        },
      ],
      cards: [
        {
          title: "Un banco compartido",
          body: "Lo que prepara un docente lo revisan y lo usan todos los de la etapa.",
        },
      ],
    },
    leo: {
      title: "Por una vez, la tortuga va más rápido que vosotros.",
      body: "Leo es el asistente del docente, y lo hace todo con mimo. Convierte un tema del libro o una idea en una unidad de trabajo. Es solo para el docente: los niños no usan IA, y lo diseñamos para que no reciba datos de alumnos.",
      alt: "Leo, una tortuga mediterránea que sonríe mientras camina",
    },
    works: {
      title: "Funciona con lo que ya hacéis",
      lead: "Libros, temas o proyectos: no hace falta cambiarlo todo para empezar.",
      years: [
        { when: "Primer año", body: "Seguís trabajando como ahora y empezáis el seguimiento de cada niño." },
        { when: "Segundo año", body: "Con el temario dentro, cada niño puede avanzar con más autonomía." },
      ],
    },
    familiesTitle: "Qué ven las familias",
    familiesLead: "En qué proyectos trabaja su hijo o hija, cómo avanza y qué dice el docente. En el móvil, sin notas ni comparaciones.",
    familiesImages: [
      { image: "familia-inici", alt: "Vista de la familia en el móvil: qué ha hecho la semana, los proyectos, cómo crece y el próximo encuentro" },
      { image: "familia-projecte", alt: "Un proyecto visto por la familia: el reto, qué aprende, en qué paso está y cómo ayudarla en casa" },
    ],
  },
  form: {
    title: "Construyamos Loudo con vosotros",
    lead: "Buscamos docentes y escuelas que nos ayuden a mejorarlo y quieran formar parte del piloto. ¿Qué os facilitaría el trabajo?",
    name: "Tu nombre",
    email: "Tu correo electrónico",
    role: "Rol",
    roles: ["Docente", "Equipo directivo", "Otros"],
    school: "Escuela o instituto",
    stage: "Etapa",
    stages: ["Infantil", "Primaria", "Secundaria"],
    choose: "Elige…",
    message: "¿Qué nos queréis contar?",
    messagePlaceholder: "Qué os sería útil, qué echáis en falta, cómo os organizáis ahora…",
    submit: "Enviar",
    sending: "Enviando…",
    sentTitle: "¡Muchas gracias!",
    sentBody: "Hemos recibido tu mensaje. Nos pondremos en contacto contigo pronto.",
    error: "No se ha podido enviar. Inténtalo de nuevo o escríbenos a hola@escoladefamilies.cat.",
  },
};

export const audiences: Record<Lang, typeof ca> = { ca, es };
