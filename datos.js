/* ==========================================================
   DATOS DE LA WEB — Entreculturas Montesión Cadete A
   Este es el único archivo que hay que tocar para actualizar.
   ========================================================== */

/* =====================================================================
   DATOS — todo lo que hay que tocar para actualizar la web está aquí.
   Para añadir un partido: copia un bloque y cámbialo.
     casa:true  -> jugamos en casa (Montesión aparece a la izquierda)
     gf/gc      -> goles a favor / en contra del Montesión
     goleadores -> [{n:'Nombre', g:goles}]
     porteros   -> [{n:'Nombre', ge:goles encajados}]
   ===================================================================== */

const EQUIPO = "Montesión";

/* Nombres que son la misma persona. Izquierda: como lo escribes a veces.
   Derecha: como quieres que salga en la web. */
const NOMBRES = {
  "Luis": "Luis Magre",
  "Guille": "Guillermo",
  "Jose": "José María"
};
const nombre = n => NOMBRES[n] || n;

const COMPETICIONES = [
  {
    id: "liga",
    nombre: "Liga · División de Honor",
    grupo: "División de Honor",
    /* Clasificación oficial FFIB. nos:true marca al Montesión. Orden de la FFIB mientras no haya puntos. */
    tabla: [
      {eq:"Entreculturas Montesión A", nos:true, j:1, g:1, e:0, p:0, gf:6, gc:2, pts:3},
      {eq:"Racing Club Andratx A",     j:1, g:1, e:0, p:0, gf:5, gc:2, pts:3},
      {eq:"Manacor Fisiomedia FS A",   j:1, g:1, e:0, p:0, gf:4, gc:2, pts:3},
      {eq:"S.E. Alcúdia Futsal B",     j:1, g:1, e:0, p:0, gf:3, gc:2, pts:3},
      {eq:"C.D. Viva Sports",          j:2, g:1, e:0, p:1, gf:4, gc:7, pts:3},
      {eq:"C.D. Son Oliva F.S. A",     j:1, g:0, e:1, p:0, gf:3, gc:3, pts:1},
      {eq:"S.E. Alcúdia Futsal A",     j:1, g:0, e:1, p:0, gf:3, gc:3, pts:1},
      {eq:"Colegio Montesión A",       j:2, g:0, e:0, p:2, gf:3, gc:5, pts:0},
      {eq:"Bar Gost-Sagrat Cor B",     j:1, g:0, e:0, p:1, gf:2, gc:4, pts:0},
      {eq:"Bar Gost-Sagrat Cor A",     j:1, g:0, e:0, p:1, gf:2, gc:5, pts:0}
    ],
    tablaNota: "Clasificación oficial de la FFIB tras la jornada 1. El Viva Sports y el Colegio Montesión A llevan dos partidos: adelantaron su duelo de la jornada 2 al 5 de diciembre (2-1).",
    /* Calendario oficial FFIB. otros = resto de partidos de la jornada (gl/gv = goles; null si no se ha jugado). */
    calendario: [
      {j:1, fecha:"12 dic", rival:"Viva Sports", casa:true, hora:"17:30", campo:"Pab. San Pedro Claver",
       otros:[{l:"Manacor A", v:"Bar Gost-Sagrat Cor B", gl:4, gv:2}, {l:"Alcúdia A", v:"Son Oliva A", gl:3, gv:3}, {l:"Colegio Montesión A", v:"Alcúdia B", gl:2, gv:3}, {l:"Racing Andratx A", v:"Bar Gost-Sagrat Cor A", gl:5, gv:2}]},
      {j:2, fecha:"20 dic", rival:"Son Oliva A", casa:false, hora:"12:40", campo:"Pab. Son Ferragut",
       otros:[{l:"Viva Sports", v:"Colegio Montesión A", gl:2, gv:1}, {l:"Bar Gost-Sagrat Cor A", v:"Bar Gost-Sagrat Cor B", gl:null, gv:null}, {l:"Alcúdia B", v:"Racing Andratx A", gl:null, gv:null}, {l:"Manacor A", v:"Alcúdia A", gl:null, gv:null}]},
      {j:3, fecha:"9 ene", rival:"Colegio Montesión A", casa:true,
       otros:[{l:"Son Oliva A", v:"Manacor A", gl:null, gv:null}, {l:"Alcúdia A", v:"Bar Gost-Sagrat Cor A", gl:null, gv:null}, {l:"Bar Gost-Sagrat Cor B", v:"Alcúdia B", gl:null, gv:null}, {l:"Racing Andratx A", v:"Viva Sports", gl:null, gv:null}]},
      {j:4, fecha:"23 ene", rival:"Manacor A", casa:false,
       otros:[{l:"Bar Gost-Sagrat Cor A", v:"Son Oliva A", gl:null, gv:null}, {l:"Alcúdia B", v:"Alcúdia A", gl:null, gv:null}, {l:"Viva Sports", v:"Bar Gost-Sagrat Cor B", gl:null, gv:null}, {l:"Colegio Montesión A", v:"Racing Andratx A", gl:null, gv:null}]},
      {j:5, fecha:"30 ene", rival:"Racing Andratx A", casa:true,
       otros:[{l:"Manacor A", v:"Bar Gost-Sagrat Cor A", gl:null, gv:null}, {l:"Son Oliva A", v:"Alcúdia B", gl:null, gv:null}, {l:"Alcúdia A", v:"Viva Sports", gl:null, gv:null}, {l:"Bar Gost-Sagrat Cor B", v:"Colegio Montesión A", gl:null, gv:null}]},
      {j:6, fecha:"6 feb", rival:"Bar Gost-Sagrat Cor A", casa:false,
       otros:[{l:"Alcúdia B", v:"Manacor A", gl:null, gv:null}, {l:"Viva Sports", v:"Son Oliva A", gl:null, gv:null}, {l:"Colegio Montesión A", v:"Alcúdia A", gl:null, gv:null}, {l:"Racing Andratx A", v:"Bar Gost-Sagrat Cor B", gl:null, gv:null}]},
      {j:7, fecha:"13 feb", rival:"Bar Gost-Sagrat Cor B", casa:true,
       otros:[{l:"Bar Gost-Sagrat Cor A", v:"Alcúdia B", gl:null, gv:null}, {l:"Manacor A", v:"Viva Sports", gl:null, gv:null}, {l:"Son Oliva A", v:"Colegio Montesión A", gl:null, gv:null}, {l:"Alcúdia A", v:"Racing Andratx A", gl:null, gv:null}]},
      {j:8, fecha:"20 feb", rival:"Alcúdia B", casa:true,
       otros:[{l:"Viva Sports", v:"Bar Gost-Sagrat Cor A", gl:null, gv:null}, {l:"Colegio Montesión A", v:"Manacor A", gl:null, gv:null}, {l:"Racing Andratx A", v:"Son Oliva A", gl:null, gv:null}, {l:"Bar Gost-Sagrat Cor B", v:"Alcúdia A", gl:null, gv:null}]},
      {j:9, fecha:"27 feb", rival:"Alcúdia A", casa:false,
       otros:[{l:"Alcúdia B", v:"Viva Sports", gl:null, gv:null}, {l:"Bar Gost-Sagrat Cor A", v:"Colegio Montesión A", gl:null, gv:null}, {l:"Manacor A", v:"Racing Andratx A", gl:null, gv:null}, {l:"Son Oliva A", v:"Bar Gost-Sagrat Cor B", gl:null, gv:null}]},
      {j:10, fecha:"13 mar", rival:"Viva Sports", casa:false,
       otros:[{l:"Son Oliva A", v:"Alcúdia A", gl:null, gv:null}, {l:"Manacor A", v:"Bar Gost-Sagrat Cor B", gl:null, gv:null}, {l:"Bar Gost-Sagrat Cor A", v:"Racing Andratx A", gl:null, gv:null}, {l:"Alcúdia B", v:"Colegio Montesión A", gl:null, gv:null}]},
      {j:11, fecha:"20 mar", rival:"Son Oliva A", casa:true,
       otros:[{l:"Alcúdia A", v:"Manacor A", gl:null, gv:null}, {l:"Bar Gost-Sagrat Cor B", v:"Bar Gost-Sagrat Cor A", gl:null, gv:null}, {l:"Racing Andratx A", v:"Alcúdia B", gl:null, gv:null}, {l:"Colegio Montesión A", v:"Viva Sports", gl:null, gv:null}]},
      {j:12, fecha:"3 abr", rival:"Colegio Montesión A", casa:false,
       otros:[{l:"Manacor A", v:"Son Oliva A", gl:null, gv:null}, {l:"Bar Gost-Sagrat Cor A", v:"Alcúdia A", gl:null, gv:null}, {l:"Alcúdia B", v:"Bar Gost-Sagrat Cor B", gl:null, gv:null}, {l:"Viva Sports", v:"Racing Andratx A", gl:null, gv:null}]},
      {j:13, fecha:"10 abr", rival:"Manacor A", casa:true,
       otros:[{l:"Son Oliva A", v:"Bar Gost-Sagrat Cor A", gl:null, gv:null}, {l:"Alcúdia A", v:"Alcúdia B", gl:null, gv:null}, {l:"Bar Gost-Sagrat Cor B", v:"Viva Sports", gl:null, gv:null}, {l:"Racing Andratx A", v:"Colegio Montesión A", gl:null, gv:null}]},
      {j:14, fecha:"17 abr", rival:"Racing Andratx A", casa:false,
       otros:[{l:"Bar Gost-Sagrat Cor A", v:"Manacor A", gl:null, gv:null}, {l:"Alcúdia B", v:"Son Oliva A", gl:null, gv:null}, {l:"Viva Sports", v:"Alcúdia A", gl:null, gv:null}, {l:"Colegio Montesión A", v:"Bar Gost-Sagrat Cor B", gl:null, gv:null}]},
      {j:15, fecha:"24 abr", rival:"Bar Gost-Sagrat Cor A", casa:true,
       otros:[{l:"Manacor A", v:"Alcúdia B", gl:null, gv:null}, {l:"Son Oliva A", v:"Viva Sports", gl:null, gv:null}, {l:"Alcúdia A", v:"Colegio Montesión A", gl:null, gv:null}, {l:"Bar Gost-Sagrat Cor B", v:"Racing Andratx A", gl:null, gv:null}]},
      {j:16, fecha:"1 may", rival:"Bar Gost-Sagrat Cor B", casa:false,
       otros:[{l:"Alcúdia B", v:"Bar Gost-Sagrat Cor A", gl:null, gv:null}, {l:"Viva Sports", v:"Manacor A", gl:null, gv:null}, {l:"Colegio Montesión A", v:"Son Oliva A", gl:null, gv:null}, {l:"Racing Andratx A", v:"Alcúdia A", gl:null, gv:null}]},
      {j:17, fecha:"8 may", rival:"Alcúdia B", casa:false,
       otros:[{l:"Bar Gost-Sagrat Cor A", v:"Viva Sports", gl:null, gv:null}, {l:"Manacor A", v:"Colegio Montesión A", gl:null, gv:null}, {l:"Son Oliva A", v:"Racing Andratx A", gl:null, gv:null}, {l:"Alcúdia A", v:"Bar Gost-Sagrat Cor B", gl:null, gv:null}]},
      {j:18, fecha:"22 may", rival:"Alcúdia A", casa:true,
       otros:[{l:"Viva Sports", v:"Alcúdia B", gl:null, gv:null}, {l:"Colegio Montesión A", v:"Bar Gost-Sagrat Cor A", gl:null, gv:null}, {l:"Racing Andratx A", v:"Manacor A", gl:null, gv:null}, {l:"Bar Gost-Sagrat Cor B", v:"Son Oliva A", gl:null, gv:null}]}
    ],
    formato: [
      ["Fechas", "Del 12/12/2026 al 22/05/2027. 18 jornadas: la primera vuelta acaba el 27 de febrero y la segunda empieza el 13 de marzo."],
      ["Formato", "Diez equipos, todos contra todos a doble vuelta."],
      ["División", "División de Honor, como primeros del Grupo F. Confirmado por la FFIB."],
      ["Qué hay en juego", "Los cuatro primeros al acabar la primera vuelta juegan la Copa de la Liga (6 y 7 de marzo). La División de Honor da acceso a la Copa FFIB y al Campeonato de España de clubes."]
    ],
    partidos: [
      {
        jornada: 1,
        fecha: "12 dic 2026",
        rival: "C.D. Viva Sports",
        casa: true,
        estado: "final",
        campo: "Pab. San Pedro Claver",
        gf: 6, gc: 2,
        descanso: "4-0",
        nota: "Estreno en División de Honor con victoria ante el Viva Sports, segundo del Grupo D. José María firmó cuatro goles y una asistencia, y Sebas, dos goles y otra asistencia. Nico alternó portería y pista: dio la asistencia del 5-2 y bajo palos no encajó ninguno; los dos goles del rival los encajó Guillermo. Lluc se retiró lesionado en la primera parte.",
        goles: [
          {m:"1-0", n:"Jose",  a:"Lluc"},
          {m:"2-0", n:"Jose",  a:"Luis"},
          {m:"3-0", n:"Sebas", a:"Jose"},
          {m:"4-0", n:"Jose"},
          {tipo:"rival", m:"4-1", encaja:"Guille"},
          {tipo:"rival", m:"4-2", encaja:"Guille"},
          {m:"5-2", n:"Sebas", a:"Nico"},
          {m:"6-2", n:"Jose"}
        ],
        goleadores: [],
        porteros: [ {n:"Nico", ge:0}, {n:"Guille", ge:2} ]
      }
    ]
  },
  {
    id: "clasificacion",
    nombre: "Fase de clasificación",
    grupo: "Grupo F",
    /* Clasificación oficial FFIB. nos:true marca al Montesión. */
    tabla: [
      {eq:"Entreculturas Montesión A", nos:true, j:8, g:8, e:0, p:0, gf:140, gc:3,  pts:24},
      {eq:"C.F.S Joves d'Inca A",                j:8, g:4, e:0, p:4, gf:37,  gc:39, pts:12},
      {eq:"Sant Joan C.E.",                      j:8, g:4, e:0, p:4, gf:37,  gc:44, pts:12},
      {eq:"C.E. Sagrat Cor F.S. B",              j:8, g:2, e:0, p:6, gf:21,  gc:80, pts:6},
      {eq:"Manacor Fisiomedia FS C",             j:8, g:2, e:0, p:6, gf:19,  gc:88, pts:6}
    ],
    tablaNota: "Clasificación final oficial de la FFIB. El Joves d'Inca A queda segundo por delante del Sant Joan por el golaveraje particular (5-2 y 2-3).",
    /* Calendario oficial FFIB. casa:true = jugamos en casa. descansa:true = jornada libre.
       Cuando se juegue, el partido se añade abajo con jornada:N y el calendario muestra el resultado. */
    /* otros = el resto de partidos de la jornada (gl/gv = goles; null si no se ha jugado)
       descansaEq = equipo que descansa esa jornada */
    calendario: [
      {j:1,  fecha:"26 sep", rival:"Manacor Fisiomedia C", casa:true,  hora:"11:15", campo:"Pab. San Pedro Claver",
       descansaEq:"Joves d'Inca A",
       otros:[{l:"Sagrat Cor B", v:"Sant Joan", gl:1, gv:6}]},
      {j:2,  fecha:"3 oct",  rival:"Sant Joan",            casa:false, hora:"12:00", campo:"P.M. Son Juny",
       descansaEq:"Manacor Fisiomedia C",
       otros:[{l:"Joves d'Inca A", v:"Sagrat Cor B", gl:6, gv:3}]},
      {j:3,  fecha:"10 oct", rival:"Joves d'Inca A",       casa:true, hora:"11:30", campo:"Pab. San Pedro Claver",
       descansaEq:"Sagrat Cor B",
       otros:[{l:"Manacor Fisiomedia C", v:"Sant Joan", gl:3, gv:11}]},
      {j:4,  fecha:"17 oct", rival:"Sagrat Cor B",         casa:false, hora:"18:45", campo:"P.M. Secar de la Real",
       descansaEq:"Sant Joan",
       otros:[{l:"Joves d'Inca A", v:"Manacor Fisiomedia C", gl:13, gv:0}]},
      {j:5,  fecha:"24-25 oct", descansa:true,
       otros:[{l:"Sant Joan", v:"Joves d'Inca A", gl:2, gv:5},
              {l:"Manacor Fisiomedia C", v:"Sagrat Cor B", gl:4, gv:8}]},
      {j:6,  fecha:"1 nov",  rival:"Manacor Fisiomedia C", casa:false, hora:"10:00", campo:"P.M. M. Àngel Nadal",
       descansaEq:"Joves d'Inca A",
       otros:[{l:"Sant Joan", v:"Sagrat Cor B", gl:11, gv:1}]},
      {j:7,  fecha:"7 nov",  rival:"Sant Joan",            casa:true, hora:"10:00", campo:"Pab. San Pedro Claver",
       descansaEq:"Manacor Fisiomedia C",
       otros:[{l:"Sagrat Cor B", v:"Joves d'Inca A", gl:4, gv:3}]},
      {j:8,  fecha:"31 oct", rival:"Joves d'Inca A",       casa:false, nota:"Adelantado del 14 nov",
       descansaEq:"Sagrat Cor B",
       otros:[{l:"Sant Joan", v:"Manacor Fisiomedia C", gl:3, gv:6}]},
      {j:9,  fecha:"17 nov", rival:"Sagrat Cor B",         casa:true, campo:"Pab. San Pedro Claver", nota:"Adelantado del 21 nov",
       descansaEq:"Sant Joan",
       otros:[{l:"Manacor Fisiomedia C", v:"Joves d'Inca A", gl:1, gv:6}]},
      {j:10, fecha:"28 nov", descansa:true,
       otros:[{l:"Joves d'Inca A", v:"Sant Joan", gl:2, gv:3},
              {l:"Sagrat Cor B", v:"Manacor Fisiomedia C", gl:4, gv:5}]}
    ],
    formato: [
      ["Fechas", "Del 26/09/2026 al 28/11/2026"],
      ["Formato", "30 equipos repartidos en 6 grupos de 5, a doble vuelta."],
      ["Qué reparte", "División de Honor (10 equipos): los 6 primeros + los 4 mejores segundos. Preferente (10): los 2 segundos restantes + los 6 terceros + los 2 mejores cuartos. 1.ª Regional: los 4 cuartos restantes + los 6 quintos."]
    ],
    partidos: [
      {
        jornada: 1,
        fecha: "26 sep 2026",
        rival: "Manacor Fisiomedia C",
        casa: true,
        estado: "final",
        campo: "Pab. San Pedro Claver",
        gf: 23, gc: 0,
        descanso: "10-0",
        goles: [
          {m:"1-0",  n:"Álvaro", a:"Sebas"},
          {m:"2-0",  n:"Kiko",   a:"Álvaro"},
          {m:"3-0",  n:"Alonso", a:"", nota:"tras robo"},
          {m:"4-0",  n:"Lluc",   a:"Álvaro"},
          {m:"5-0",  n:"Sebas",  a:"Lluc"},
          {m:"6-0",  n:"Luis",   a:"Sebas"},
          {m:"7-0",  n:"Alonso", a:"Sebas"},
          {m:"8-0",  n:"Alonso", a:"Lluc"},
          {m:"9-0",  n:"Lluc",   a:"", nota:"al rebote"},
          {m:"10-0", n:"Alonso", a:"Álvaro"},
          {m:"11-0", n:"Nico",   a:"Kiko"},
          {m:"12-0", n:"Alonso", a:"Álvaro"},
          {m:"13-0", n:"Alonso", a:"Lluc"},
          {m:"14-0", n:"Lluc",   a:"Alonso"},
          {m:"15-0", n:"Sebas",  a:"", nota:"tras robo"},
          {m:"16-0", n:"Marcos", a:"", nota:"tras robo"},
          {m:"17-0", n:"Nico",   a:"Kiko"},
          {m:"18-0", n:"Nico",   a:"", nota:"al rechace"},
          {m:"19-0", n:"Lluc",   a:"Álvaro"},
          {m:"20-0", n:"Luis",   a:"Lluc"},
          {m:"21-0", n:"Luis",   a:""},
          {m:"22-0", n:"Kiko",   a:"Nico"},
          {m:"23-0", n:"Nico",   a:"Sebas"}
        ],
        goleadores: [],
        porteros: [ {n:"Guille", ge:0}, {n:"Nico", ge:0} ]
      },
      {
        jornada: 2,
        fecha: "3 oct 2026",
        rival: "Sant Joan C.E.",
        casa: false,
        estado: "final",
        campo: "P.M. Son Juny",
        gf: 11, gc: 0,
        descanso: "0-5",
        goles: [
          {m:"0-1",  n:"Jose",   a:"Sebas"},
          {m:"0-2",  n:"Luis",   a:"Jose"},
          {m:"0-3",  n:"Alonso", a:"Jose"},
          {m:"0-4",  n:"Álvaro", a:"Luis"},
          {m:"0-5",  n:"Marcos", a:"Nico", nota:"asistencia desde la portería"},
          {m:"0-6",  n:"Jose",   a:"Sebas", nota:"de saque de centro"},
          {m:"0-7",  n:"Jose",   a:"Sebas"},
          {m:"0-8",  n:"Alonso", a:""},
          {m:"0-9",  n:"Sebas",  a:"Alonso"},
          {m:"0-10", n:"Alonso", a:"Sebas"},
          {m:"0-11", n:"Sebas",  a:""}
        ],
        goleadores: [],
        porteros: [ {n:"Nico", ge:0}, {n:"Guille", ge:0} ]
      },
      {
        jornada: 3,
        fecha: "10 oct 2026",
        rival: "C.F.S Joves d'Inca A",
        casa: true,
        estado: "final",
        campo: "Pab. San Pedro Claver",
        gf: 15, gc: 2,
        descanso: "7-1",
        nota: "Con las bajas de José María, Lluc y Kiko, Nico jugó todo el partido como jugador de campo y Guillermo cubrió la portería de principio a fin. Jaime, que había debutado la semana anterior, firmó su primera asistencia.",
        goles: [
          {m:"1-0",  n:"Sebas"},
          {tipo:"rival", m:"1-1", encaja:"Guille"},
          {m:"2-1",  n:"Nico",   a:"Alonso"},
          {m:"3-1",  n:"Álvaro", a:"Nico"},
          {m:"4-1",  n:"Luis",   a:"Jaime"},
          {m:"5-1",  n:"Sebas",  a:"Álvaro"},
          {m:"6-1",  n:"Sebas",  a:"Nico"},
          {m:"7-1",  n:"Nico",   a:"Alonso"},
          {m:"8-1",  n:"Sebas",  a:"", nota:"al rechace"},
          {m:"9-1",  n:"Marcos", a:"Álvaro"},
          {tipo:"rival", m:"9-2", encaja:"Guille"},
          {m:"10-2", n:"Sebas",  a:"Alonso", nota:"tras un jugadón"},
          {m:"11-2", n:"Alonso", a:"Álvaro"},
          {m:"12-2", n:"Sebas",  a:"Álvaro"},
          {m:"13-2", n:"Luis",   a:"", nota:"escuadrazo al rechace"},
          {m:"14-2", n:"Alonso", a:"", nota:"de churro"},
          {m:"15-2", n:"Sebas"}
        ],
        goleadores: [],
        porteros: [ {n:"Guille", ge:2} ]
      },
      {
        jornada: 4,
        fecha: "17 oct 2026",
        rival: "C.E. Sagrat Cor F.S. B",
        casa: false,
        estado: "final",
        campo: "P.M. Secar de la Real",
        gf: 30, gc: 0,
        descanso: "0-13",
        nota: "Treinta goles y siete jugadores distintos en el marcador. Hat-trick de Jaime en su tercer partido desde la lesión, y siete de Nico.",
        /* Cronología del acta oficial; faltan las asistencias */
        goles: [
          {m:"0-1",  n:"Nico"},
          {m:"0-2",  n:"Álvaro"},
          {m:"0-3",  n:"Nico"},
          {m:"0-4",  n:"Nico"},
          {m:"0-5",  n:"Jaime"},
          {m:"0-6",  n:"Jaime"},
          {m:"0-7",  n:"Jaime"},
          {m:"0-8",  n:"Sebas"},
          {m:"0-9",  n:"Nico"},
          {m:"0-10", n:"Luis"},
          {m:"0-11", n:"Álvaro"},
          {m:"0-12", n:"Nico"},
          {m:"0-13", n:"Nico"},
          {m:"0-14", n:"Alonso"},
          {m:"0-15", n:"Alonso"},
          {m:"0-16", n:"Alonso"},
          {m:"0-17", n:"Sebas"},
          {m:"0-18", n:"Nico"},
          {m:"0-19", n:"Marcos"},
          {m:"0-20", n:"Luis"},
          {m:"0-21", n:"Marcos"},
          {m:"0-22", n:"Luis"},
          {m:"0-23", n:"Luis"},
          {m:"0-24", n:"Alonso"},
          {m:"0-25", n:"Alonso"},
          {m:"0-26", n:"Álvaro"},
          {m:"0-27", n:"Marcos"},
          {m:"0-28", n:"Álvaro"},
          {m:"0-29", n:"Sebas"},
          {m:"0-30", n:"Alonso"}
        ],
        goleadores: [],
        porteros: [ {n:"Guille", ge:0} ]
      },
      {
        jornada: 6,
        fecha: "1 nov 2026",
        rival: "Manacor Fisiomedia FS C",
        casa: false,
        estado: "final",
        campo: "P.M. M. Àngel Nadal",
        gf: 20, gc: 0,
        descanso: "0-11",
        nota: "Veinte goles, nueve goleadores distintos y portería a cero. Guillermo jugó de campo y firmó dos goles y dos asistencias; Alonso, José María y Marcos, tres goles cada uno.",
        goles: [
          {m:"0-1",  n:"Luis",   a:"Sebas"},
          {m:"0-2",  n:"Marcos", a:"Luis"},
          {m:"0-3",  n:"Jose",   a:"Alonso"},
          {m:"0-4",  n:"Alonso", a:"", nota:"jugada individual"},
          {m:"0-5",  n:"Alonso", a:"", nota:"jugada individual"},
          {tipo:"pp", m:"0-6"},
          {m:"0-7",  n:"Marcos", a:"Jaime"},
          {m:"0-8",  n:"Guille", a:"Álvaro"},
          {m:"0-9",  n:"Álvaro", a:"Guille"},
          {m:"0-10", n:"Jose",   a:"Lluc"},
          {m:"0-11", n:"Jaime",  a:"Luis"},
          {tipo:"pp", m:"0-12"},
          {m:"0-13", n:"Sebas",  a:"Guille"},
          {m:"0-14", n:"Alonso", a:"Jose"},
          {m:"0-15", n:"Lluc",   a:"Marcos"},
          {m:"0-16", n:"Guille", a:"Sebas"},
          {m:"0-17", n:"Sebas",  a:"Alonso"},
          {m:"0-18", n:"Jose",   a:"Lluc"},
          {m:"0-19", n:"Luis",   a:"Lluc"},
          {m:"0-20", n:"Marcos", a:"Alonso"}
        ],
        goleadores: [],
        porteros: [ {n:"Nico", ge:0} ]
      },
      {
        jornada: 7,
        fecha: "7 nov 2026",
        rival: "Sant Joan C.E.",
        casa: true,
        estado: "final",
        campo: "Pab. San Pedro Claver",
        gf: 15, gc: 1,
        descanso: "6-1",
        nota: "Susto de salida: el Sant Joan se adelantó 0-1 y fue el primer partido oficial en que nos tocó remontar. Respuesta inmediata y quince goles seguidos. Lluc repartió cuatro asistencias, José María firmó tres goles y Jaime, Alonso, Marcos y Sebas, dos cada uno.",
        goles: [
          {tipo:"rival", m:"0-1", encaja:"Nico"},
          {m:"1-1",  n:"Jaime",  a:"Alonso"},
          {m:"2-1",  n:"Alonso", a:"Álvaro"},
          {m:"3-1",  n:"Álvaro", a:"Lluc"},
          {m:"4-1",  n:"Marcos", a:"Lluc"},
          {m:"5-1",  n:"Jaime",  a:"", nota:"al rebote"},
          {m:"6-1",  n:"Marcos", a:"Lluc"},
          {m:"7-1",  n:"Jose",   a:"Nico"},
          {m:"8-1",  n:"Sebas",  a:"Jose"},
          {m:"9-1",  n:"Luis",   a:"Alonso"},
          {tipo:"pp", m:"10-1"},
          {m:"11-1", n:"Jose",   a:"Luis"},
          {m:"12-1", n:"Sebas",  a:"Nico"},
          {m:"13-1", n:"Nico",   a:"Jaime"},
          {m:"14-1", n:"Alonso", a:"", nota:"jugada individual"},
          {m:"15-1", n:"Jose",   a:"Lluc"}
        ],
        goleadores: [],
        porteros: [ {n:"Nico", ge:1}, {n:"Guille", ge:0} ]
      },
      {
        jornada: 8,
        fecha: "31 oct 2026",
        rival: "C.F.S Joves d'Inca A",
        casa: false,
        estado: "final",
        gf: 11, gc: 0,
        descanso: "0-6",
        nota: "Partido de la jornada 8, adelantado del 14 de noviembre. Once goles y portería a cero: Nico la primera parte y Guillermo la segunda. Marcos firmó cuatro goles.",
        goles: [
          {m:"0-1", n:"Marcos", a:"Álvaro"},
          {m:"0-2", n:"Marcos", a:"", nota:"tras robo"},
          {m:"0-3", n:"Jose",   a:"", nota:"de penalti"},
          {m:"0-4", n:"Álvaro", a:"", nota:"tras robo"},
          {m:"0-5", n:"Alonso", a:"Luis"},
          {m:"0-6", n:"Marcos", a:"", nota:"tras robo"},
          {m:"0-8", n:"Sebas",  a:"", nota:"tras recuperación"},
          {m:"0-9", n:"Jose",   a:"Luis"},
          {m:"0-10",n:"Jose",   a:"Álvaro"},
          {m:"0-11",n:"Marcos", a:"Alonso"}
        ],
        goleadores: [],
        porteros: [ {n:"Nico", ge:0}, {n:"Guille", ge:0} ]
      },
      {
        jornada: 9,
        fecha: "17 nov 2026",
        rival: "C.E. Sagrat Cor F.S. B",
        casa: true,
        estado: "final",
        campo: "Pab. San Pedro Claver",
        gf: 15, gc: 0,
        descanso: "10-0",
        nota: "Jornada 9 adelantada al martes 17. Quince goles, portería a cero de Guillermo con un paradón incluido y la segunda parte acortada. Noche de Alonso: nueve goles y tres asistencias. Cerramos la fase con ocho de ocho, 140 goles a favor y 3 en contra.",
        goles: [
          {m:"1-0",  n:"Alonso", a:"Álvaro"},
          {m:"2-0",  n:"Alonso", a:"", nota:"jugada individual"},
          {m:"3-0",  n:"Alonso", a:"Marcos"},
          {m:"4-0",  n:"Nico",   a:"Luis"},
          {tipo:"pp", m:"5-0"},
          {tipo:"parada", n:"Guille", nota:"paradón"},
          {m:"6-0",  n:"Luis",   a:"Alonso"},
          {m:"7-0",  n:"Alonso", a:"", nota:"al rechace"},
          {m:"8-0",  n:"Alonso", a:"Luis"},
          {m:"9-0",  n:"Alonso", a:"Marcos"},
          {m:"10-0", n:"Álvaro", a:"Alonso"},
          {m:"11-0", n:"Alonso", a:"Nico"},
          {m:"12-0", n:"Alonso", a:"Jaime"},
          {m:"13-0", n:"Alonso", a:"", nota:"tras recuperación"},
          {m:"14-0", n:"Nico",   a:"Alonso"},
          {m:"15-0", n:"Luis",   a:"", nota:"jugada individual"}
        ],
        goleadores: [],
        porteros: [ {n:"Guille", ge:0} ]
      }
    ]
  },
  {
    id: "copa",
    nombre: "Copa de la Liga",
    formato: [
      ["Fechas", "6 y 7 de marzo de 2027. En 1.ª Regional, 27 y 28 de marzo."],
      ["Formato", "Una copa por división, con los 4 primeros clasificados al acabar la primera vuelta. Semifinales 1.º–4.º y 2.º–3.º el sábado; final el domingo."],
      ["Sede", "Siempre en la pista del equipo mejor clasificado en la liga regular."]
    ],
    partidos: []
  },
  {
    id: "copa-ffib",
    nombre: "Copa FFIB · Campeonato de Mallorca",
    formato: [
      ["Fechas", "29 y 30 de mayo de 2027 (División de Honor y Preferente). 1.ª Regional, el 12 de junio."],
      ["Formato", "20 equipos repartidos en 5 cuadros de 4."]
    ],
    partidos: []
  },
  {
    id: "espana",
    nombre: "Campeonato de España de clubes",
    formato: [
      ["Fechas", "Del 4 al 6 de junio de 2027"],
      ["Formato", "Solo para los equipos de División de Honor. Hay que ganárselo."]
    ],
    partidos: []
  },
  {
    id: "amistosos",
    nombre: "Amistosos",
    plegado: true,                 // true = llega plegado, se abre al tocarlo
    formato: [
      ["Fechas", "Septiembre de 2026"],
      ["Formato", "Partidos de pretemporada, sin clasificación."]
    ],
    partidos: [
      {
        fecha: "5 sep 2026",
        rival: "Son Oliva Juvenil",
        casa: true,
        gf: 12, gc: 1,
        descanso: "4-0",                  // marcador al descanso

        goleadores: [
          {n:"José María", g:4},
          {n:"Nico", g:3},
          {n:"Álvaro", g:3},
          {n:"Luis", g:1},
          {n:"Sebas", g:1}
        ],
        porteros: [ {n:"Guille", ge:1}, {n:"Nico", ge:0} ]
      },
      {
        fecha: "6 sep 2026",
        rival: "Juan de Ávila Senior Regional",
        casa: false,
        gf: 13, gc: 1,
        descanso: "1-3",                  // marcador al descanso

        goleadores: [
          {n:"José María", g:3},
          {n:"Kiko", g:2},
          {n:"Nico", g:2},
          {n:"Alonso", g:2},
          {n:"Marcos", g:1},
          {n:"Sebas", g:1},
          {n:"Álvaro", g:1},
          {n:"Luis Magre", g:1}
        ],
        porteros: [ {n:"Nico", ge:1}, {n:"Guille", ge:0} ]
      }
,
      {
        fecha: "11 sep 2026",
        rival: "Son Ferrer",
        casa: false,
        estado: "final",               // "descanso" | "jugando" | "final"
        campo: "Pabellón de Son Ferrer",
        gf: 7, gc: 1,
        descanso: "0-3",               // marcador al descanso, tal como se lee en la web

        /* Cronología. Gol nuestro: {m, n, a, nota}. Del rival: {tipo:"rival", m, encaja}.
           Parada: {tipo:"parada", n, penalti:true, nota}. nota "de falta" cuenta en el ranking. */
        goles: [
          {m:"0-1", n:"Jose", a:"", nota:"de falta"},
          {m:"0-2", n:"Jose", a:"Sebas"},
          {m:"0-3", n:"Sebas", a:"Marcos"},
          {m:"0-4", n:"Jose", a:"Marcos"},
          {tipo:"rival", m:"1-4", encaja:"Guille"},
          {m:"1-5", n:"Kiko", a:"Alonso"},
          {m:"1-6", n:"Luis Magre", a:"Jose"},
          {tipo:"parada", n:"Guille", penalti:true, nota:"que no era"},
          {m:"1-7", n:"Lluc", a:"", nota:"de falta"}
        ],
        goleadores: [],
        porteros: [ {n:"Guille", ge:1}, {n:"Nico", ge:0} ]
      }
,
      {
        fecha: "19 sep 2026",
        rival: "Montesión Juvenil B",
        casa: true,
        estado: "final",
        gf: 10, gc: 2,
        descanso: "5-2",
        goles: [
          {m:"1-0", n:"Sebas", a:"", nota:"tras robo"},
          {tipo:"rival", m:"1-1", encaja:"Nico"},
          {m:"2-1", n:"Sebas", a:"Marcos"},
          {tipo:"rival", m:"2-2", encaja:"Guille"},
          {m:"3-2", n:"Sebas", a:"", nota:"tras robo"},
          {m:"4-2", n:"Sebas", a:"Alonso"},
          {m:"5-2", n:"Álvaro", a:"Nico"},
          {m:"6-2", n:"Alonso", a:"Sebas"},
          {m:"7-2", n:"Sebas", a:"", nota:"tras robo"},
          {m:"8-2", n:"Nico", a:"", nota:"tras robo"},
          {m:"9-2", n:"Marcos", a:""},
          {m:"10-2", n:"Kiko", a:"Alonso"}
        ],
        goleadores: [],
        porteros: [ {n:"Nico", ge:1}, {n:"Guille", ge:1} ]
      }
    ]
  }
];

/* Resumen que abre la web. Deja titulo en "" para ocultarlo entero. */
const SUMARIO = {
  titulo: "La pretemporada",
  en: "amistosos",   // dentro de qué bloque aparece; "" = sección propia arriba
  datos: [
    ["4-0-0", "ganados-empatados-perdidos"],
    ["42", "goles a favor"],
    ["5", "goles en contra"],
    ["10", "de José María"]
  ],
  texto: [
    "Cuatro amistosos y cuatro victorias para abrir el curso: 12-1 al Son Oliva juvenil, 13-1 al Juan de Ávila senior regional, 7-1 al Son Ferrer y 10-2 al Juvenil B de casa. Cuarenta y dos goles a favor y cinco en contra, con el marcador siempre por delante en los cuatro descansos.",
    "El patrón se repite: el equipo sale serio y remata en la segunda mitad. Quince goles antes del descanso por veintisiete después. Arriba, José María manda con diez y Sebas aparece cuando se aprieta, con ocho y una exhibición de cinco contra el Juvenil B, tres de ellos robando la cartera al contrario. Desde atrás llegan las incorporaciones poderosas de Álvaro y Kiko, cinco y cuatro goles a base de sumarse con todo en cuanto el equipo roba y corre. Marcos y Alonso reparten tres asistencias cada uno, y la portería se turna sin despeinarse entre Guillermo y Nico, que alterna los minutos bajo palos con el puesto de pívot y se ha ido a seis goles como jugador de campo.",
    "Quedan cosas por ver. Jaime todavía no ha podido debutar por lesión y se le espera para cuando arranque lo serio. Lluc solo ha podido jugar uno de los cuatro y aun así se marchó con un gol de falta directa en la mochila. Y hay que apuntar el debut prometedor de Luis Magre, que ya lleva tres goles en sus primeros partidos de azul.",
    "Y en el banquillo, José empieza la temporada con mucha confianza, pese a que Chicho pida su dimisión cada dos por tres desde la grada."
  ]
};

/* Próximos partidos. Uno por competición o varios; se pintan en su bloque.
   Deja vacío lo que no sepas todavía. */
const PROXIMOS = [
  {
    competicion: "liga",
    rival: "C.D. Son Oliva F.S. A",
    jornada: "Jornada 2",
    fecha: "Domingo 20 de diciembre de 2026",
    convocatoria: "",
    hora: "12:40",
    campo: "Pab. Son Ferragut · Fuera",
    mapa: "https://www.google.com/maps/search/?api=1&query=Pabellon+Son+Ferragut+Palma",
    /* En la fase de clasificación. etiqueta = texto bajo el puesto */
    clasificacion: { puesto:2, etiqueta:"del Grupo A", pj:8, pts:21, gf:64, gc:11 },
    balance: "Fase: 7 victorias y 1 derrota. Liga: 1 empate.",
    /* Su último partido, del acta de la FFIB */
    ultimo: {
      texto: "Alcúdia A 3 – 3 Son Oliva A",
      detalle: "Liga J1 · 12 dic · fuera",
      goles: [ {n:"Josep Andreu Millán", d:2, g:3, min:"24', 39' y 47'"} ]
    },
    ultimos: [
      "Liga J1 · Alcúdia A 3 – 3 Son Oliva A",
      "J10 · Son Oliva A 5 – 3 Racing Andratx A",
      "J9 · Calvià 1 – 11 Son Oliva A",
      "J8 · Son Oliva A 17 – 0 Colegio Montesión B",
      "J7 · Son Oliva A 3 – 1 Bar Gost-Sagrat Cor A",
      "J5 · Racing Andratx A 3 – 0 Son Oliva A",
      "J4 · Son Oliva A 12 – 2 Calvià",
      "J3 · Colegio Montesión B 0 – 13 Son Oliva A",
      "J2 · Bar Gost-Sagrat Cor A 1 – 3 Son Oliva A"
    ],
    /* Goles por tramos de 15 minutos (partidos de 2 x 30), de las actas de sus 9 partidos oficiales */
    tramos: {
      etiquetas: ["0-15'", "15-30'", "30-45'", "45-60'"],
      favor:  [17, 14, 17, 19],
      contra: [3, 5, 2, 4],
      nota: "Cuenta de las actas de la FFIB de sus nueve partidos oficiales: los ocho de la fase y el primero de liga. El minuto 15 entra en el primer tramo, el 30 en el segundo y el 45 en el tercero. Incluye tres goles en propia puerta a su favor."
    },
    goleadores: [
      {n:"Aarón Pérez",         d:10, g:11},
      {n:"Ion Jerónimo",        d:99, g:11},
      {n:"Josep Andreu Millán", d:2,  g:8},
      {n:"Thiago Vargas",       d:8,  g:7},
      {n:"Gabriel Pérez",       d:11, g:7},
      {n:"Marc Muntaner",       d:6,  g:6},
      {n:"Luiggi Moreno",       d:7,  g:5},
      {n:"Óscar Aguilera",      d:94, g:4},
      {n:"Luis Mohamed Diéguez",d:14, g:3},
      {n:"Erick Navarro",       d:88, g:2}
    ],
    nota: "Segundo del Grupo A con 21 puntos, los mismos que el Racing Andratx A, que fue primero por desempate. Encajaron solo 11 goles en los ocho partidos de la fase y su única derrota fue el 3-0 en Andratx. Han empezado la liga con un 3-3 en la pista del Alcúdia A, con los tres goles de Josep Andreu Millán. Reparten mucho el gol: diez jugadores distintos han marcado, con Aarón Pérez e Ion Jerónimo a la cabeza."
  },
  {
    competicion: "amistosos",
    rival: "Montesión Juvenil B",
    jornada: "Amistoso",
    fecha: "Sábado 19 de septiembre de 2026",
    convocatoria: "",
    hora: "",
    campo: "",
    clasificacion: null,
    ultimos: [],
    goleadores: [],
    nota: "Derbi de casa contra el Juvenil B del club."
  },
  {
    competicion: "liga",
    rival: "C.D. Viva Sports",
    jornada: "Jornada 1",
    fecha: "Sábado 12 de diciembre de 2026",
    convocatoria: "",
    hora: "17:30",
    campo: "Pab. San Pedro Claver · Casa",
    mapa: "https://www.google.com/maps/search/?api=1&query=Pabellon+San+Pedro+Claver+Colegio+Montesion+Palma",
    /* En la fase de clasificación. etiqueta = texto bajo el puesto */
    clasificacion: { puesto:2, etiqueta:"del Grupo D", pj:8, pts:19, gf:76, gc:19 },
    balance: "6 victorias, 1 empate y 1 derrota",
    /* Su último partido, del acta de la FFIB */
    ultimo: {
      texto: "Viva Sports 4 – 4 Alcúdia A",
      detalle: "J10 · 29 nov · en casa, contra el primero del grupo",
      goles: [ {n:"Andreu Béjar", d:17, g:2, min:"6' y 60'"}, {n:"Jordi Luque", d:21, g:2, min:"27' y 55'"} ]
    },
    ultimos: [
      "J10 · Viva Sports 4 – 4 Alcúdia A",
      "J9 · Son Ferrer 1 – 4 Viva Sports",
      "J8 · Viva Sports 22 – 0 Joves d'Inca B",
      "J7 · Manacor B 2 – 12 Viva Sports",
      "J3 · Joves d'Inca B 1 – 13 Viva Sports (6 nov)",
      "J4 · Viva Sports 5 – 3 Son Ferrer (29 oct)",
      "J5 · Alcúdia A 5 – 3 Viva Sports",
      "J2 · Viva Sports 13 – 3 Manacor B"
    ],
    /* Goles por tramos de 15 minutos (partidos de 2 x 30), de las actas de sus 8 partidos de la fase */
    tramos: {
      etiquetas: ["0-15'", "15-30'", "30-45'", "45-60'"],
      favor:  [15, 18, 21, 22],
      contra: [6, 4, 3, 6],
      nota: "Cuenta de las actas de la FFIB de sus ocho partidos de la fase. El minuto 15 entra en el primer tramo, el 30 en el segundo y el 45 en el tercero. Incluye un gol en propia puerta a su favor."
    },
    goleadores: [
      {n:"Santiago Verger",   d:9,  g:13},
      {n:"Gerard Monserrat",  d:7,  g:11},
      {n:"Carlos Galera",     d:10, g:8},
      {n:"Andreu Béjar",      d:17, g:8},
      {n:"Jordi Luque",       d:21, g:7},
      {n:"Samuel Peralta",    d:22, g:5},
      {n:"Andreu Peris",      d:19, g:5},
      {n:"Martí Cózar",       d:11, g:4},
      {n:"Damià Estelrich",   d:18, g:3},
      {n:"Marc Bensted",      d:15, g:3},
      {n:"Pau Villalonga",    d:8,  g:3},
      {n:"Andriy Petrushchak",d:24, g:2},
      {n:"Martí Cladera",     d:5,  g:1},
      {n:"Álvaro Arellano",   d:99, g:1},
      {n:"Marc Steinegger",   d:20, g:1}
    ],
    nota: "Segundo del Grupo D por detrás del Alcúdia A y uno de los cuatro mejores segundos de la fase. Tienen el gol muy repartido: quince jugadores distintos han marcado, con Verger y Monserrat como referencias. Solo se les escapó el Alcúdia A: 5-3 fuera y 4-4 en casa. El cadete del Viva Sports acabó tercero en División de Honor la temporada pasada. Visten de naranja y azul marino."
  }
];

/* Fotos de portada: en cada visita se elige una al azar.
   pos = qué parte de la foto se ve cuando se recorta (horizontal vertical). */
const PORTADA = [
  {src:"foto-equipo-porteria.jpg", pos:"50% 45%", alt:"El Cadete A y el cuerpo técnico tras el 6-2 al Viva Sports"},
  {src:"foto-huddle.jpg",    pos:"52% 32%", alt:"Charla del entrenador antes de saltar a la pista"},
  {src:"foto-aficion.jpg",     pos:"50% 38%", alt:"La afición del Montesión en la grada"},
  {src:"foto-equipo-portico.jpg",   pos:"50% 42%", alt:"Foto de equipo con el cuerpo técnico"},
  {src:"foto-equipo-pista.jpg", pos:"50% 46%", alt:"El Cadete A posando en la portería"},
  {src:"foto-vestuario.jpg", pos:"50% 34%", alt:"Últimos minutos en el vestuario"},
  {src:"foto-tunel.jpg",     pos:"48% 40%", alt:"Camino de la pista"},
  {src:"foto-equipo-azul.jpg",   pos:"50% 40%", alt:"El Cadete A antes del partido"}
];

const FOTOS = [
  {src:"foto-equipo-porteria.jpg", pie:"Estreno en División de Honor: 6-2 al Viva Sports"},
  {src:"foto-equipo-pista.jpg", pie:"El Cadete A al completo, temporada 26/27"},
  {src:"foto-aficion.jpg",   pie:"La afición del Montesión en la grada"},
  {src:"foto-equipo-azul.jpg", pie:"El Cadete A antes del partido"},
  {src:"foto-equipo-portico.jpg", pie:"Foto de equipo con el cuerpo técnico"},
  {src:"foto-vestuario.jpg", pie:"Últimos minutos en el vestuario"},
  {src:"foto-tunel.jpg",   pie:"Camino de la pista"}
];

/* ==========================================================
   TOP GOLEADORES DE LA COMPETICIÓN (datos oficiales FFIB)
   nos:true = jugador del Montesión (sale en negrita)
   d = dorsal. Déjalo fuera si no se sabe.
   ========================================================== */
const TOP_GOLEADORES = {
  titulo: "Top 20 goleadores",
  /* Una lista por competición. Sale primero la que pone porDefecto; id = id de COMPETICIONES. */
  porDefecto: "liga",
  listas: [
  {
  id: "liga",
  ambito: "Liga · División de Honor, tras la jornada 1 completa. Incluye el Viva Sports – Colegio Montesión A de la jornada 2, adelantado al 5 de diciembre.",
  cuantos: 20,
  nota: "Datos oficiales de la FFIB.",
  lista: [
    {n:"José María Bauzá de Mirabó", eq:"Entreculturas Montesión A", g:4, nos:true},
    {n:"Josep Andreu Millán",        eq:"C.D. Son Oliva F.S. A",     g:3},
    {n:"Santiago Verger",            eq:"C.D. Viva Sports",          g:3},
    {n:"Sebastián Calvo",            eq:"Entreculturas Montesión A", g:2, d:8, nos:true},
    {n:"Marc Pascual",               eq:"Manacor Fisiomedia FS A",   g:2},
    {n:"Gabriel Nieto",              eq:"Racing Club Andratx A",     g:2},
    {n:"Ignacio Cabezas",            eq:"Racing Club Andratx A",     g:2},
    {n:"Lucas González",             eq:"Racing Club Andratx A",     g:1},
    {n:"Oliver Pérez",               eq:"Bar Gost-Sagrat Cor A",     g:1},
    {n:"Miguel Ángel Ruesgas",       eq:"Bar Gost-Sagrat Cor A",     g:1},
    {n:"Aitor Tejero",               eq:"S.E. Alcúdia Futsal A",     g:1},
    {n:"Elian Simoes",               eq:"S.E. Alcúdia Futsal B",     g:1},
    {n:"London Webb",                eq:"Bar Gost-Sagrat Cor B",     g:1},
    {n:"Joan Pere Martín",           eq:"S.E. Alcúdia Futsal B",     g:1},
    {n:"Marcos Wildemauwe",          eq:"Manacor Fisiomedia FS A",   g:1},
    {n:"Álvaro Cuello",              eq:"Bar Gost-Sagrat Cor B",     g:1},
    {n:"Adrián Cabra",               eq:"S.E. Alcúdia Futsal A",     g:1},
    {n:"Bartomeu Amengual",          eq:"S.E. Alcúdia Futsal B",     g:1},
    {n:"Daniel García",              eq:"S.E. Alcúdia Futsal A",     g:1},
    {n:"Javier Francia",             eq:"Manacor Fisiomedia FS A",   g:1},
    {n:"Antonio Gutiérrez",          eq:"Colegio Montesión A",       g:1},
    {n:"Marcos Oleaga",              eq:"Colegio Montesión A",       g:1},
    {n:"Andreu Béjar",               eq:"C.D. Viva Sports",          g:1},
    {n:"Jaume Pol",                  eq:"Colegio Montesión A",       g:1}
  ]
  },
  {
  id: "clasificacion",
  ambito: "Fase de clasificación cadete futsal, todos los grupos. Final.",
  cuantos: 27,
  nota: "Datos finales de la FFIB. Hay ocho jugadores empatados a 11 goles en el puesto 20 y salen todos. A Javier Francia se le suman los goles con el Manacor A (15, Grupo C) y el Manacor B (8, Grupo D).",
  lista: [
    {n:"Alonso Bestard",          eq:"Entreculturas Montesión A", gr:"Grupo F", g:32, d:10, nos:true},
    {n:"Fausto García",           eq:"S.E. Alcúdia Futsal A",     gr:"Grupo D", g:29, d:14},
    {n:"Daniel García",           eq:"S.E. Alcúdia Futsal A",     gr:"Grupo D", g:23, d:15},
    {n:"Javier Francia",          eq:"Manacor Fisiomedia FS A y B", gr:"Grupos C y D", g:23},
    {n:"Joan Pere Martín",        eq:"S.E. Alcúdia Futsal B",     gr:"Grupo C", g:22, d:8},
    {n:"Sebastián Calvo",         eq:"Entreculturas Montesión A", gr:"Grupo F", g:19, d:8,  nos:true},
    {n:"Adrián Cabra",            eq:"S.E. Alcúdia Futsal A",     gr:"Grupo D", g:17, d:10},
    {n:"Nicolás Forner",          eq:"Entreculturas Montesión A", gr:"Grupo F", g:16, d:1,  nos:true},
    {n:"Luis Magre",              eq:"Entreculturas Montesión A", gr:"Grupo F", g:15, d:21, nos:true},
    {n:"Marcos Pérez",            eq:"Entreculturas Montesión A", gr:"Grupo F", g:15, d:3,  nos:true},
    {n:"Antonio C. Junior Alves", eq:"F.S. Atlètic Mercadal",     gr:"Grupo B", g:15, d:99},
    {n:"Tomeu Isaac Tortella",    eq:"S.E. Alcúdia Futsal B",     gr:"Grupo C", g:15, d:5},
    {n:"José María Bauzá de Mirabó", eq:"Entreculturas Montesión A", gr:"Grupo F", g:13, nos:true},
    {n:"Santiago Verger",         eq:"C.D. Viva Sports",          gr:"Grupo D", g:13},
    {n:"Aitor Tejero",            eq:"S.E. Alcúdia Futsal A",     gr:"Grupo D", g:13},
    {n:"Lucas González",          eq:"Racing Club Andratx A",     gr:"Grupo A", g:12},
    {n:"Bartomeu Amengual",       eq:"S.E. Alcúdia Futsal B",     gr:"Grupo C", g:12},
    {n:"Mauri Ríos",              eq:"Son Ferrer Atlètic",        gr:"Grupo D", g:12, d:8},
    {n:"Carlos González",         eq:"Entreculturas Montesión B", gr:"Grupo E", g:12},
    {n:"Álvaro Giménez",          eq:"Entreculturas Montesión A", gr:"Grupo F", g:11, d:4,  nos:true},
    {n:"Xavier Vallés",           eq:"C.F.S Joves d'Inca A",      gr:"Grupo F", g:11, d:9},
    {n:"Ion Jerónimo",            eq:"C.D. Son Oliva F.S. A",     gr:"Grupo A", g:11, d:99},
    {n:"Aarón Pérez",             eq:"C.D. Son Oliva F.S. A",     gr:"Grupo A", g:11},
    {n:"José Cabello",            eq:"C.S.E. Juan de Ávila A",    gr:"Grupo C", g:11},
    {n:"David Amaya",             eq:"C.S.E. Juan de Ávila A",    gr:"Grupo C", g:11},
    {n:"Gerard Monserrat",        eq:"C.D. Viva Sports",          gr:"Grupo D", g:11},
    {n:"Álvaro Cuello",           eq:"Bar Gost-Sagrat Cor B",     gr:"Grupo E", g:11},
    {n:"Raúl Pérez",              eq:"Bar Gost-Sagrat Cor B",     gr:"Grupo E", g:11}
  ]
  }
  ]
};

/* ==========================================================
   PANORAMA DE LA FASE — cómo va el resto de grupos
   en = sección donde aparece. Deja titulo en "" para ocultarlo.
   ========================================================== */
const PANORAMA = {
  en: "clasificacion",
  titulo: "Cómo queda la fase y a qué división va cada uno",
  mejoresSegundos: 4,
  leyendaFuera: "A Preferente",
  notaTabla: "Clasificación final de la FFIB. Los cuatro mejores segundos se deciden por puntos (todos han jugado ocho partidos) y el corte está claro: 21, 21, 19 y 18 frente a 15 y 12, así que no hace falta desempate.",
  equipos: [
    {g:"A", pos:1, eq:"Racing Club Andratx A",     pj:8, gf:53, gc:9,   pts:21},
    {g:"A", pos:2, eq:"C.D. Son Oliva F.S. A",     pj:8, gf:64, gc:11,  pts:21},
    {g:"B", pos:1, eq:"Colegio Montesión A",       pj:8, gf:40, gc:13,  pts:24},
    {g:"B", pos:2, eq:"C.E. Sagrat Cor F.S. A",    pj:8, gf:28, gc:18,  pts:15},
    {g:"C", pos:1, eq:"Manacor Fisiomedia FS A",   pj:8, gf:55, gc:8,   pts:21},
    {g:"C", pos:2, eq:"S.E. Alcúdia Futsal B",     pj:8, gf:75, gc:13,  pts:21},
    {g:"D", pos:1, eq:"S.E. Alcúdia Futsal A",     pj:8, gf:110,gc:16,  pts:22},
    {g:"D", pos:2, eq:"C.D. Viva Sports",          pj:8, gf:76, gc:19,  pts:19},
    {g:"E", pos:1, eq:"Bar Gost-Sagrat Cor B",     pj:8, gf:49, gc:5,   pts:24},
    {g:"E", pos:2, eq:"Entreculturas Montesión B", pj:8, gf:44, gc:19,  pts:18, nos:true},
    {g:"F", pos:1, eq:"Entreculturas Montesión A", pj:8, gf:140,gc:3,   pts:24, nos:true},
    {g:"F", pos:2, eq:"C.F.S Joves d'Inca A",      pj:8, gf:37, gc:39,  pts:12}
  ],
  /* Reparto a priori según el reglamento de la fase. Pendiente de la publicación oficial de la FFIB. */
  reparto: [
    {div:"División de Honor", n:10, eq:[
      "Racing Club Andratx A (1.º A)", "Colegio Montesión A (1.º B)", "Manacor Fisiomedia FS A (1.º C)",
      "S.E. Alcúdia Futsal A (1.º D)", "Bar Gost-Sagrat Cor B (1.º E)", "<b>Entreculturas Montesión A (1.º F)</b>",
      "S.E. Alcúdia Futsal B (2.º C, 21 pts)", "C.D. Son Oliva F.S. A (2.º A, 21 pts)",
      "C.D. Viva Sports (2.º D, 19 pts)", "Bar Gost-Sagrat Cor A (3.º A)"]},
    {div:"Preferente", n:10, eq:[
      "<b>Entreculturas Montesión B (2.º E, 18 pts)</b>",
      "C.E. Sagrat Cor F.S. A (2.º B, 15 pts)", "C.F.S Joves d'Inca A (2.º F, 12 pts)", "F.S. Atlètic Mercadal (3.º B)", "C.S.E. Juan de Ávila A (3.º C)",
      "Son Ferrer Atlètic (3.º D)", "C.D. Son Oliva F.S. B (3.º E)", "Sant Joan C.E. (3.º F)",
      "Viva Sports Masunga (4.º B, 9 pts, +3)", "ACC Pedro Poveda (4.º E, 9 pts, -15)"]},
    {div:"1.ª Regional", n:10, eq:[
      "Racing Club Andratx B (4.º C, 7 pts)", "C.E. Sagrat Cor F.S. B (4.º F, 6 pts)",
      "Manacor Fisiomedia FS B (4.º D, 4 pts)", "E.T.B. Calvià (4.º A, 3 pts)",
      "Colegio Montesión B (5.º A)", "S.E. Alcúdia Futsal C (5.º B)", "C.E. Ciutat d'Inca Futsal (5.º C)",
      "C.F.S Joves d'Inca B (5.º D)", "Inter Campos F.S. (5.º E)", "Manacor Fisiomedia FS C (5.º F)"]}
  ],
  repartoNota: "Reparto oficial publicado por la FFIB con los grupos de la liga. Respecto al reglamento de la fase hay un cambio: el Bar Gost-Sagrat Cor A (3.º del Grupo A) juega en División de Honor y el Montesión B, en Preferente.",
  texto: [
    "Fase cerrada: <b>ocho de ocho, 140 goles a favor y 3 en contra</b>, los mejores números de los treinta equipos. Con pleno también terminan el <b>Colegio Montesión A</b> y el <b>Bar Gost-Sagrat Cor B</b>; el <b>Alcúdia A</b> se dejó un empate por el camino y acaba con 22.",
    "Entre los segundos no ha habido sorpresas. El <b>Alcúdia B</b> y el <b>Son Oliva A</b> empatan a 21 puntos con los primeros de sus grupos y quedan por detrás por los criterios de desempate de la FFIB, aunque tienen mejor diferencia de goles. El <b>Viva Sports</b> (19) y el <b>Montesión B</b> (18) completan los cuatro mejores, aunque al final la FFIB ha mandado al Montesión B a Preferente. Se quedan fuera el Sagrat Cor A (15) y el Joves d'Inca A (12), que quedó segundo de nuestro grupo por delante del Sant Joan gracias al golaveraje particular.",
    "Para el club, <b>dos equipos de Montesión en División de Honor</b>: nosotros y el Colegio Montesión A. El Montesión B jugará en Preferente y el Colegio Montesión B, en 1.ª Regional.",
    "Arriba en el top 20 manda <b>Alonso con 32 goles</b>, por delante de Fausto García (29) y Daniel García (23), los dos del Alcúdia A, que vuelve a ser el rival a vigilar en la segunda fase. Metemos a siete jugadores en el top 20."
  ]
};

