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
        title: "Recursos per a casa i per a l'escola",
        body: "El contracte del primer mòbil, una plantilla d'acord familiar i preguntes per portar a la tutoria o a les portes obertes. Lliures i sense registre.",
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
        title: "Preguntes per a la tutoria individual",
        body: "Vint-i-cinc preguntes per conèixer millor cada alumne. Un PDF lliure, llest per imprimir.",
        href: "/recursos#mestres",
        cta: "Veure el recurs",
      },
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
    title: "Cap escola canvia sola.",
    lead: "Us acompanyem a organitzar l'escola d'una altra manera, perquè pugueu atendre cada infant i fer-ho de la mà de les famílies. I si sou una AFA, us ajudem a reunir-les i a acostar-les a l'escola.",
    cta1: "Com us acompanyem",
    support: {
      eyebrow: "Acompanyament",
      title: "Fem el camí amb vosaltres",
      lead: "No venim a dir-vos com ho heu de fer. Partim del que ja feu bé i us ajudem a fer el pas següent, amb l'equip, els alumnes i les famílies.",
      steps: [
        { title: "Us escoltem", body: "Com treballeu ara, què us funciona i què us preocupa. També volem saber com ho viuen els alumnes i les famílies." },
        { title: "Decidim junts per on començar", body: "No cal canviar-ho tot de cop. L'equip tria un primer canvi que sigui possible a la vostra escola." },
        { title: "Ho posem en marxa", body: "Us ajudem a organitzar temps, grups, materials i tutories, i a explicar el canvi a les famílies." },
        { title: "Ho revisem", body: "Mirem què ha funcionat i què no, i ajustem el camí abans de fer el pas següent." },
      ],
      cta: "Parlem de la vostra escola",
      tool: {
        eyebrow: "L'eina clau",
        title: "Loudo, perquè el canvi se sostingui cada dia",
        body: [
          "Conèixer on és cada infant, què necessita i què fa ara demana molta organització. Amb una llibreta i fulls de càlcul, no és viable.",
          "Per això estem construint Loudo: el mestre veu el camí de cada alumne, l'equip comparteix els projectes i les famílies saben què fa el seu fill o filla. L'acompanyament ajuda l'equip a fer el canvi, i Loudo l'ajuda a mantenir-lo.",
        ],
        cta: "Coneix Loudo",
      },
    },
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
        body: "El contracte del primer mòbil, una plantilla d'acord familiar i preguntes per a les famílies i per a la tutoria individual. Lliures i sense registre.",
        href: "/recursos",
        cta: "Veure els recursos",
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
    lead: "Moltes escoles ho volen fer. Loudo les ajuda a organitzar-se per aconseguir-ho.",
    cta: "Vull participar",
    caption: "Prototip en desenvolupament. Les dades són inventades.",
    enlarge: "Obre la pantalla a mida completa",
    decree: "I tot això ja ho demana el currículum: personalitzar l'aprenentatge i fer un seguiment de cada alumne (Decret 175/2022).",
    problem: {
      title: "El problema: una escola pensada perquè tothom faci el mateix",
      teaser: "El problema no és d'una escola ni d'un mestre: és del model.",
      lead: "Els alumnes d'un grup fan el mateix, alhora i al mateix ritme. Però cadascun és en un punt diferent.",
      items: [
        { title: "El nivell és una mitjana.", body: "Uns no hi arriben i d'altres s'avorreixen." },
        { title: "Les ganes d'aprendre s'apaguen.", body: "Un repte massa difícil o massa fàcil, dia rere dia, les treu." },
        { title: "No hi ha temps per conèixer cada alumne.", body: "I la informació sovint no passa d'un curs a l'altre." },
        { title: "El mestre no pot atendre vint-i-cinc ritmes alhora.", body: "Pot adaptar la feina per a dos o tres alumnes. La resta continua fent el mateix." },
        { title: "Cada mestre fa el que pot, pel seu compte.", body: "Entre burocràcia, informes i canvis de currículum, no queda temps per construir una línia d'escola ni per posar el focus on ha de ser: en els infants." },
      ],
    },
    solution: {
      title: "La solució: l'aprenentatge individualitzat",
      teaser: "Cada alumne avança des del seu punt de partida, amb un seguiment constant.",
      lead: "No vol dir un mestre per a cada alumne, ni que cadascú faci el que vulgui. Han de canviar tres coses alhora:",
      items: [
        { title: "L'organització", body: "Franges llargues, grups que no depenen de l'edat i materials per treballar amb autonomia, sols o en grup." },
        { title: "L'atenció a cada infant", body: "Tutories individuals i una relació propera amb les famílies." },
        { title: "La personalització", body: "Cada alumne tria part del que fa, i sempre se sap on és i què necessita." },
      ],
    },
    together: {
      title: "Individualitzat no vol dir sol",
      body: [
        "Avançar al propi ritme no és treballar aïllat. Cada infant té un mestre que el coneix i companys amb qui parla, coopera i aprèn a conviure.",
        "Ara que la intel·ligència artificial pot donar respostes a l'instant, això és més important que mai. Escoltar, posar-se d'acord, equivocar-se davant dels altres i tornar-ho a provar només s'aprèn amb persones.",
        "Per això Loudo no posa una màquina entre el mestre i l'infant: li treu feina de sobre perquè tingui més temps per ser-hi.",
      ],
    },
    book: {
      title: "Per aprofundir",
      body: "Si vols entendre a fons què és l'aprenentatge individualitzat i per què és tan necessari, ho trobaràs explicat a «Famílies que canvien escoles», de Pau Campderrós. És un llibre pensat per a les famílies, i explica com podria ser una escola que conegui i acompanyi cada infant.",
      cta: "Coneix el llibre",
      coverAlt: "Coberta del llibre «Famílies que canvien escoles»",
    },
    does: {
      title: "Com ho fa possible Loudo",
      lead: "Amb una llibreta i fulls de càlcul, aquesta feina no és viable. Loudo és l'eina que estem construint perquè ho sigui.",
      day: {
        title: "Comença el dia sabent on és cadascú",
        body: "El mestre veu en quin projecte i en quin pas és cada infant, qui espera el seu vistiplau i qui encara no té projecte.",
        alt: "Pantalla «El meu grup»: en quin projecte i pas és cada infant, qui espera el vistiplau i quins projectes estan per tancar",
      },
      hands: {
        title: "Loudo per organitzar-se, les mans per aprendre",
        body: [
          "Saber on és cada infant i què li toca demana molta organització, i d'això se n'encarrega Loudo. Aprendre és una altra cosa: muntar una botiga, observar ocells, escriure un conte, fer teatre. Amb les mans, amb els companys i amb el mestre al costat.",
          "N'hi ha prou amb un parell de tauletes fixes a l'aula, per veure quin pas ve ara i apuntar el que ja s'ha fet.",
        ],
      },
      screens: [
        {
          image: "pantalla-infant",
          title: "L'infant sap què ha de fer",
          body: "Tria com vol fer cada projecte, segueix els passos i comprova ell mateix si ho ha fet bé. El mestre l'acompanya.",
          alt: "Pantalla d'una alumna: els seus projectes, els passos de «La botiga de l'espai», les comprovacions del pas i els missatges amb el mestre",
        },
        {
          image: "fitxa-alumne",
          title: "El mestre coneix cada infant",
          body: "On és a cada àrea, què treballa i què li costa. La fitxa passa d'un curs a l'altre.",
          alt: "Fitxa d'una alumna: estrella de progressió, nivell de cada àrea, competències consolidades i missatges",
        },
        {
          image: "projecte-passos",
          title: "Un projecte, tres versions",
          body: "Bàsica, mitjana i avançada: els passos són els mateixos i canvia el repte. Es pot fer sol, en petit grup o en gran grup.",
          alt: "Banc de projectes: «Els ocells del pati», amb el repte, els materials i les versions bàsica, mitjana i avançada",
        },
        {
          image: "tancament",
          title: "El progrés es veu",
          body: "L'infant explica què ha après i el mestre ho valora. Quan està a punt per al nivell següent, Loudo ho proposa i l'equip ho decideix.",
          alt: "Tancament d'un projecte: què explica l'alumna i la valoració del mestre a cada competència",
        },
      ],
      shared: { title: "Una línia d'escola compartida", body: "Els projectes són de tot l'equip: el que prepara un mestre, els altres ho fan servir i ho milloren. I en tot moment es veu com va la programació de l'escola i què falta per treballar." },
    },
    leo: {
      title: "Per una vegada, la tortuga va més de pressa que vosaltres.",
      body: "Leo és l'assistent del mestre, i s'hi mira molt. Integra les programacions de l'escola, les vincula al currículum i prepara el material que falta perquè el mestre el revisi. No treballa amb dades dels alumnes.",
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
      { image: "familia-inici", alt: "Vista de la família al mòbil: els projectes, com creix i els missatges amb el mestre" },
      { image: "familia-projecte", alt: "Un projecte vist per la família: el repte, què hi aprèn, en quin pas és i com ajudar-la a casa" },
    ],
  },
  form: {
    title: "Construïm-lo amb les escoles",
    lead: "Volem que Loudo neixi de les necessitats reals de les escoles i dels mestres que hi treballen cada dia. Busquem escoles que vulguin participar en el disseny i en les primeres proves.",
    questions: [
      "Quines dificultats teniu per atendre el ritme de cada alumne?",
      "Què us preocupa d'un canvi com aquest?",
      "Què hauria de fer una eina com Loudo perquè us fos útil?",
      "Què us sembla el projecte?",
    ],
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
        title: "Recursos para casa y para la escuela",
        body: "El contrato del primer móvil, una plantilla de acuerdo familiar y preguntas para llevar a la tutoría o a las puertas abiertas. Libres y sin registro.",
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
        title: "Preguntas para la tutoría individual",
        body: "Veinticinco preguntas para conocer mejor a cada alumno. Un PDF libre, listo para imprimir.",
        href: "/recursos#mestres",
        cta: "Ver el recurso",
      },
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
    title: "Ninguna escuela cambia sola.",
    lead: "Os acompañamos a organizar la escuela de otra manera, para que podáis atender a cada niño y hacerlo de la mano de las familias. Y si sois un AFA, os ayudamos a reunirlas y a acercarlas a la escuela.",
    cta1: "Cómo os acompañamos",
    support: {
      eyebrow: "Acompañamiento",
      title: "Hacemos el camino con vosotros",
      lead: "No venimos a deciros cómo tenéis que hacerlo. Partimos de lo que ya hacéis bien y os ayudamos a dar el siguiente paso, con el equipo, los alumnos y las familias.",
      steps: [
        { title: "Os escuchamos", body: "Cómo trabajáis ahora, qué os funciona y qué os preocupa. También queremos saber cómo lo viven los alumnos y las familias." },
        { title: "Decidimos juntos por dónde empezar", body: "No hace falta cambiarlo todo de golpe. El equipo elige un primer cambio que sea posible en vuestra escuela." },
        { title: "Lo ponemos en marcha", body: "Os ayudamos a organizar tiempos, grupos, materiales y tutorías, y a explicar el cambio a las familias." },
        { title: "Lo revisamos", body: "Miramos qué ha funcionado y qué no, y ajustamos el camino antes de dar el siguiente paso." },
      ],
      cta: "Hablemos de vuestra escuela",
      tool: {
        eyebrow: "La herramienta clave",
        title: "Loudo, para que el cambio se sostenga cada día",
        body: [
          "Saber dónde está cada niño, qué necesita y qué hace ahora pide mucha organización. Con una libreta y hojas de cálculo, no es viable.",
          "Por eso estamos construyendo Loudo: el docente ve el camino de cada alumno, el equipo comparte los proyectos y las familias saben qué hace su hijo o hija. El acompañamiento ayuda al equipo a hacer el cambio, y Loudo le ayuda a mantenerlo.",
        ],
        cta: "Conoce Loudo",
      },
    },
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
        body: "El contrato del primer móvil, una plantilla de acuerdo familiar y preguntas para las familias y para la tutoría individual. Libres y sin registro.",
        href: "/recursos",
        cta: "Ver los recursos",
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
    lead: "Muchas escuelas quieren hacerlo. Loudo las ayuda a organizarse para conseguirlo.",
    cta: "Quiero participar",
    caption: "Prototipo en desarrollo, en catalán. Los datos son inventados.",
    enlarge: "Abre la pantalla a tamaño completo",
    decree: "Y todo esto ya lo pide el currículo: personalizar el aprendizaje y hacer un seguimiento de cada alumno (Decreto 175/2022 de Cataluña).",
    problem: {
      title: "El problema: una escuela pensada para que todos hagan lo mismo",
      teaser: "El problema no es de una escuela ni de un docente: es del modelo.",
      lead: "Los alumnos de un grupo hacen lo mismo, a la vez y al mismo ritmo. Pero cada uno está en un punto distinto.",
      items: [
        { title: "El nivel es una media.", body: "Unos no llegan y otros se aburren." },
        { title: "Las ganas de aprender se apagan.", body: "Un reto demasiado difícil o demasiado fácil, día tras día, las quita." },
        { title: "No hay tiempo para conocer a cada alumno.", body: "Y la información a menudo no pasa de un curso a otro." },
        { title: "El docente no puede atender veinticinco ritmos a la vez.", body: "Puede adaptar el trabajo para dos o tres alumnos. El resto sigue haciendo lo mismo." },
        { title: "Cada docente hace lo que puede, por su cuenta.", body: "Entre burocracia, informes y cambios de currículo, no queda tiempo para construir una línea de escuela ni para poner el foco donde debe estar: en los niños." },
      ],
    },
    solution: {
      title: "La solución: el aprendizaje individualizado",
      teaser: "Cada alumno avanza desde su punto de partida, con un seguimiento constante.",
      lead: "No significa un docente para cada alumno, ni que cada uno haga lo que quiera. Tienen que cambiar tres cosas a la vez:",
      items: [
        { title: "La organización", body: "Franjas largas, grupos que no dependen de la edad y materiales para trabajar con autonomía, solos o en grupo." },
        { title: "La atención a cada niño", body: "Tutorías individuales y una relación cercana con las familias." },
        { title: "La personalización", body: "Cada alumno elige parte de lo que hace, y siempre se sabe dónde está y qué necesita." },
      ],
    },
    together: {
      title: "Individualizado no significa solo",
      body: [
        "Avanzar al propio ritmo no es trabajar aislado. Cada niño tiene un docente que lo conoce y compañeros con quienes habla, coopera y aprende a convivir.",
        "Ahora que la inteligencia artificial puede dar respuestas al instante, esto es más importante que nunca. Escuchar, ponerse de acuerdo, equivocarse delante de los demás y volver a intentarlo solo se aprende con personas.",
        "Por eso Loudo no pone una máquina entre el docente y el niño: le quita trabajo de encima para que tenga más tiempo para estar ahí.",
      ],
    },
    book: {
      title: "Para profundizar",
      body: "Si quieres entender a fondo qué es el aprendizaje individualizado y por qué es tan necesario, lo encontrarás explicado en «Familias que cambian escuelas», de Pau Campderrós. Es un libro pensado para las familias, y explica cómo podría ser una escuela que conozca y acompañe a cada niño.",
      cta: "Conoce el libro",
      coverAlt: "Portada del libro «Familias que cambian escuelas»",
    },
    does: {
      title: "Cómo lo hace posible Loudo",
      lead: "Con una libreta y hojas de cálculo, este trabajo no es viable. Loudo es la herramienta que estamos construyendo para que lo sea.",
      day: {
        title: "Empieza el día sabiendo dónde está cada uno",
        body: "El docente ve en qué proyecto y en qué paso está cada niño, quién espera su visto bueno y quién aún no tiene proyecto.",
        alt: "Pantalla «Mi grupo»: en qué proyecto y paso está cada niño, quién espera el visto bueno y qué proyectos están por cerrar",
      },
      hands: {
        title: "Loudo para organizarse, las manos para aprender",
        body: [
          "Saber dónde está cada niño y qué le toca exige mucha organización, y de eso se encarga Loudo. Aprender es otra cosa: montar una tienda, observar pájaros, escribir un cuento, hacer teatro. Con las manos, con los compañeros y con el docente al lado.",
          "Basta con un par de tabletas fijas en el aula, para ver qué paso viene ahora y apuntar lo que ya se ha hecho.",
        ],
      },
      screens: [
        {
          image: "pantalla-infant",
          title: "El niño sabe qué tiene que hacer",
          body: "Elige cómo quiere hacer cada proyecto, sigue los pasos y comprueba él mismo si lo ha hecho bien. El docente lo acompaña.",
          alt: "Pantalla de una alumna: sus proyectos, los pasos de «La tienda del espacio», las comprobaciones del paso y los mensajes con el docente",
        },
        {
          image: "fitxa-alumne",
          title: "El docente conoce a cada niño",
          body: "Dónde está en cada área, qué trabaja y qué le cuesta. La ficha pasa de un curso a otro.",
          alt: "Ficha de una alumna: estrella de progresión, nivel de cada área, competencias consolidadas y mensajes",
        },
        {
          image: "projecte-passos",
          title: "Un proyecto, tres versiones",
          body: "Básica, media y avanzada: los pasos son los mismos y cambia el reto. Se puede hacer solo, en grupo pequeño o en gran grupo.",
          alt: "Banco de proyectos: «Los pájaros del patio», con el reto, los materiales y las versiones básica, media y avanzada",
        },
        {
          image: "tancament",
          title: "El progreso se ve",
          body: "El niño explica qué ha aprendido y el docente lo valora. Cuando está listo para el nivel siguiente, Loudo lo propone y el equipo lo decide.",
          alt: "Cierre de un proyecto: qué explica la alumna y la valoración del docente en cada competencia",
        },
      ],
      shared: { title: "Una línea de escuela compartida", body: "Los proyectos son de todo el equipo: lo que prepara un docente, los demás lo usan y lo mejoran. Y en todo momento se ve cómo va la programación de la escuela y qué falta por trabajar." },
    },
    leo: {
      title: "Por una vez, la tortuga va más rápido que vosotros.",
      body: "Leo es el asistente del docente, y lo hace todo con mimo. Integra las programaciones de la escuela, las vincula al currículo y prepara el material que falta para que el docente lo revise. No trabaja con datos de los alumnos.",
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
      { image: "familia-inici", alt: "Vista de la familia en el móvil: los proyectos, cómo crece y los mensajes con el docente" },
      { image: "familia-projecte", alt: "Un proyecto visto por la familia: el reto, qué aprende, en qué paso está y cómo ayudarla en casa" },
    ],
  },
  form: {
    title: "Construyámoslo con las escuelas",
    lead: "Queremos que Loudo nazca de las necesidades reales de las escuelas y de los docentes que trabajan en ellas cada día. Buscamos escuelas que quieran participar en el diseño y en las primeras pruebas.",
    questions: [
      "¿Qué dificultades tenéis para atender el ritmo de cada alumno?",
      "¿Qué os preocupa de un cambio como este?",
      "¿Qué debería hacer una herramienta como Loudo para que os fuera útil?",
      "¿Qué os parece el proyecto?",
    ],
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
