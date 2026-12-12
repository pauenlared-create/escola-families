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
    lead: "Moltes escoles volen personalitzar l'aprenentatge, però el dia a dia no ho posa fàcil: falta temps i falta una manera de saber on és cada alumne. Us volem acompanyar a fer el pas, i a fer-lo de la mà de les famílies. I si sou una AFA, us ajudem a reunir-les i a acostar-les a l'escola.",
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
        href: "#loudo",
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
    problemTitle: "El repte",
    problem: [
      "A la majoria d'escoles, tots els alumnes d'una classe fan el mateix, alhora i al mateix ritme. Però a cada aula hi ha vint-i-cinc punts de partida diferents: uns s'ofeguen, d'altres s'avorreixen, i el mestre no arriba a tothom.",
      "Moltes escoles volen atendre cada alumne, però no troben com organitzar-se: falta temps i falta una manera de saber on és cada infant. Loudo és l'eina que fa possible aquest seguiment.",
    ],
    keysLead: "Loudo acompanya les cinc claus de la metodologia d'Escola de Famílies:",
    keys: ["La mirada", "L'organització", "Els rols", "El seguiment", "La comunitat"],
    schoolTitle: "Què fa l'escola amb Loudo",
    schoolItems: [
      {
        title: "Una fitxa viva per a cada alumne",
        body: "Els seus interessos, els projectes que fa, el pla de treball de la setmana, les tutories i les observacions dels mestres. I la informació passa d'un curs a l'altre.",
      },
      {
        title: "El mestre entra per alumne, no per matèria",
        body: "Mentre els infants treballen de manera autònoma per espais, el mestre els acompanya, anota el que observa i fa tutories individuals.",
      },
      {
        title: "Projectes amb tres nivells de repte",
        body: "Els alumnes trien projectes d'un banc compartit, i el mestre assigna el nivell segons el punt on és cada infant, no segons l'edat.",
      },
      {
        title: "Dues estrelles per veure on és cada alumne",
        body: "La de progressió mostra en quin graó és a cada àrea, comparat amb l'inici de curs. La de treball, quanta feina ha fet a cada àrea respecte al que preveu el seu pla.",
      },
      {
        title: "Avisos quan cal intervenir",
        body: "Un infant que fa setmanes que no té tutoria, que evita una àrea o que porta un projecte endarrerit.",
      },
      {
        title: "Basat en el currículum vigent",
        body: "Segueix el Decret 175/2022 i ajuda a preparar els informes oficials.",
      },
    ],
    familiesTitle: "Què hi veuen les famílies",
    familiesLead: "Una vista pròpia, al mòbil i en llenguatge planer, sense notes ni comparacions.",
    familiesItems: [
      "Què ha fet el seu fill o filla aquesta setmana, en què està treballant i com el poden ajudar des de casa.",
      "Els projectes que fa: en què consisteixen, què hi aprèn, en quin pas és i com acompanyar-lo.",
      "Com creix al llarg del curs, amb l'estrella de progressió.",
      "Les trobades amb el tutor, també per videotrucada, i els missatges amb l'escola.",
    ],
    familiesClosing: "L'objectiu és que escola i família coneguin cada infant i l'acompanyin juntes.",
  },
  construim: {
    title: "Construïm Loudo amb vosaltres",
    p1: "Loudo és l'eina que estem creant perquè cada alumne pugui avançar al seu ritme, amb un mestre que el coneix i l'acompanya. Encara és en desenvolupament, i volem fer-la amb qui millor sap què passa a les aules: vosaltres.",
    p2: "Aquestes són les primeres pantalles: com un mestre veu el seu grup, la fitxa de seguiment de cada alumne, el banc de projectes i la vista de les famílies. No són definitives. Les compartim precisament perquè ens ajudeu a millorar-les.",
    questionsLead: "Ens agradaria saber:",
    questions: [
      "Què us seria útil al vostre dia a dia, i què hi trobeu a faltar?",
      "Què us faria la feina més fàcil, i què us la complicaria?",
      "Hi ha alguna necessitat de la vostra escola que Loudo no cobreix?",
    ],
    p3: "Si sou mestres o formeu part d'un equip directiu i us ve de gust participar-hi, escriviu-nos. Parlarem amb vosaltres directament, i les escoles interessades podran formar part del pilot.",
    cta: "Vull participar",
    caption: "Prototip en desenvolupament. Les dades són inventades.",
    enlarge: "Obre la imatge a mida completa",
    screens: [
      {
        id: "grup",
        tab: "El grup del mestre",
        body: "On és cada infant ara mateix, les tutories del dia i qui necessita atenció.",
        images: [{ src: "/loudo/grup-avui.png", width: 1266, height: 923, alt: "Pantalla «El meu grup avui»: infants que necessiten atenció, tutories del dia, on és cadascú i ocupació dels espais" }],
      },
      {
        id: "fitxa",
        tab: "La fitxa de l'alumne",
        body: "Les estrelles de progressió i de treball, el pla de la setmana, els projectes, les tutories i les observacions.",
        images: [{ src: "/loudo/fitxa-alumne.png", width: 1266, height: 1573, alt: "Fitxa d'una alumna: estrella de progressió, estrella de treball, pla de treball setmanal, projectes, tutories, observacions i contacte amb la família" }],
      },
      {
        id: "banc",
        tab: "El banc de projectes",
        body: "Projectes amb tres nivells de repte i un nivell suggerit per a cada infant, segons on és.",
        images: [{ src: "/loudo/banc-projectes.png", width: 1266, height: 980, alt: "Banc de projectes: un projecte amb nivells bàsic, mitjà i avançat, i la llista d'infants del grup amb el nivell suggerit per a cadascun" }],
      },
      {
        id: "families",
        tab: "La vista de les famílies",
        body: "Al mòbil i en llenguatge planer: què ha fet aquesta setmana, els seus projectes, com creix i com acompanyar-lo a casa.",
        images: [
          { src: "/loudo/familia-inici.png", width: 390, height: 1320, alt: "Vista de la família al mòbil: què ha fet la setmana, els seus projectes, l'estrella de progressió, la propera trobada i un missatge del tutor" },
          { src: "/loudo/familia-projecte.png", width: 390, height: 1076, alt: "Un projecte vist per la família: el repte, què hi aprèn, en quin pas és i com ajudar-la a casa" },
        ],
      },
    ],
  },
  form: {
    title: "Vull participar",
    lead: "Explica'ns qui ets i què ens vols dir. Parlarem amb vosaltres directament.",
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
    lead: "Muchas escuelas quieren personalizar el aprendizaje, pero el día a día no lo pone fácil: falta tiempo y falta una manera de saber dónde está cada alumno. Queremos acompañaros a dar el paso, y a darlo de la mano de las familias. Y si sois un AFA, os ayudamos a reunirlas y a acercarlas a la escuela.",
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
        href: "#loudo",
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
    problemTitle: "El reto",
    problem: [
      "En la mayoría de escuelas, todos los alumnos de una clase hacen lo mismo, a la vez y al mismo ritmo. Pero en cada aula hay veinticinco puntos de partida distintos: unos se ahogan, otros se aburren, y el docente no llega a todos.",
      "Muchas escuelas quieren atender a cada alumno, pero no encuentran cómo organizarse: falta tiempo y falta una manera de saber dónde está cada niño. Loudo es la herramienta que hace posible ese seguimiento.",
    ],
    keysLead: "Loudo acompaña las cinco claves de la metodología de Escuela de Familias:",
    keys: ["La mirada", "La organización", "Los roles", "El seguimiento", "La comunidad"],
    schoolTitle: "Qué hace la escuela con Loudo",
    schoolItems: [
      {
        title: "Una ficha viva para cada alumno",
        body: "Sus intereses, los proyectos que hace, el plan de trabajo de la semana, las tutorías y las observaciones de los docentes. Y la información pasa de un curso a otro.",
      },
      {
        title: "El docente entra por alumno, no por materia",
        body: "Mientras los niños trabajan de forma autónoma por espacios, el docente los acompaña, anota lo que observa y hace tutorías individuales.",
      },
      {
        title: "Proyectos con tres niveles de reto",
        body: "Los alumnos eligen proyectos de un banco compartido, y el docente asigna el nivel según el punto en el que está cada niño, no según la edad.",
      },
      {
        title: "Dos estrellas para ver dónde está cada alumno",
        body: "La de progresión muestra en qué peldaño está en cada área, comparado con el inicio de curso. La de trabajo, cuánto ha trabajado en cada área respecto a lo que prevé su plan.",
      },
      {
        title: "Avisos cuando hay que intervenir",
        body: "Un niño que lleva semanas sin tutoría, que evita un área o que lleva un proyecto atrasado.",
      },
      {
        title: "Basado en el currículo vigente",
        body: "Sigue el Decreto 175/2022 y ayuda a preparar los informes oficiales.",
      },
    ],
    familiesTitle: "Qué ven las familias",
    familiesLead: "Una vista propia, en el móvil y en lenguaje llano, sin notas ni comparaciones.",
    familiesItems: [
      "Qué ha hecho su hijo o hija esta semana, en qué está trabajando y cómo pueden ayudarle desde casa.",
      "Los proyectos que hace: en qué consisten, qué aprende, en qué paso está y cómo acompañarle.",
      "Cómo crece a lo largo del curso, con la estrella de progresión.",
      "Los encuentros con el tutor, también por videollamada, y los mensajes con la escuela.",
    ],
    familiesClosing: "El objetivo es que escuela y familia conozcan a cada niño y lo acompañen juntas.",
  },
  construim: {
    title: "Construyamos Loudo con vosotros",
    p1: "Loudo es la herramienta que estamos creando para que cada alumno pueda avanzar a su ritmo, con un docente que lo conoce y lo acompaña. Todavía está en desarrollo, y queremos hacerla con quien mejor sabe lo que pasa en las aulas: vosotros.",
    p2: "Estas son las primeras pantallas: cómo un docente ve a su grupo, la ficha de seguimiento de cada alumno, el banco de proyectos y la vista de las familias. No son definitivas. Las compartimos precisamente para que nos ayudéis a mejorarlas.",
    questionsLead: "Nos gustaría saber:",
    questions: [
      "¿Qué os sería útil en vuestro día a día, y qué echáis en falta?",
      "¿Qué os facilitaría el trabajo, y qué os lo complicaría?",
      "¿Hay alguna necesidad de vuestra escuela que Loudo no cubre?",
    ],
    p3: "Si sois docentes o formáis parte de un equipo directivo y os apetece participar, escribidnos. Hablaremos con vosotros directamente, y las escuelas interesadas podrán formar parte del piloto.",
    cta: "Quiero participar",
    caption: "Prototipo en desarrollo, en catalán. Los datos son inventados.",
    enlarge: "Abre la imagen a tamaño completo",
    screens: [
      {
        id: "grup",
        tab: "El grupo del docente",
        body: "Dónde está cada niño ahora mismo, las tutorías del día y quién necesita atención.",
        images: [{ src: "/loudo/grup-avui.png", width: 1266, height: 923, alt: "Pantalla «Mi grupo hoy»: niños que necesitan atención, tutorías del día, dónde está cada uno y ocupación de los espacios" }],
      },
      {
        id: "fitxa",
        tab: "La ficha del alumno",
        body: "Las estrellas de progresión y de trabajo, el plan de la semana, los proyectos, las tutorías y las observaciones.",
        images: [{ src: "/loudo/fitxa-alumne.png", width: 1266, height: 1573, alt: "Ficha de una alumna: estrella de progresión, estrella de trabajo, plan de trabajo semanal, proyectos, tutorías, observaciones y contacto con la familia" }],
      },
      {
        id: "banc",
        tab: "El banco de proyectos",
        body: "Proyectos con tres niveles de reto y un nivel sugerido para cada niño, según dónde está.",
        images: [{ src: "/loudo/banc-projectes.png", width: 1266, height: 980, alt: "Banco de proyectos: un proyecto con niveles básico, medio y avanzado, y la lista de niños del grupo con el nivel sugerido para cada uno" }],
      },
      {
        id: "families",
        tab: "La vista de las familias",
        body: "En el móvil y en lenguaje llano: qué ha hecho esta semana, sus proyectos, cómo crece y cómo acompañarle en casa.",
        images: [
          { src: "/loudo/familia-inici.png", width: 390, height: 1320, alt: "Vista de la familia en el móvil: qué ha hecho la semana, sus proyectos, la estrella de progresión, el próximo encuentro y un mensaje del tutor" },
          { src: "/loudo/familia-projecte.png", width: 390, height: 1076, alt: "Un proyecto visto por la familia: el reto, qué aprende, en qué paso está y cómo ayudarla en casa" },
        ],
      },
    ],
  },
  form: {
    title: "Quiero participar",
    lead: "Cuéntanos quién eres y qué nos quieres decir. Hablaremos con vosotros directamente.",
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
