// Genera els PDF «Preguntes de butxaca» i «Preguntes per a la tutoria individual» (ca i es).
// Ús: node scripts/pdf-preguntes.mjs   (necessita Google Chrome; CHROME=ruta si és en un altre lloc)
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "..", "public", "recursos");
const chrome = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const logo = `data:image/png;base64,${readFileSync(path.join(here, "logo-pdf.png")).toString("base64")}`;

const docs = [
  {
    file: "preguntes-de-butxaca", lang: "ca",
    tag: "Recursos per a famílies", foot: "escoladefamilies.cat · Material lliure per a famílies i centres educatius",
    title: "Preguntes de butxaca", sub: "Per saber com treballa l'escola i com hi està el teu fill o filla",
    intro: ["Preguntes per portar a les portes obertes, a una reunió o a la tutoria. No cal fer-les totes alhora: tria les que et semblin més importants."],
    note: "Aquestes preguntes surten del llibre «Famílies que canvien escoles», de Pau Campderrós. Més informació a escoladefamilies.cat/llibre.",
    pages: [
      [
        ["A les portes obertes", null, [
          "Què fa un alumne que acaba la feina abans que els altres? I un que no l'ha entesa?",
          "Què pot decidir un alumne en un dia normal: on seu, què fa quan acaba, com s'organitza el temps?",
          "Em podeu posar un exemple concret de com atenen la diversitat?",
          "Puc veure l'escola un dia normal, mentre hi ha classe?",
        ]],
        ["A la direcció o a l'AFA", null, [
          "«I com ho feu?», cada vegada que et parlin de diversitat, projectes, DUA o innovació.",
          "Tothom farà els mateixos deures i els mateixos exàmens?",
          "Com avalueu? I l'avaluació contínua, com la veurem nosaltres?",
          "A què dedica l'escola les hores de gestió autònoma?",
          "En què consisteix el pla d'acció tutorial? Què es fa a les hores de tutoria?",
          "Quan una proposta sembli massa idealista: quina part es podria provar aquest curs, amb quin grup, i com sabríem si funciona?",
          "Els alumnes tenen entrevistes individuals amb el seu tutor? Cada quant?",
          "La informació sobre cada alumne passa d'un curs a l'altre, o cada setembre es comença de zero?",
          "Què es fa a l'aula amb els alumnes que van més ràpid o més lents i no tenen cap diagnòstic?",
          "Quan dieu que personalitzeu: com s'organitza el temps i com es fa el seguiment de cada alumne?",
          "Quines responsabilitats reals tenen els alumnes a l'escola? Les assemblees i els delegats tenen veu de veritat?",
          "Com es treballa l'educació afectiva i sexual a cada edat?",
          "Com detecteu si un alumne no està bé: si està sol, si té conflictes, si pateix assetjament?",
          "Quines són les prioritats del centre?",
          "Els informes expliquen com evoluciona cada alumne, o només posen notes?",
        ]],
      ],
      [
        ["A la tutoria", null, [
          "En quin punt és el meu fill? Què domina, què li costa, què està aprenent ara?",
          "Si va per davant, quins reptes té quan acaba la feina? Si va per darrere, què es fa abans de passar al tema següent?",
          "Què sap fer ara que no sabia fer a l'inici del trimestre?",
          "Hi ha algun moment a l'aula en què pugui aprofitar el que l'apassiona?",
          "Quan diu que «es porta malament», què se li està proposant?",
          "Si té un PI: quines adaptacions concretes es fan a cada matèria, i com sabrem si funcionen?",
        ]],
        ["A casa, amb el teu fill o filla", "Són preguntes com les que un tutor pot fer en una tutoria individual. Si l'escola encara no en fa, pots començar tu i explicar al tutor el que en descobreixis.", [
          "Què has après avui? (en lloc de «quina nota has tret?»)",
          "Què fas quan acabes una feina abans que els altres? I quan no l'entens?",
          "Què et surt especialment bé? I què et costa més?",
          "Hi ha alguna activitat a l'escola que esperis amb ganes? I alguna que se't faci pesada?",
          "Hi ha algun mestre o alguna persona de l'escola amb qui et sentis còmode per parlar?",
          "Què t'agradaria aprendre aquest curs?",
        ]],
      ],
    ],
  },
  {
    file: "preguntas-de-bolsillo", lang: "es",
    tag: "Recursos para familias", foot: "escoladefamilies.cat · Material libre para familias y centros educativos",
    title: "Preguntas de bolsillo", sub: "Para saber cómo trabaja el colegio y cómo está tu hijo o hija",
    intro: ["Preguntas para llevar a las puertas abiertas, a una reunión o a la tutoría. No hace falta hacerlas todas a la vez: elige las que te parezcan más importantes."],
    note: "Estas preguntas salen del libro «Familias que cambian escuelas», de Pau Campderrós. Más información en escoladefamilies.cat/llibre.",
    pages: [
      [
        ["En las puertas abiertas", null, [
          "¿Qué hace un alumno que termina el trabajo antes que los demás? ¿Y uno que no lo ha entendido?",
          "¿Qué puede decidir un alumno en un día normal: dónde se sienta, qué hace cuando termina, cómo se organiza el tiempo?",
          "¿Me pueden poner un ejemplo concreto de cómo atienden la diversidad?",
          "¿Puedo ver el colegio un día normal, mientras hay clase?",
        ]],
        ["En la dirección o en el AMPA", null, [
          "«¿Y cómo lo hacéis?», cada vez que te hablen de diversidad, proyectos, DUA o innovación.",
          "¿Todos harán los mismos deberes y los mismos exámenes?",
          "¿Cómo evalúan? Y la evaluación continua, ¿cómo la veremos nosotros?",
          "¿A qué dedica el colegio sus horas de libre disposición?",
          "¿En qué consiste el plan de acción tutorial? ¿Qué se hace en las horas de tutoría?",
          "Cuando una propuesta parezca demasiado idealista: ¿qué parte se podría probar este curso, con qué grupo, y cómo sabríamos si funciona?",
          "¿Los alumnos tienen entrevistas individuales con su tutor? ¿Cada cuánto?",
          "¿La información sobre cada alumno pasa de un curso al siguiente, o cada septiembre se empieza de cero?",
          "¿Qué se hace en el aula con los alumnos que van más rápido o más lento y no tienen ningún diagnóstico?",
          "Cuando dicen que personalizan: ¿cómo se organiza el tiempo y cómo se hace el seguimiento de cada alumno?",
          "¿Qué responsabilidades reales tienen los alumnos en el colegio? ¿Las asambleas y los delegados tienen voz de verdad?",
          "¿Cómo se trabaja la educación afectivo-sexual en cada edad?",
          "¿Cómo detectan si un alumno no está bien: si está solo, si tiene conflictos, si sufre acoso?",
          "¿Cuáles son las prioridades del centro?",
          "¿Los boletines explican cómo evoluciona cada alumno, o solo ponen notas?",
        ]],
      ],
      [
        ["En la tutoría", null, [
          "¿En qué punto está mi hijo? ¿Qué domina, qué le cuesta, qué está aprendiendo ahora?",
          "Si va por delante, ¿qué retos tiene cuando termina el trabajo? Si va por detrás, ¿qué se hace antes de pasar al tema siguiente?",
          "¿Qué sabe hacer ahora que no sabía hacer al inicio del trimestre?",
          "¿Hay algún momento en el aula en que pueda aprovechar lo que le apasiona?",
          "Cuando dice que «se porta mal», ¿qué se le está proponiendo?",
          "Si tiene un plan individualizado: ¿qué adaptaciones concretas se hacen en cada materia, y cómo sabremos si funcionan?",
        ]],
        ["En casa, con tu hijo o hija", "Son preguntas como las que un tutor puede hacer en una tutoría individual. Si el colegio todavía no las hace, puedes empezar tú y contarle al tutor lo que descubras.", [
          "¿Qué has aprendido hoy? (en lugar de «¿qué nota has sacado?»)",
          "¿Qué haces cuando terminas un trabajo antes que los demás? ¿Y cuando no lo entiendes?",
          "¿Qué te sale especialmente bien? ¿Y qué te cuesta más?",
          "¿Hay alguna actividad en el colegio que esperes con ganas? ¿Y alguna que se te haga pesada?",
          "¿Hay algún maestro o alguna persona del colegio con quien te sientas cómodo para hablar?",
          "¿Qué te gustaría aprender este curso?",
        ]],
      ],
    ],
  },
  {
    file: "preguntes-tutoria-individual", lang: "ca",
    tag: "Recursos per a mestres", foot: "escoladefamilies.cat · Material lliure per a famílies i centres educatius",
    title: "Preguntes per a la tutoria individual", sub: "Vint-i-cinc preguntes per conèixer millor cada alumne",
    intro: [
      "Serveixen per a una tutoria a soles amb l'alumne i, moltes, també per a una trobada amb la família. No és un interrogatori: tria'n dues o tres, les que obrin conversa, i escolta sense pressa.",
      "<b>Les preguntes sobre casa, les preocupacions i els companys, millor a soles.</b> Si surt res que et preocupi, no prometis guardar el secret i segueix el protocol del centre.",
    ],
    note: "Material d'Escola de Famílies, de Pau Campderrós, mestre. Si el fas servir, explica'ns com ha anat: hola@escoladefamilies.cat.",
    pages: [
      [
        ["Coneixement personal", null, [
          "Com et descriuries amb tres paraules?",
          "Què creus que se't dona especialment bé?",
          "Hi ha alguna cosa que et costi més o que no t'agradi gaire?",
          "Què t'agrada fer quan tens temps lliure?",
          "Hi ha alguna afició o passió que t'entusiasmi?",
        ]],
        ["Hàbits i benestar", null, [
          "Dorms bé a les nits? Et lleves descansat?",
          "Com et sents a l'hora de menjar? Hi ha alguna cosa que no et vagi bé?",
          "Tens alguna responsabilitat a casa que vulguis explicar?",
          "Et sents bé i segur a l'escola? I a casa?",
          "Hi ha alguna cosa que t'estigui preocupant últimament?",
        ]],
        ["Emocions i comunicació", null, [
          "Com ho expresses quan estàs enfadat, trist o content?",
          "Et sents escoltat quan tens un problema?",
          "Hi ha alguna persona de l'escola en qui confiïs especialment?",
          "Quan alguna cosa et surt malament, com reacciones?",
        ]],
      ],
      [
        ["Escola i aprenentatge", null, [
          "Hi ha algun projecte o activitat que esperis amb ganes?",
          "I algun que se't faci pesat o difícil?",
          "Com t'agrada més aprendre: escoltant, experimentant, llegint, en grup…?",
          "Què et fa sentir orgullós quan treballes a l'escola?",
          "Quina valoració fas dels darrers projectes en què has treballat?",
        ]],
        ["Relacions", null, [
          "Tens amics o amigues amb qui et sentis bé?",
          "Hi ha alguna situació amb companys que t'incomodi o t'entristeixi?",
          "Et sents valorat pels mestres i pels altres alumnes?",
        ]],
        ["Mirada cap al futur", null, [
          "Què t'agradaria millorar o aprendre aquest curs?",
          "Què esperes dels teus mestres?",
          "Hi ha alguna cosa que t'agradaria explicar i que encara no t'hàgim preguntat?",
        ]],
      ],
    ],
  },
  {
    file: "preguntas-tutoria-individual", lang: "es",
    tag: "Recursos para docentes", foot: "escoladefamilies.cat · Material libre para familias y centros educativos",
    title: "Preguntas para la tutoría individual", sub: "Veinticinco preguntas para conocer mejor a cada alumno",
    intro: [
      "Sirven para una tutoría a solas con el alumno y, muchas, también para un encuentro con la familia. No es un interrogatorio: elige dos o tres, las que abran conversación, y escucha sin prisa.",
      "<b>Las preguntas sobre casa, las preocupaciones y los compañeros, mejor a solas.</b> Si sale algo que te preocupe, no prometas guardar el secreto y sigue el protocolo del centro.",
    ],
    note: "Material de Escola de Famílies, de Pau Campderrós, maestro. Si lo utilizas, cuéntanos cómo ha ido: hola@escoladefamilies.cat.",
    pages: [
      [
        ["Conocimiento personal", null, [
          "¿Cómo te describirías con tres palabras?",
          "¿Qué crees que se te da especialmente bien?",
          "¿Hay algo que te cueste más o que no te guste mucho?",
          "¿Qué te gusta hacer cuando tienes tiempo libre?",
          "¿Hay alguna afición o pasión que te entusiasme?",
        ]],
        ["Hábitos y bienestar", null, [
          "¿Duermes bien por las noches? ¿Te levantas descansado?",
          "¿Cómo te sientes a la hora de comer? ¿Hay algo que no te vaya bien?",
          "¿Tienes alguna responsabilidad en casa que quieras contar?",
          "¿Te sientes bien y seguro en el colegio? ¿Y en casa?",
          "¿Hay algo que te esté preocupando últimamente?",
        ]],
        ["Emociones y comunicación", null, [
          "¿Cómo lo expresas cuando estás enfadado, triste o contento?",
          "¿Te sientes escuchado cuando tienes un problema?",
          "¿Hay alguna persona del colegio en quien confíes especialmente?",
          "Cuando algo te sale mal, ¿cómo reaccionas?",
        ]],
      ],
      [
        ["Escuela y aprendizaje", null, [
          "¿Hay algún proyecto o actividad que esperes con ganas?",
          "¿Y alguno que se te haga pesado o difícil?",
          "¿Cómo te gusta más aprender: escuchando, experimentando, leyendo, en grupo…?",
          "¿Qué te hace sentir orgulloso cuando trabajas en el colegio?",
          "¿Qué valoración haces de los últimos proyectos en los que has trabajado?",
        ]],
        ["Relaciones", null, [
          "¿Tienes amigos o amigas con quienes te sientas bien?",
          "¿Hay alguna situación con compañeros que te incomode o te entristezca?",
          "¿Te sientes valorado por los maestros y por los demás alumnos?",
        ]],
        ["Mirada hacia el futuro", null, [
          "¿Qué te gustaría mejorar o aprender este curso?",
          "¿Qué esperas de tus maestros?",
          "¿Hay algo que te gustaría contar y que todavía no te hayamos preguntado?",
        ]],
      ],
    ],
  },
];

const css = `@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Calibri,Carlito,Lato,sans-serif;font-size:11.5pt;line-height:1.35;color:#333}
.p{width:210mm;height:297mm;padding:13mm 20mm 0;position:relative;break-after:page;overflow:hidden}.p:last-child{break-after:auto}
header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1px solid #ccc;padding-bottom:3mm;font-size:9.5pt;color:#666}header img{height:9mm}
h1{font-size:23pt;line-height:1.15;color:#1F2A5A;margin:6mm 0 1mm}.sub{color:#6B2FCF;font-size:13.5pt;margin:0 0 4mm}.p>p{margin:0 0 2.5mm}b{color:#1F2A5A}
h2{color:#129AA6;font-size:14.5pt;margin:5mm 0 1.5mm}ul{list-style:none;margin:0;padding:0}li{padding:1.15mm 0 1.15mm 7mm;position:relative}
li:before{content:"";position:absolute;left:0;top:2.2mm;width:3.4mm;height:3.4mm;border:1px solid #8B6FA3;border-radius:.6mm}
.note{margin-top:8mm!important;border-left:3px solid #6B2FCF;background:#F1ECFB;padding:3mm 4mm;font-style:italic;font-size:10.5pt;color:#555}
footer{position:absolute;left:20mm;right:20mm;bottom:10mm;border-top:1px solid #ccc;padding-top:2.5mm;text-align:center;font-size:9.5pt;color:#666}`;

const tmp = mkdtempSync(path.join(tmpdir(), "pdf-preguntes-"));
for (const d of docs) {
  const pages = d.pages.map((secs, i) => `<div class="p"><header><img src="${logo}" alt="Escola de Famílies"><span>${d.tag}</span></header>${
    i === 0 ? `<h1>${d.title}</h1><p class="sub">${d.sub}</p>${d.intro.map((x) => `<p>${x}</p>`).join("")}` : ""}${
    secs.map(([h, lead, qs]) => `<h2>${h}</h2>${lead ? `<p>${lead}</p>` : ""}<ul>${qs.map((q) => `<li>${q}</li>`).join("")}</ul>`).join("")}${
    i === d.pages.length - 1 ? `<p class="note">${d.note}</p>` : ""}<footer>${d.foot}</footer></div>`).join("");
  const html = path.join(tmp, `${d.file}.html`);
  writeFileSync(html, `<!doctype html><html lang="${d.lang}"><meta charset="utf-8"><title>${d.title}</title><style>${css}</style>${pages}</html>`);
  execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--user-data-dir=${path.join(tmp, "perfil")}`, `--print-to-pdf=${path.join(out, `${d.file}.pdf`)}`, pathToFileURL(html).href], { stdio: "ignore" });
  console.log(d.file, d.pages.flat().reduce((n, s) => n + s[2].length, 0), "preguntes");
}
try { rmSync(tmp, { recursive: true, force: true }); } catch {}
