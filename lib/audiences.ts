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
      title: "Porteu Families+1 a la vostra escola",
      body: "Un programa on infants i famílies parlen de l'arribada del primer mòbil, s'escolten i construeixen acords junts. Es fa a l'escola, i el podeu demanar a través de la vostra AFA.",
      steps: [
        "Expliqueu-ho a la vostra AFA i passeu-li la informació.",
        "L'AFA o l'escola ens escriu i ens explica com és el centre.",
        "Parlem amb ells i mirem com fer-ho a la vostra escola.",
      ],
      cta: "Coneix el programa",
      share: "Envia-ho a la teva AFA",
      mailSubject: "Families+1, un programa per a la nostra escola",
      mailBody: "Hola,\n\nHe trobat aquest programa per parlar amb els infants i les famílies de l'arribada del primer mòbil. Es fa a l'escola i el pot demanar l'AFA. Creieu que el podríem portar a la nostra?\n\nAquí hi ha la informació: https://www.escoladefamilies.cat/escoles#afas\n\nGràcies!",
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
    title: "Una eina perquè cada alumne avanci al seu ritme, amb un mestre que l'acompanya.",
    lead: "En una aula hi ha vint-i-cinc punts de partida diferents. Loudo ajuda el mestre a saber on és cada infant.",
    cta: "Vull participar",
    caption: "Prototip en desenvolupament. Les dades són inventades.",
    enlarge: "Obre la pantalla a mida completa",
    screenAlt: "Pantalla «El meu grup avui»: infants que necessiten atenció, tutories del dia i on és cadascú",
    schoolTitle: "Què fa l'escola amb Loudo",
    steps: [
      {
        title: "Comença el dia sabent on és cadascú",
        body: "El mestre veu qui necessita atenció i per què, quines tutories té avui i en quin espai treballa cada infant.",
        image: "grup-avui",
        alt: "Pantalla «El meu grup avui»: infants que necessiten atenció, tutories del dia, on és cadascú i ocupació dels espais",
      },
      {
        title: "Coneix cada alumne",
        body: "Una sola fitxa amb el que ha après, el pla de la setmana, els projectes, les tutories i les observacions. I passa d'un curs a l'altre.",
        image: "fitxa-alumne",
        alt: "Fitxa d'una alumna: estrella de progressió, estrella de treball, pla de treball setmanal, projectes, tutories, observacions i contacte amb la família",
      },
      {
        title: "Ajusta el repte a cada infant",
        body: "Un mateix projecte amb tres nivells. Loudo en suggereix un segons on és cada infant, i el mestre decideix.",
        image: "banc-projectes",
        alt: "Banc de projectes: un projecte amb nivells bàsic, mitjà i avançat, i la llista d'infants del grup amb el nivell suggerit per a cadascun",
      },
    ],
    curriculum: "Basat en el currículum vigent (Decret 175/2022).",
    familiesTitle: "Què hi veuen les famílies",
    familiesLead: "Què ha fet el seu fill o filla, com creix i com ajudar-lo des de casa. Al mòbil, sense notes ni comparacions.",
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
      title: "Llevad Families+1 a vuestra escuela",
      body: "Un programa donde niños y familias hablan de la llegada del primer móvil, se escuchan y construyen acuerdos juntos. Se hace en la escuela, y podéis pedirlo a través de vuestra AFA.",
      steps: [
        "Contádselo a vuestra AFA y pasadle la información.",
        "El AFA o la escuela nos escribe y nos cuenta cómo es el centro.",
        "Hablamos con ellos y vemos cómo hacerlo en vuestra escuela.",
      ],
      cta: "Conoce el programa",
      share: "Envíaselo a tu AFA",
      mailSubject: "Families+1, un programa para nuestra escuela",
      mailBody: "Hola:\n\nHe encontrado este programa para hablar con los niños y las familias de la llegada del primer móvil. Se hace en la escuela y puede pedirlo el AFA. ¿Creéis que podríamos llevarlo a la nuestra?\n\nAquí está la información: https://www.escoladefamilies.cat/escoles#afas\n\n¡Gracias!",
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
    title: "Una herramienta para que cada alumno avance a su ritmo, con un docente que lo acompaña.",
    lead: "En un aula hay veinticinco puntos de partida distintos. Loudo ayuda al docente a saber dónde está cada niño.",
    cta: "Quiero participar",
    caption: "Prototipo en desarrollo, en catalán. Los datos son inventados.",
    enlarge: "Abre la pantalla a tamaño completo",
    screenAlt: "Pantalla «Mi grupo hoy»: niños que necesitan atención, tutorías del día y dónde está cada uno",
    schoolTitle: "Qué hace la escuela con Loudo",
    steps: [
      {
        title: "Empieza el día sabiendo dónde está cada uno",
        body: "El docente ve quién necesita atención y por qué, qué tutorías tiene hoy y en qué espacio trabaja cada niño.",
        image: "grup-avui",
        alt: "Pantalla «Mi grupo hoy»: niños que necesitan atención, tutorías del día, dónde está cada uno y ocupación de los espacios",
      },
      {
        title: "Conoce a cada alumno",
        body: "Una sola ficha con lo que ha aprendido, el plan de la semana, los proyectos, las tutorías y las observaciones. Y pasa de un curso a otro.",
        image: "fitxa-alumne",
        alt: "Ficha de una alumna: estrella de progresión, estrella de trabajo, plan de trabajo semanal, proyectos, tutorías, observaciones y contacto con la familia",
      },
      {
        title: "Ajusta el reto a cada niño",
        body: "Un mismo proyecto con tres niveles. Loudo sugiere uno según dónde está cada niño, y el docente decide.",
        image: "banc-projectes",
        alt: "Banco de proyectos: un proyecto con niveles básico, medio y avanzado, y la lista de niños del grupo con el nivel sugerido para cada uno",
      },
    ],
    curriculum: "Basado en el currículo vigente (Decreto 175/2022).",
    familiesTitle: "Qué ven las familias",
    familiesLead: "Qué ha hecho su hijo o hija, cómo crece y cómo ayudarle desde casa. En el móvil, sin notas ni comparaciones.",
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
