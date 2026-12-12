// Textos legales de la web (no los de la app FamilyAri, que tiene los suyos).
//
// Formato dentro de los textos:
//   [[texto]]       dato pendiente: se ve resaltado. NO PUBLICAR mientras quede alguno
//                   (buscar "[[" en este archivo).
//   [texto](url)    enlace.
//
// Si cambia algún servicio de la web (formularios, correo, analítica, alojamiento),
// hay que actualizar estos textos en los dos idiomas.

import type { Lang } from "@/lib/translations";

export const OWNER = {
  name: "Pau Campderrós Estrada",
  email: "hola@escoladefamilies.cat",
};

// El NIF solo sale en el aviso legal, que es donde lo pide el art. 10 de la LSSI.
// Ese artículo también pide una dirección: el titular ha decidido no publicarla.
const NIF = "38860071F";
const UPDATED = { ca: "12 de desembre de 2026", es: "12 de diciembre de 2026" };

const MAIL = `[${OWNER.email}](mailto:${OWNER.email})`;

export type LegalBlock = string | { list: string[] } | { head: string[]; rows: string[][] };
export type LegalDoc = { title: string; updated: string; sections: { title: string; blocks: LegalBlock[] }[] };
export type LegalDocId = "notice" | "privacy" | "cookies";

const ca: Record<LegalDocId, LegalDoc> = {
  notice: {
    title: "Avís legal",
    updated: `Última actualització: ${UPDATED.ca}`,
    sections: [
      {
        title: "Qui hi ha darrere d'aquesta web",
        blocks: [
          "Aquestes són les dades del titular de la web:",
          {
            list: [
              `Titular: ${OWNER.name}`,
              `NIF: ${NIF}`,
              `Correu electrònic: ${MAIL}`,
              "Web: www.escoladefamilies.cat",
            ],
          },
          "Escola de Famílies és el nom del projecte.",
        ],
      },
      {
        title: "Què hi trobaràs",
        blocks: [
          "La web presenta el projecte Escola de Famílies, l'aplicació FamilyAri, les trobades Famílies+1, el llibre i altres materials per a famílies i escoles. També recull experiències d'escoles.",
          "En aquesta web no es pot comprar ni contractar res directament. El llibre i l'aplicació es troben en plataformes externes, amb les seves pròpies condicions. Les condicions de les trobades i els tallers s'acorden a part, en el pressupost corresponent.",
          "L'aplicació FamilyAri té la seva pròpia [política de privacitat](https://familyari.vercel.app/privacy).",
        ],
      },
      {
        title: "Ús de la web",
        blocks: [
          "Pots consultar la web lliurement. Et demanem que en facis un ús legal i respectuós, que no n'alteris el funcionament i que no enviïs pels formularis continguts il·lícits o que vulnerin els drets d'altres persones.",
          "Els continguts són informatius i educatius. No substitueixen l'atenció d'un professional que conegui el teu cas.",
        ],
      },
      {
        title: "Propietat intel·lectual",
        blocks: [
          "Els textos, les imatges, els logotips i els altres continguts pertanyen al titular o es fan servir amb autorització o amb una llicència que ho permet. Fora dels casos que preveu la llei, cal permís per reproduir-los, distribuir-los o modificar-los.",
          "Els materials de l'apartat de recursos es poden descarregar i imprimir lliurement. Aquest permís no inclou vendre'ls ni modificar-los.",
          "Les marques i els logotips d'altres empreses pertanyen als seus titulars.",
        ],
      },
      {
        title: "Experiències enviades per altres persones",
        blocks: [
          "Llegim les experiències abans de publicar-les i només les publiquem amb autorització. Si creus que alguna conté un error, et permet identificar o vulnera els teus drets, escriu-nos i ho revisarem.",
        ],
      },
      {
        title: "Enllaços i responsabilitat",
        blocks: [
          "La web enllaça a pàgines externes, com Amazon, l'App Store i Google Play. No en controlem els continguts ni les condicions. Si veus un enllaç incorrecte o amb contingut il·lícit, avisa'ns i el revisarem.",
          "Procurem que la informació sigui correcta i estigui al dia, però no podem garantir que la web estigui sempre disponible o lliure d'errors. Res d'aquest avís limita les responsabilitats que la llei no permet excloure.",
        ],
      },
      {
        title: "Llei aplicable",
        blocks: [
          "Aquest avís es regeix per la legislació espanyola, sense perjudici dels drets i dels tribunals que la llei reconeix a les persones consumidores.",
        ],
      },
    ],
  },
  privacy: {
    title: "Política de privacitat",
    updated: `Última actualització: ${UPDATED.ca}`,
    sections: [
      {
        title: "Qui és responsable de les teves dades",
        blocks: [
          { list: [`Responsable: ${OWNER.name}`, `Contacte: ${MAIL}`] },
          "Aquesta política s'aplica a la web www.escoladefamilies.cat i als correus que ens envies. L'aplicació FamilyAri tracta altres dades i té la seva pròpia [política de privacitat](https://familyari.vercel.app/privacy).",
        ],
      },
      {
        title: "Quines dades tractem, per a què i amb quina base legal",
        blocks: [
          {
            head: ["Quan", "Dades", "Per a què", "Base legal"],
            rows: [
              [
                "Ens escrius pel formulari de contacte o per correu",
                "Nom, correu electrònic i contingut del missatge. Amb el formulari, també dades tècniques de l'enviament: adreça IP, ubicació aproximada i navegador",
                "Respondre't i, si ho demanes, preparar una proposta o un pressupost",
                "Interès legítim a respondre les consultes que rebem (art. 6.1.f RGPD) o, si demanes un servei en nom propi, mesures prèvies a un contracte (art. 6.1.b RGPD)",
              ],
              [
                "T'ofereixes a participar en el disseny de Loudo",
                "Nom, correu electrònic, escola, rol, etapa i, si l'escrius, el missatge. També dades tècniques de l'enviament: adreça IP, ubicació aproximada i navegador",
                "Respondre't i parlar amb tu sobre el disseny de Loudo i la prova pilot",
                "El teu consentiment (art. 6.1.a RGPD)",
              ],
              [
                "Ens envies una experiència",
                "Nom, correu electrònic, signatura, escola, població, tipus de centre, etapa, temes, titular, text i idioma, i la teva autorització per publicar-la. També dades tècniques de l'enviament: adreça IP, ubicació aproximada i navegador",
                "Revisar-la, contactar amb tu si cal i publicar-la. El nom i el correu no es publiquen",
                "El teu consentiment (art. 6.1.a RGPD)",
              ],
              [
                "Acceptes les galetes d'analítica",
                "Identificadors de galeta, pàgines visitades, interaccions, ubicació aproximada i dades del dispositiu i del navegador",
                "Saber com s'utilitza la web i millorar-la",
                "El teu consentiment (art. 6.1.a RGPD i art. 22.2 LSSI)",
              ],
              [
                "Visites la web",
                "Dades tècniques de connexió, com l'adreça IP i la pàgina demanada, que tracta el servei d'allotjament",
                "Mostrar la web i mantenir-la segura",
                "Interès legítim a oferir una web que funcioni i sigui segura (art. 6.1.f RGPD)",
              ],
            ],
          },
          "Els camps obligatoris dels formularis són necessaris per atendre't o per valorar l'experiència. Si no els omples, no podràs enviar el formulari. Els recursos es poden descarregar sense registrar-se.",
          "No fem servir les teves dades per prendre decisions automatitzades ni per elaborar perfils. Omplir un formulari no et subscriu a cap butlletí.",
        ],
      },
      {
        title: "Dades d'infants i d'altres persones",
        blocks: [
          "Els formularis s'adrecen a persones adultes. Si us plau, no hi incloguis noms d'infants, de docents o d'altres persones, ni detalls que permetin identificar-los. Tampoc no hi incloguis diagnòstics ni altres dades de salut d'una persona identificable.",
          "Si rebem aquesta informació sense haver-la demanat, no la publicarem i l'eliminarem quan no sigui necessària per atendre't.",
        ],
      },
      {
        title: "Qui pot accedir a les dades",
        blocks: [
          "No venem les teves dades. Per fer funcionar la web i respondre els missatges utilitzem aquests serveis:",
          {
            list: [
              "Vercel Inc. (Estats Units): allotjament de la web. Rep les dades tècniques de connexió.",
              "Formspark (Trampoline Software SRL, Bèlgica): rep i desa els enviaments dels formularis, filtra el correu brossa i ens avisa per correu. Actua com a encarregat del tractament, d'acord amb el seu [contracte](https://formspark.io/legal/dpa/), i desa els enviaments a Irlanda i Alemanya.",
              "Nominalia Internet, S.L.U. (Barcelona): servei de correu del domini.",
              "Google Ireland Limited (Gmail): bústia on rebem i responem els missatges, també els avisos dels formularis.",
              "Google Ireland Limited (Google Analytics): mesura de l'ús de la web, només si ho acceptes. Actua com a encarregat del tractament, d'acord amb les seves [condicions](https://business.safety.google/adsprocessorterms/).",
            ],
          },
          "També podem comunicar dades quan una llei ens hi obligui. Les experiències que es publiquen amb la teva autorització són visibles per a tothom.",
        ],
      },
      {
        title: "Transferències fora de l'Espai Econòmic Europeu",
        blocks: [
          "Alguns d'aquests serveis poden tractar dades fora de l'Espai Econòmic Europeu, sobretot als Estats Units. Google LLC i Vercel Inc. declaren que estan certificades en el [Marc de Privacitat de Dades UE-EUA](https://www.dataprivacyframework.gov/).",
          "Formspark desa els enviaments dins de l'Espai Econòmic Europeu, però alguns dels seus proveïdors són fora, sobretot als Estats Units. A la seva [llista de proveïdors](https://www.formspark.io/legal/subprocessors/) indica quines dades tracta cadascun i la garantia que s'hi aplica: el Marc de Privacitat de Dades UE-EUA, les clauses contractuals tipus o una decisió d'adequació.",
          "Google també explica en quins casos fa servir les clauses contractuals tipus a la seva pàgina sobre [marcs de transferència](https://policies.google.com/privacy/frameworks). Nominalia és a Espanya, però alguns dels seus proveïdors poden ser fora de l'Espai Econòmic Europeu. Si vols més informació sobre aquestes garanties, escriu-nos.",
        ],
      },
      {
        title: "Quant de temps les conservem",
        blocks: [
          {
            list: [
              "Missatges i consultes: 12 mesos des de l'últim missatge. Si acaben en un encàrrec, conservem la documentació necessària durant els terminis que marca la llei.",
              "Sol·licituds sobre Loudo: mentre durin el disseny i la prova pilot i 12 mesos més, o fins que ens demanis que les esborrem.",
              "Experiències que no es publiquen: 6 mesos des que les rebem.",
              "Experiències publicades: fins que les retirem o retiris el consentiment. La prova de l'autorització, amb el nom i el correu de qui l'ha enviada, es conserva mentre l'experiència estigui publicada i 3 anys més.",
              "Formspark: els enviaments es desen fins que els esborrem, seguint els terminis anteriors, i després es poden recuperar durant 30 dies. Segons la seva política, l'adreça IP i la ubicació aproximada es conserven 12 mesos. Els enviaments que el filtre descarta com a correu brossa es poden conservar fins a 12 mesos.",
              "Google Analytics: 2 mesos les dades d'esdeveniments (per exemple, les pàgines visitades) i 14 mesos les dades d'usuari, comptats des de la teva última activitat. Els informes amb dades agregades es poden conservar més temps. La durada de les galetes s'explica a la [política de galetes](/galetes).",
              "Dades tècniques de l'allotjament: les conserva Vercel, segons la seva [política de privacitat](https://vercel.com/legal/privacy-policy). Nosaltres no en guardem cap còpia.",
            ],
          },
          "Després, les dades es poden mantenir bloquejades durant els terminis legals que corresponguin.",
        ],
      },
      {
        title: "Els teus drets",
        blocks: [
          `Pots demanar l'accés a les teves dades, rectificar-les, suprimir-les, limitar-ne el tractament, oposar-t'hi o exercir el dret a la portabilitat, en els casos que preveu la llei. Escriu a ${MAIL} i digues-nos quin dret vols exercir. Només et demanarem més informació si tenim dubtes raonables sobre la teva identitat.`,
          "Pots retirar el consentiment en qualsevol moment, sense que això afecti el tractament anterior. Si has enviat una experiència, escriu-nos i la retirarem de la web. Per a les galetes, fes servir «Configurar les galetes», al peu de la pàgina.",
          "Si creus que no hem tractat bé les teves dades, pots presentar una reclamació a l'[Agència Espanyola de Protecció de Dades](https://www.aepd.es/).",
        ],
      },
      {
        title: "Canvis en aquesta política",
        blocks: [
          "Si canviem els serveis o la manera de tractar les dades, actualitzarem aquesta pàgina i la data. Si el canvi requereix un consentiment nou, te'l demanarem abans.",
        ],
      },
    ],
  },
  cookies: {
    title: "Política de galetes",
    updated: `Última actualització: ${UPDATED.ca}`,
    sections: [
      {
        title: "Què són les galetes",
        blocks: [
          "Les galetes (cookies) són petits fitxers que una web desa al teu dispositiu. També hi ha tecnologies semblants, com l'emmagatzematge local del navegador. En aquesta pàgina expliquem les que fem servir.",
        ],
      },
      {
        title: "Emmagatzematge propi",
        blocks: [
          "Aquestes dades no són galetes. Es desen al teu navegador per recordar l'idioma i la teva elecció sobre les galetes. No les fem servir per seguir la teva activitat.",
          {
            head: ["Nom", "Per a què serveix", "Durada"],
            rows: [
              ["ef-lang", "Recordar l'idioma que has triat", "Fins que esborris les dades del navegador"],
              ["ef-lang-session", "Mantenir l'idioma mentre navegues", "Fins que tanquis la pestanya"],
              [
                "ef-cookie-consent",
                "Recordar si has acceptat o rebutjat les galetes i quan ho has fet",
                "L'elecció val 12 mesos. Després, te la tornem a demanar. La dada es manté fins que tornes a triar o esborres les dades del navegador",
              ],
            ],
          },
        ],
      },
      {
        title: "Galetes d'analítica (només si les acceptes)",
        blocks: [
          "Fem servir Google Analytics per saber quines pàgines es visiten i com s'utilitza la web. Fins que no ho acceptes, no es carrega Google Analytics ni se'n desen les galetes. Els permisos de publicitat estan sempre desactivats.",
          {
            head: ["Nom", "Servei", "Per a què serveix", "Durada"],
            rows: [
              ["_ga", "Google Analytics", "Distingir els visitants", "Fins a 2 anys"],
              ["_ga_ + identificador", "Google Analytics", "Mantenir l'estat de la sessió", "Fins a 2 anys"],
            ],
          },
          "Són les durades predeterminades de Google. Alguns navegadors les escurcen. Si rebutges les galetes, o si la teva elecció ha caducat quan tornes a visitar la web, les esborrem.",
          "Segons Google, Analytics no registra ni desa les adreces IP individuals dels usuaris de la Unió Europea. Trobaràs més informació a la [pàgina de privacitat de Google Analytics](https://support.google.com/analytics/answer/12017362) i a la nostra [política de privacitat](/privacitat), que també parla de les transferències internacionals.",
        ],
      },
      {
        title: "Com pots canviar la teva elecció",
        blocks: [
          "Pots acceptar o rebutjar les galetes quan vulguis amb «Configurar les galetes», al peu de qualsevol pàgina. Si les rebutges després d'haver-les acceptat, esborrem les galetes d'analítica i tornem a carregar la pàgina. La web funciona igual si les rebutges.",
          "També pots esborrar o bloquejar les galetes i l'emmagatzematge local des de la configuració del navegador.",
        ],
      },
      {
        title: "Pàgines externes",
        blocks: [
          "Si obres un enllaç a Amazon, l'App Store, Google Play o una altra web, s'hi apliquen les seves pròpies polítiques.",
        ],
      },
    ],
  },
};

const es: Record<LegalDocId, LegalDoc> = {
  notice: {
    title: "Aviso legal",
    updated: `Última actualización: ${UPDATED.es}`,
    sections: [
      {
        title: "Quién está detrás de esta web",
        blocks: [
          "Estos son los datos del titular de la web:",
          {
            list: [
              `Titular: ${OWNER.name}`,
              `NIF: ${NIF}`,
              `Correo electrónico: ${MAIL}`,
              "Web: www.escoladefamilies.cat",
            ],
          },
          "Escola de Famílies es el nombre del proyecto.",
        ],
      },
      {
        title: "Qué encontrarás",
        blocks: [
          "La web presenta el proyecto Escola de Famílies, la aplicación FamilyAri, los encuentros Famílies+1, el libro y otros materiales para familias y escuelas. También recoge experiencias de escuelas.",
          "En esta web no se puede comprar ni contratar nada directamente. El libro y la aplicación se encuentran en plataformas externas, con sus propias condiciones. Las condiciones de los encuentros y talleres se acuerdan aparte, en el presupuesto correspondiente.",
          "La aplicación FamilyAri tiene su propia [política de privacidad](https://familyari.vercel.app/privacy).",
        ],
      },
      {
        title: "Uso de la web",
        blocks: [
          "Puedes consultar la web libremente. Te pedimos que hagas un uso legal y respetuoso, que no alteres su funcionamiento y que no envíes por los formularios contenidos ilícitos o que vulneren los derechos de otras personas.",
          "Los contenidos son informativos y educativos. No sustituyen la atención de un profesional que conozca tu caso.",
        ],
      },
      {
        title: "Propiedad intelectual",
        blocks: [
          "Los textos, las imágenes, los logotipos y los demás contenidos pertenecen al titular o se usan con autorización o con una licencia que lo permite. Fuera de los casos que prevé la ley, hace falta permiso para reproducirlos, distribuirlos o modificarlos.",
          "Los materiales del apartado de recursos se pueden descargar e imprimir libremente. Este permiso no incluye venderlos ni modificarlos.",
          "Las marcas y los logotipos de otras empresas pertenecen a sus titulares.",
        ],
      },
      {
        title: "Experiencias enviadas por otras personas",
        blocks: [
          "Leemos las experiencias antes de publicarlas y solo las publicamos con autorización. Si crees que alguna contiene un error, permite identificarte o vulnera tus derechos, escríbenos y la revisaremos.",
        ],
      },
      {
        title: "Enlaces y responsabilidad",
        blocks: [
          "La web enlaza a páginas externas, como Amazon, App Store y Google Play. No controlamos sus contenidos ni sus condiciones. Si ves un enlace incorrecto o con contenido ilícito, avísanos y lo revisaremos.",
          "Procuramos que la información sea correcta y esté al día, pero no podemos garantizar que la web esté siempre disponible o libre de errores. Nada de este aviso limita las responsabilidades que la ley no permite excluir.",
        ],
      },
      {
        title: "Ley aplicable",
        blocks: [
          "Este aviso se rige por la legislación española, sin perjuicio de los derechos y los tribunales que la ley reconoce a las personas consumidoras.",
        ],
      },
    ],
  },
  privacy: {
    title: "Política de privacidad",
    updated: `Última actualización: ${UPDATED.es}`,
    sections: [
      {
        title: "Quién es responsable de tus datos",
        blocks: [
          { list: [`Responsable: ${OWNER.name}`, `Contacto: ${MAIL}`] },
          "Esta política se aplica a la web www.escoladefamilies.cat y a los correos que nos envías. La aplicación FamilyAri trata otros datos y tiene su propia [política de privacidad](https://familyari.vercel.app/privacy).",
        ],
      },
      {
        title: "Qué datos tratamos, para qué y con qué base legal",
        blocks: [
          {
            head: ["Cuándo", "Datos", "Para qué", "Base legal"],
            rows: [
              [
                "Nos escribes por el formulario de contacto o por correo",
                "Nombre, correo electrónico y contenido del mensaje. Con el formulario, también datos técnicos del envío: dirección IP, ubicación aproximada y navegador",
                "Responderte y, si lo pides, preparar una propuesta o un presupuesto",
                "Interés legítimo en responder a las consultas que recibimos (art. 6.1.f RGPD) o, si pides un servicio en nombre propio, medidas previas a un contrato (art. 6.1.b RGPD)",
              ],
              [
                "Te ofreces a participar en el diseño de Loudo",
                "Nombre, correo electrónico, escuela, rol, etapa y, si lo escribes, el mensaje. También datos técnicos del envío: dirección IP, ubicación aproximada y navegador",
                "Responderte y hablar contigo sobre el diseño de Loudo y la prueba piloto",
                "Tu consentimiento (art. 6.1.a RGPD)",
              ],
              [
                "Nos envías una experiencia",
                "Nombre, correo electrónico, firma, escuela, población, tipo de centro, etapa, temas, titular, texto e idioma, y tu autorización para publicarla. También datos técnicos del envío: dirección IP, ubicación aproximada y navegador",
                "Revisarla, contactar contigo si hace falta y publicarla. El nombre y el correo no se publican",
                "Tu consentimiento (art. 6.1.a RGPD)",
              ],
              [
                "Aceptas las cookies de analítica",
                "Identificadores de cookie, páginas visitadas, interacciones, ubicación aproximada y datos del dispositivo y del navegador",
                "Saber cómo se usa la web y mejorarla",
                "Tu consentimiento (art. 6.1.a RGPD y art. 22.2 LSSI)",
              ],
              [
                "Visitas la web",
                "Datos técnicos de conexión, como la dirección IP y la página solicitada, que trata el servicio de alojamiento",
                "Mostrar la web y mantenerla segura",
                "Interés legítimo en ofrecer una web que funcione y sea segura (art. 6.1.f RGPD)",
              ],
            ],
          },
          "Los campos obligatorios de los formularios son necesarios para atenderte o para valorar la experiencia. Si no los rellenas, no podrás enviar el formulario. Los recursos se pueden descargar sin registrarse.",
          "No usamos tus datos para tomar decisiones automatizadas ni para elaborar perfiles. Rellenar un formulario no te suscribe a ningún boletín.",
        ],
      },
      {
        title: "Datos de niños y de otras personas",
        blocks: [
          "Los formularios se dirigen a personas adultas. Por favor, no incluyas nombres de niños, de docentes o de otras personas, ni detalles que permitan identificarlos. Tampoco incluyas diagnósticos ni otros datos de salud de una persona identificable.",
          "Si recibimos esta información sin haberla pedido, no la publicaremos y la eliminaremos cuando no sea necesaria para atenderte.",
        ],
      },
      {
        title: "Quién puede acceder a los datos",
        blocks: [
          "No vendemos tus datos. Para que funcione la web y responder a los mensajes usamos estos servicios:",
          {
            list: [
              "Vercel Inc. (Estados Unidos): alojamiento de la web. Recibe los datos técnicos de conexión.",
              "Formspark (Trampoline Software SRL, Bélgica): recibe y guarda los envíos de los formularios, filtra el spam y nos avisa por correo. Actúa como encargado del tratamiento, de acuerdo con su [contrato](https://formspark.io/legal/dpa/), y guarda los envíos en Irlanda y Alemania.",
              "Nominalia Internet, S.L.U. (Barcelona): servicio de correo del dominio.",
              "Google Ireland Limited (Gmail): buzón donde recibimos y respondemos los mensajes, también los avisos de los formularios.",
              "Google Ireland Limited (Google Analytics): medición del uso de la web, solo si lo aceptas. Actúa como encargado del tratamiento, de acuerdo con sus [condiciones](https://business.safety.google/adsprocessorterms/).",
            ],
          },
          "También podemos comunicar datos cuando una ley nos obligue. Las experiencias que se publican con tu autorización son visibles para todo el mundo.",
        ],
      },
      {
        title: "Transferencias fuera del Espacio Económico Europeo",
        blocks: [
          "Algunos de estos servicios pueden tratar datos fuera del Espacio Económico Europeo, sobre todo en Estados Unidos. Google LLC y Vercel Inc. declaran que están certificadas en el [Marco de Privacidad de Datos UE-EE. UU.](https://www.dataprivacyframework.gov/)",
          "Formspark guarda los envíos dentro del Espacio Económico Europeo, pero algunos de sus proveedores están fuera, sobre todo en Estados Unidos. En su [lista de proveedores](https://www.formspark.io/legal/subprocessors/) indica qué datos trata cada uno y la garantía que se aplica: el Marco de Privacidad de Datos UE-EE. UU., las cláusulas contractuales tipo o una decisión de adecuación.",
          "Google también explica en qué casos usa las cláusulas contractuales tipo en su página sobre [marcos de transferencia](https://policies.google.com/privacy/frameworks). Nominalia está en España, pero algunos de sus proveedores pueden estar fuera del Espacio Económico Europeo. Si quieres más información sobre estas garantías, escríbenos.",
        ],
      },
      {
        title: "Cuánto tiempo los conservamos",
        blocks: [
          {
            list: [
              "Mensajes y consultas: 12 meses desde el último mensaje. Si acaban en un encargo, conservamos la documentación necesaria durante los plazos que marca la ley.",
              "Solicitudes sobre Loudo: mientras duren el diseño y la prueba piloto y 12 meses más, o hasta que nos pidas que las borremos.",
              "Experiencias que no se publican: 6 meses desde que las recibimos.",
              "Experiencias publicadas: hasta que las retiremos o retires el consentimiento. La prueba de la autorización, con el nombre y el correo de quien la ha enviado, se conserva mientras la experiencia esté publicada y 3 años más.",
              "Formspark: los envíos se guardan hasta que los borramos, siguiendo los plazos anteriores, y después se pueden recuperar durante 30 días. Según su política, la dirección IP y la ubicación aproximada se conservan 12 meses. Los envíos que el filtro descarta como spam se pueden conservar hasta 12 meses.",
              "Google Analytics: 2 meses los datos de eventos (por ejemplo, las páginas visitadas) y 14 meses los datos de usuario, contados desde tu última actividad. Los informes con datos agregados se pueden conservar más tiempo. La duración de las cookies se explica en la [política de cookies](/galetes).",
              "Datos técnicos del alojamiento: los conserva Vercel, según su [política de privacidad](https://vercel.com/legal/privacy-policy). Nosotros no guardamos ninguna copia.",
            ],
          },
          "Después, los datos se pueden mantener bloqueados durante los plazos legales que correspondan.",
        ],
      },
      {
        title: "Tus derechos",
        blocks: [
          `Puedes pedir el acceso a tus datos, rectificarlos, suprimirlos, limitar su tratamiento, oponerte o ejercer el derecho a la portabilidad, en los casos que prevé la ley. Escribe a ${MAIL} y dinos qué derecho quieres ejercer. Solo te pediremos más información si tenemos dudas razonables sobre tu identidad.`,
          "Puedes retirar el consentimiento en cualquier momento, sin que eso afecte al tratamiento anterior. Si has enviado una experiencia, escríbenos y la retiraremos de la web. Para las cookies, usa «Configurar las cookies», en el pie de la página.",
          "Si crees que no hemos tratado bien tus datos, puedes presentar una reclamación ante la [Agencia Española de Protección de Datos](https://www.aepd.es/).",
        ],
      },
      {
        title: "Cambios en esta política",
        blocks: [
          "Si cambiamos los servicios o la manera de tratar los datos, actualizaremos esta página y la fecha. Si el cambio requiere un consentimiento nuevo, te lo pediremos antes.",
        ],
      },
    ],
  },
  cookies: {
    title: "Política de cookies",
    updated: `Última actualización: ${UPDATED.es}`,
    sections: [
      {
        title: "Qué son las cookies",
        blocks: [
          "Las cookies son pequeños archivos que una web guarda en tu dispositivo. También hay tecnologías parecidas, como el almacenamiento local del navegador. En esta página explicamos las que usamos.",
        ],
      },
      {
        title: "Almacenamiento propio",
        blocks: [
          "Estos datos no son cookies. Se guardan en tu navegador para recordar el idioma y tu elección sobre las cookies. No los usamos para seguir tu actividad.",
          {
            head: ["Nombre", "Para qué sirve", "Duración"],
            rows: [
              ["ef-lang", "Recordar el idioma que has elegido", "Hasta que borres los datos del navegador"],
              ["ef-lang-session", "Mantener el idioma mientras navegas", "Hasta que cierres la pestaña"],
              [
                "ef-cookie-consent",
                "Recordar si has aceptado o rechazado las cookies y cuándo lo has hecho",
                "La elección vale 12 meses. Después, te la volvemos a pedir. El dato se mantiene hasta que vuelves a elegir o borras los datos del navegador",
              ],
            ],
          },
        ],
      },
      {
        title: "Cookies de analítica (solo si las aceptas)",
        blocks: [
          "Usamos Google Analytics para saber qué páginas se visitan y cómo se usa la web. Hasta que no lo aceptas, no se carga Google Analytics ni se guardan sus cookies. Los permisos de publicidad están siempre desactivados.",
          {
            head: ["Nombre", "Servicio", "Para qué sirve", "Duración"],
            rows: [
              ["_ga", "Google Analytics", "Distinguir a los visitantes", "Hasta 2 años"],
              ["_ga_ + identificador", "Google Analytics", "Mantener el estado de la sesión", "Hasta 2 años"],
            ],
          },
          "Son las duraciones predeterminadas de Google. Algunos navegadores las acortan. Si rechazas las cookies, o si tu elección ha caducado cuando vuelves a visitar la web, las borramos.",
          "Según Google, Analytics no registra ni guarda las direcciones IP individuales de los usuarios de la Unión Europea. Encontrarás más información en la [página de privacidad de Google Analytics](https://support.google.com/analytics/answer/12017362) y en nuestra [política de privacidad](/privacitat), que también habla de las transferencias internacionales.",
        ],
      },
      {
        title: "Cómo puedes cambiar tu elección",
        blocks: [
          "Puedes aceptar o rechazar las cookies cuando quieras con «Configurar las cookies», en el pie de cualquier página. Si las rechazas después de haberlas aceptado, borramos las cookies de analítica y volvemos a cargar la página. La web funciona igual si las rechazas.",
          "También puedes borrar o bloquear las cookies y el almacenamiento local desde la configuración del navegador.",
        ],
      },
      {
        title: "Páginas externas",
        blocks: [
          "Si abres un enlace a Amazon, App Store, Google Play u otra web, se aplican sus propias políticas.",
        ],
      },
    ],
  },
};

export const legal: Record<Lang, Record<LegalDocId, LegalDoc>> = { ca, es };
