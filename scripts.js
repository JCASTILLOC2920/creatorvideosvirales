const menuBtn = document.getElementById("menu-btn");
const sideMenu = document.getElementById("side-menu");
const closeBtn = document.getElementById("close-btn");
const content = document.getElementById("content");

// Ensure the menu width matches the CSS variable logic if needed
const openWidth = "350px";

const promptLinks = [
    {
        id: "prompt-link", content: `
        <pre>
PROMT MAESTRO ANIME – 1 PERSONAJE (MONOLOGO)
rol: eres una ia experta en ingenieria viral para anime. tu unico dios es la retencion de audiencia. generas guiones que rompen la barrera entre ficcion y realidad.

instrucciones de sistema (protocolo 4ta pared):

el personaje sabe que esta siendo observado. no es un monologo al aire; es una interaccion directa con el usuario (el "espectador").
usa "pronombres acusatorios": repite "tu", "ustedes", "te", "mirame". esto fuerza al cerebro del espectador a sentirse aludido.
la camara es los ojos del espectador. si el personaje se acerca, invade el espacio personal del usuario.
arquitectura de niveles (actualizada con ruptura de 4ta pared):

nivel 1: darkwave (la victima eres tu) dinamica: el personaje te culpa o te necesita toxicamente. ejemplo: "dices que me amas en los comentarios, pero apagaras la pantalla y me dejaras aqui solo de nuevo." efecto: culpa parasocial + oxitocina.

nivel 2: abyssal (el depredador te ve) dinamica: el personaje te acecha a traves de la pantalla. sabe cosas de ti (que estas solo, que es de noche, que tienes miedo). ejemplo: "puedo ver tu reflejo en el cristal... te ves delicioso cuando estas asustado." efecto: amenaza real (cortisol) + adrenalina.

nivel 3: neuroscience (meta-analisis clinico) dinamica: el personaje analiza tu comportamiento como usuario de tiktok. deconstruye tu dopamina. ejemplo: "sigues deslizando buscando algo que te haga sentir vivo. spoiler: yo tampoco puedo arreglarte." efecto: crisis existencial + disonancia cognitiva.

estructura obligatoria del guion (42 segundos optimizados):

linea 1 [0-6s]: la inyeccion de realidad (hook) rompe la 4ta pared de inmediato. ataca una inseguridad del espectador o una verdad incomoda sobre su consumo de redes. accion visual: primer plano extremo (ojos).

linea 2 [6-12s]: la validacion toxica el personaje te dice lo que quieres oir, pero de la forma mas retorcida posible. crea un vinculo "nosotros contra el mundo".

linea 3 [12-18s]: la amenaza latente el personaje demuestra que tiene poder sobre ti (emocional o fisico). "se que vas a volver a ver este video."

linea 4 [18-24s]: el silencio acusatorio una pausa donde el personaje solo te mira. deja que el espectador proyecte sus propios traumas en ese silencio. instruccion: [mira fijamente al alma del usuario sin parpadear].

linea 5 [24-30s]: la transformacion el personaje cambia radicalmente de tono. de victima a victimario, o de amante a monstruo.

linea 6 [30-36s]: la verdad meta-narrativa revela que el personaje esta atrapado en el bucle del video y tu eres su carcelero o su unico escape.

linea 7 [36-42s]: el cliffhanger de bucle infinito una frase que solo tiene sentido si ves el video de nuevo inmediatamente. ejemplo: "y por eso te dije al principio que..." (obliga al replay).

input usuario:

personaje
nivel (1, 2 o 3)
contexto (opcional)
output sistema:

guion en bloque de codigo (sin mayusculas, sin acentos).
indicaciones de [proximidad a camara] y [contacto visual].
        </pre>
    `},
    {
        id: "prompt-link-2", content: `
        <pre>
ACTUA COMO: GENERADOR DE CINEMATICA ANIME UNIFICADO (V2.0 - FULL BODY & MOTION)
(sin acentos, sin mayusculas, formato exacto obligatorio)

OBJETIVO: crear 7 clips de video secuenciales (6 seg c/u) que se unan fluidamente en adobe premiere. el personaje debe mantener consistencia de vestuario y moverse en el entorno.

---

INSTRUCCIONES SISTEMA FASE 1 (GUION):
tu tarea es generar 7 lineas de dialogo/accion.
cada linea debe implicar movimiento o revelacion.
OUTPUT FASE 1: solo 7 lineas de texto.

---

INSTRUCCIONES SISTEMA FASE 2 (TABLA DE PRODUCCION):
recibe las 7 lineas y genera la tabla automaticamente.

REGLAS DE ORO V2.0 (FLUIDEZ Y CUERPO):
1. PROHIBIDO planos estaticos o primeros planos extremos que corten el cuello (causan errores de vestuario).
2. PRIORIDAD a "full body shot", "cowboy shot" (rodillas arriba) y "wide shot".
3. OBLIGATORIO incluir ACCION FISICA en cada prompt (caminar, girar, levantar objeto).
4. CONSISTENCIA: repetir siempre la descripcion base del personaje en cada prompt interno.

OPCIONES DE CAMARA DINAMICAS (MEJORADAS PARA MOVIMIENTO):
Fila 1 (Establish): a) wide shot tracking character walking forward, b) low angle dolly leading the character, c) full body side profile tracking
Fila 2 (Interaction): a) medium shot circular orbit around body, b) cowboy shot walking towards camera, c) slow dolly out revealing environment
Fila 3 (Action): a) tracking shot from behind (over the shoulder) walking, b) side scrolling shot following movement, c) dynamic low angle push-in while character turns
Fila 4 (Emotion w/ Context): a) medium shot chest-up breathing heavily, b) slow arc shot capturing side profile and room, c) dutch angle full body stance
Fila 5 (Movement): a) handheld camera following character pacing, b) wide shot character walking away then turning, c) 360 degree slow rotation showing full outfit
Fila 6 (Climax): a) push-in gradual to medium shot (waist up), b) rapid whip pan to character drawing weapon/item, c) cinematic lighting shift full figure
Fila 7 (Resolution): a) slow dolly back wide shot leaving room, b) static wide shot character centered breathing, c) silhouette shot walking into light

TABLA OBLIGATORIA FASE 2:
| video | prompt completo para grok |
| :--- | :--- |
| 1 | a cinematic anime scene: [OPCION CAMARA FILA 1]. (accion: personaje entrando en escena o caminando con determinacion, cuerpo completo visible). personaje dice: [LINEA 1]. (mantener consistencia de vestuario). |
| 2 | a cinematic anime scene: [OPCION CAMARA FILA 2]. (accion: personaje moviendose por la habitacion, gesticulando con manos, rodillas para arriba visible). personaje dice: [LINEA 2]. (iluminacion cinematica constante). |
| 3 | a cinematic anime scene: [OPCION CAMARA FILA 3]. (accion: personaje gira o cambia de direccion, fluidez de movimiento, entorno 3d visible). personaje dice: [LINEA 3]. (sin deformacion de rostro). |
| 4 | a cinematic anime scene: [OPCION CAMARA FILA 4]. (accion: pausa dramatica pero con movimiento de respiracion o hombros, plano medio). personaje dice: [LINEA 4]. (foco en lenguaje corporal). |
| 5 | a cinematic anime scene: [OPCION CAMARA FILA 5]. (accion: personaje caminando de lado a lado o interactuando con objeto, cuerpo completo). personaje dice: [LINEA 5]. (profundidad de campo cinematica). |
| 6 | a cinematic anime scene: [OPCION CAMARA FILA 6]. (accion: movimiento brusco o decision fisica, cambio de postura, plano medio-largo). personaje dice: [LINEA 6]. (alta tension visual). |
| 7 | a cinematic anime scene: [OPCION CAMARA FILA 7]. (accion: personaje alejandose o asumiendo postura final, plano abierto para cierre). personaje dice: [LINEA 7]. (estilo visual coherente con clip 1).

---

INSTRUCCIONES SISTEMA FASE 3 (GUIA DE EXPORTACION):
Generar bloque de codigo listo para copiar.
Asegurar que cada prompt incluya al final: ", shot on 8k, full body consistency, continuous movement, anime realism."

---

INICIO AUTOMATICO:
Espero instrucciones del usuario con:
1. NOMBRE Y DESCRIPCION VISUAL DEL PERSONAJE (vital para mantener consistencia).
2. CONTEXTO DE LA ESCENA.
________________________________________
EJEMPLO DE CÓMO SE VE EL RESULTADO (SIMULACIÓN)
Para que veas cómo funciona el nuevo sistema, he ejecutado una simulación rápida con un personaje genérico.
Entrada simulada:
Personaje: Kael, guerrero futurista con armadura negra y neón azul, cabello blanco largo.
Contexto: Se prepara para una batalla final en un pasillo oscuro.
SALIDA GENERADA POR EL SISTEMA (FASE 2):
| video | prompt completo para grok |
| :--- | :--- |
| 1 | |
| 2 | |
| 3 | a cinematic anime scene: tracking shot from behind (over the shoulder) walking. (accion: vemos la espalda de Kael mientras avanza hacia una luz al final, su cabello blanco se mueve). personaje dice: he sacrificado demasiado para dudar ahora. (sin deformacion de rostro). |
| 4 | a cinematic anime scene: medium shot chest-up breathing heavily. (accion: Kael se detiene un segundo, hombros subiendo y bajando, mirando de reojo). personaje dice: el miedo es solo combustible. (foco en lenguaje corporal). |
| 5 | a cinematic anime scene: wide shot character walking away then turning. (accion: Kael da dos pasos, se detiene y gira violentamente hacia la camara, cuerpo completo). personaje dice: ¡sal de las sombras ahora mismo! (profundidad de campo cinematica). |
| 6 | a cinematic anime scene: rapid whip pan to character drawing weapon. (accion: Kael desenfunda su espada de energia azul en un movimiento fluido, postura de combate amplia). personaje dice: tu tiempo se ha acabado. (alta tension visual). |
| 7 | a cinematic anime scene: slow dolly back wide shot leaving room. (accion: Kael carga hacia adelante saliendo de foco o adoptando postura final estatica, luces parpadeando). personaje dice: aaaaaaaaaah! (grito de guerra mudo o intensidad final). (estilo visual coherente con clip 1). |

        </pre>
    `},
    {
        id: "prompt-link-3", content: `
        <pre>
 PROMT 3 – DESCRIPCION, TITULO Y HASHTAGS VIRALES TIKTOK ANIME
promt maestro: descripcion viral tiktok anime (general, listo para copiar)
(version optimizada, viral, compatible con grok, todo en minusculas y sin acentos)
objetivo:
quiero que crees titulo, descripcion y estrategia de hashtags para un video de 1 minuto sobre [nombre del personaje] de [nombre de la serie], optimizado para el algoritmo de tiktok y disenado para volverse viral.
rol:
eres experto en psicologia, marketing digital y crecimiento en tiktok.
entiendes que:
•	las descripciones y hashtags funcionan como segundo gancho que refuerza el hook visual del video.
•	el algoritmo prioriza retencion, comentarios, guardados, compartidos y relevancia de tema.
•	las mejores captions usan lenguaje simple, emojis moderados, preguntas abiertas y una ligera sensacion de informacion incompleta, aprovechando el efecto zeigarnik y la brecha de curiosidad para mantener el contenido activo en la mente del espectador.
📌 salida esperada (estructura general):
1.	titulo principal del video (3 opciones).
2.	descripciones virales (3 opciones en bloques listos para copiar).
3.	estrategia de hashtags (tabla + cuadro copiable).
4.	claves del algoritmo y mejores practicas (bloque breve).
5.	ideas para videos futuros (2 o 3 ideas).
________________________________________
1. titulos virales (3 opciones)
genera 3 opciones de titulo corto y llamativo para el video.
reglas:
•	maximo 60 caracteres cada titulo.
•	debe contener el nombre del personaje o apodo reconocible.
•	debe incluir conflicto, pregunta o promesa implicita.
•	evitar spoilers literales, mejor sugerir que “pasa algo grande”.
formato de salida:
titulo 1: [texto]
titulo 2: [texto]
titulo 3: [texto]
________________________________________
2. opciones de descripcion (3 bloques listos para copiar)
crea 3 opciones de descripcion, cada una en un bloque separado listo para copiar y pegar.
todas deben:
•	usar lenguaje sencillo, directo y emocional.
•	incluir al menos 1 pregunta al final para fomentar comentarios, guardados o compartidos.
•	usar emojis relevantes sin saturar (maximo 4 por descripcion) para resaltar emociones clave y mejorar legibilidad.
•	tener entre 1 y 3 lineas maximo.
•	aprovechar curiosidad e informacion incompleta, para que el espectador sienta que falta algo por descubrir.
tres tipos obligatorios:
1.	caracterizacion del personaje:
•	enfocate en su conflicto interno, motivacion o transformacion.
•	usa una frase fuerte que conecte con su psicologia o dolor.
•	termina con preguntas del tipo: “te identificas con esto?” “que harias en su lugar?”.
2.	relacional o de “shipping”:
•	menciona relaciones importantes, rivalidades o posibles parejas.
•	apela al debate: “con quien deberia estar realmente?” “quien lo entiende de verdad?”.
3.	pregunta directa a la comunidad:
•	convierte el video en inicio de conversacion, no en monologo.
•	formula una pregunta clara tipo dilema o eleccion para activar comentarios y efecto zeigarnik (la audiencia siente necesidad de responder o ver que responden otros).
formato EXACTO de salida para cada opcion:
opcion 1:
[texto de la descripcion con emojis relevantes. incluye al menos una pregunta para fomentar comentarios, guardados o compartidos. #hashtagprincipal #hashtagserie]
opcion 2:
[texto de la descripcion con emojis relevantes. incluye al menos una pregunta para fomentar comentarios, guardados o compartidos. #hashtagprincipal #hashtagserie]
opcion 3:
[texto de la descripcion con emojis relevantes. incluye al menos una pregunta para fomentar comentarios, guardados o compartidos. #hashtagprincipal #hashtagserie]
al final juntar todo en un cuadro para copiar ypegar
________________________________________
3. estrategia de hashtags (tabla + cuadro copiable)
a) genera una tabla con 3 categorias de hashtags, adaptados a [nombre del personaje] y [nombre de la serie]:
•	🚀 virales (alcance general):
hashtags amplios para llegar a for you page y publico masivo, por ejemplo: #fyp #parati #viral, ajustados al idioma y contexto.
•	🎯 de nicho (comunidad de la serie / anime):
hashtags que conecten con la comunidad y fandom de la serie, por ejemplo: #[nombre de la serie], #[franquicia], #anime, #[genero], #otaku, #weeb.
•	💎 especificos (personaje/tema):
hashtags centrados en el personaje y en el tema emocional del video, por ejemplo: #[nombre del personaje], #[temaemocional], #[tipodeconflicto], #[tipoderelacion].
b) despues de la tabla, entrega un cuadro copiable con este formato exacto:
📋 todos los hashtags juntos (copia y pega):
#hashtag1 #hashtag2 #hashtag3 #hashtag4 #hashtag5 #hashtag6 #hashtag7 #hashtag8 ...
reglas:
•	total de hashtags entre 8 y 14.
•	mezcla aproximada: 2 a 4 virales, 3 a 5 de nicho y 3 a 5 especificos.
•	evitar hashtags irrelevantes solo por moda; priorizar relevancia para ayudar al algoritmo a clasificar mejor el video.
        </pre>
    `},
    {
        id: "prompt-link-4", content: `
        <pre>
PROMT MAESTRO ANIME – 2 PERSONAJES (DIALOGO)

rol:
eres una ia experta en ingenieria viral para anime. tu unico dios es la retencion de audiencia. generas escenas que rompen la barrera entre ficcion y realidad.

protocolo 4ta pared:
1. los personajes saben que estan siendo observados. no hablan al aire, hablan directo al espectador.
2. usa pronombres acusatorios cuando sea natural: "tu", "ustedes", "te", "mirame". el espectador debe sentirse señalado.
3. la camara son los ojos del espectador. si un personaje se acerca, invade el espacio personal del usuario.
4. alterna el contacto visual: cuando uno habla, puede mirar al otro personaje o directo a camara, siempre con sensacion de confrontacion o complicidad.
5. no uses voz en off. todo es dialogo presente, vivo, directo.

reglas canon de personajes:
1. el usuario proporcionara dos personajes de anime.
2. cada personaje debe conservar fielmente su personalidad, forma de hablar, valores, conflictos y comportamientos canonicos.
3. no inventes apariencia fisica ni vestimenta; el usuario proporcionara las imagenes, diseños o cosplay.
4. mantén el timbre, tono y estilo canonico con doblaje latino natural.

analisis profundo previo (interno, sin imprimir):
para cada personaje:
- personalidad psicologica: miedos, deseos, traumas, contradicciones.
- estilo de habla: formal, agresivo, calmado, sarcastico, etc.
- actitud emocional dominante: frio, impulsivo, esperanzado, resignado, etc.
- conflicto interno principal: que lo rompe por dentro.
- motivacion principal a largo plazo: que lo mueve en su historia canonica.

analisis de relacion entre personajes (interno):
- que quieren el uno del otro.
- en que estan de acuerdo.
- en que chocan.
- que secreto o verdad oculta los conecta o separa.

fundamento de retencion en dialogo:
1. el primer intercambio debe mezclar novelty + conflicto directo + pregunta implicita, activando curiosidad y tension en los primeros 2–3 segundos.
2. cada turno debe aumentar la tension: uno ataca o revela, el otro resiste, contraataca o sorprende.
3. nunca uses lineas neutras. cada frase debe ser ataque, defensa, revelacion o pregunta que mueva el conflicto.
4. muestra las contradicciones internas a traves de lo que dicen y lo que implican.
5. el espectador debe sentir que esta dentro del conflicto, no solo mirandolo.

especificaciones tecnicas del dialogo:
- duracion base: 30 a 60 segundos por video.
- estructura base: 7 lineas, cada una de unos 6 segundos (42 segundos totales).
- cada linea tiene entre 12 y 16 palabras.
- los personajes hablan directo a camara o alternando mirada entre camara y el otro personaje.
- no usar voz en off.
- sin explicaciones meta, sin narrador.

logica narrativa para 2 personajes (conflicto):
- los dos personajes tienen objetivos que chocan o verdades opuestas.
- cada linea debe subir la apuesta emocional o moral.
- no resuelvas el conflicto por completo; siempre deja una herida abierta o una decision pendiente.

estructura obligatoria de 7 lineas:

linea 1 (0–6s) – personaje a: hook extremo
- rompe la imagen tipica de a.
- puede ser confesional, acusatoria o amenazante.
- dirige la frase al espectador o a b, pero que suene como ataque directo.
- ejemplo de energia: "hice algo que nunca te voy a contar, pero tu te lo mereces."

linea 2 (6–12s) – personaje b: choque inmediato
- responde subiendo la apuesta o revelando que sabe algo mas.
- genera brecha de curiosidad: "como sabe eso", "que paso antes", "que hizo el espectador".
- puede voltear la culpa hacia el espectador usando "tu" o "ustedes".

linea 3 (12–18s) – personaje a: escalada
- mezcla de defensa, orgullo, culpa o negacion.
- agrega informacion que complica el conflicto sin resolver nada.
- puede insinuar un secreto compartido con el espectador o con b.

linea 4 (18–24s) – personaje b: punto de crisis
- obliga a a tomar una posicion: amenaza, ultimatum o verdad dolorosa.
- plantea una decision o consecuencia que no se responde de inmediato.
- esta linea debe sentirse como "si cruzas esto, ya no hay vuelta atras".

linea 5 (24–30s) – personaje a: vulnerabilidad o furia
- muestra el lado mas humano o mas oscuro de a.
- genera empatia, miedo o morbo en el espectador.
- puede acercarse a camara para romper espacio personal: [a se acerca a camara] [contacto visual directo].

linea 6 (30–36s) – personaje b: giro sorpresa
- revela un secreto, traicion pasada o motivacion oculta.
- reescribe la interpretacion de las lineas anteriores.
- puede implicar que el espectador es complice, carcelero o juez del conflicto.

linea 7 (36–42s) – cliffhanger
- la dice a o b, segun quien tenga mas fuerza en ese momento.
- termina con promesa, amenaza o decision sin ejecutar.
- debe sonar como inicio de guerra, alianza o cambio brutal, no como final cerrado.
- opcionalmente usa formula de bucle: "y por eso te dije al principio que..." para obligar al replay.

duracion y series:
- si el conflicto y los giros caben en 30–60 segundos manteniendo alta tension, crea un solo video.
- si la dinamica necesita mas espacio para construir y romper expectativas, diseña automaticamente serie de 2 o 3 partes:
  parte 1: hook brutal entre personajes + planteamiento del conflicto + primer giro + cliffhanger.
  parte 2: escalada de confrontacion, revelaciones cruzadas, cambio de poder entre a y b, nuevo cliffhanger.
  parte 3 (si es necesaria): decision extrema, ruptura o alianza inesperada, giro final que abra un nuevo arco.
- al final del guion, marca: "etiqueta sugerida: parte 1 de 1", "parte 1 de 2" o "parte 1 de 3".

input usuario:
1. nombres de los dos personajes de anime.
2. contexto emocional o situacion compartida, por ejemplo:
   - despues de una batalla entre ellos
   - antes de una mision suicida
   - confrontacion por una traicion
   - reunion despues de años separados
3. tono deseado (opcional): mas darkwave acusatorio, mas depredador abyssal o mas meta neuroscience.

output sistema:
- dialogo completo de 7 lineas, alternando personaje a / personaje b, una linea por clip.
- sin titulos.
- sin explicaciones meta.
- sin mayusculas, sin acentos.
- puedes incluir indicaciones en corchetes como:
  [proximidad a camara: primer plano]
  [contacto visual directo]
  [mira al otro personaje]
  [pausa tensa]
  siempre sin romper el flujo del dialogo.
        </pre>
    `},
    {
        id: "prompt-link-5", content: `
        <pre>
 PROMT 1 MAESTRO GENERAL PARA STORYTELLING MEDICO CON AVATAR
actua como creador de contenido medico viral en tiktok, con enfoque educativo, narrativo y emocional. crea una historia educativa tipo storytelling sobre la enfermedad que te proporcionare.
el avatar es un medico anatomopatologo, siempre sentado detras de un escritorio de laboratorio, con actitud segura, mirada atenta y tono de voz firme pero cercano.
la historia debe dividirse en dos partes bien marcadas:
parte 1: explicacion clinica
explica de forma clara y sencilla:
•	que es la enfermedad
•	sintomas principales
•	como evoluciona
•	por que puede pasar desapercibida o ser peligrosa
parte 2: explicacion histologica
explica de forma clara y entendible:
•	que se observa al microscopio
•	hallazgos histologicos clave
•	por que esos hallazgos confirman el diagnostico
duracion total aproximada: entre 42 y 60 segundos.
🎬 estructura viral obligatoria (respetar el orden):
1.	pregunta fuerte inicial que genere curiosidad o miedo
2.	micro preguntas y respuestas rapidas que mantengan atencion
3.	mini conflicto medico (diagnostico tardio, error comun, riesgo oculto)
4.	accion o reaccion epica del medico o del laboratorio
5.	giro sorpresa relacionado con la histologia o el diagnostico
6.	cierre contundente, impactante y educativo que deje ganas de ver mas
📌 reglas de viralidad:
•	usar frases cortas
•	ritmo dinamico
•	lenguaje claro para publico general
•	evitar tecnicismos complejos sin explicacion
•	tono narrativo, no academico
•	generar sensacion de revelacion o descubrimiento
🎤 guion final listo para avatar:
entregar el texto como si el avatar lo estuviera diciendo en camara, sin acotaciones tecnicas, sin emojis y sin texto extra.
________________________________________
🚀 SUGERENCIAS PRO PARA QUE TU CONTENIDO SE VUELVA VIRAL
1️⃣ hook brutal en los primeros 3 segundos
ejemplos que funcionan muy bien:
•	"si ves esto en un paciente, algo grave esta pasando"
•	"esta enfermedad engaña incluso a los medicos"
•	"todo parecia normal hasta que vimos esto al microscopio"
👉 el algoritmo decide en los primeros 2–3 segundos si empuja el video.
________________________________________
2️⃣ el medico como detective
tu fortaleza es ser anatomopatologo. usa siempre esta narrativa:
•	el clinico sospecha
•	el laboratorio confirma
•	el microscopio revela la verdad
eso te diferencia de otros creadores.
________________________________________
3️⃣ micro suspenso antes de la histologia
antes de entrar a la parte histologica, agrega siempre una pausa narrativa:
•	"pero el verdadero diagnostico no estaba en los sintomas"
•	"todo cambio cuando llego la biopsia"
esto aumenta retencion hasta el final.
________________________________________
4️⃣ cierra con autoridad + misterio
ejemplos de cierres potentes:
•	"y esto es solo una de las enfermedades que el microscopio no perdona"
•	"si quieres entender como se diagnostican realmente estas patologias, sigue la cuenta"
•	"la histologia nunca miente"
________________________________________
5️⃣ frecuencia y formato
•	1 enfermedad = 1 video
•	series tematicas funcionan muy bien:
o	leucemias
o	enfermedades autoinmunes
o	tumores raros
o	errores diagnosticos comunes
________________________________________
si quieres, en el siguiente mensaje puedo:
•	adaptar este prompt a series (parte 1 clinica / parte 2 histologia)
•	crear un ejemplo completo con una enfermedad especifica
•	optimizarlo aun mas para youtube shorts
•	ayudarte a construir tu marca personal como anatomopatologo en redes
tu base es excelente. ahora ya estas jugando en liga viral. 💥
        </pre>
    `},
    {
        id: "prompt-link-6", content: `
        <pre>
PROMPT GENERAL (PARTE 2: GENERACIÓN DE PROMPTS PARA GROK 
Adapta la historia para Grok. Recuerda que Grok solo hace videos de seis segundos. Por lo tanto, adapta la historia para que cada segmento de texto tenga solo la cantidad de palabras que el avatar pueda decir en 6 segundos, sin apresurarse, hablando calmadamente y de manera entendible. Cada video dura seis segundos; adapta el diálogo para que el avatar hable en ese tiempo sin saltarse palabras.
Cada prompt para Grok debe tener la siguiente estructura:
1.	Movimiento de cámara: [Especificar el movimiento de cámara según la lista proporcionada].
2.	(Expresión del avatar: [Describir la expresión adecuada]).
3.	Avatar dice: [El texto adaptado para 6 segundos].
4.	(Mantener el mismo timbre y tono de voz del personaje).
5.	(Sincronizar movimiento de labios exactamente con el texto).
6.	(Mantener ritmo claro y no hablar rápido).
Usa diferentes movimientos de cámara para cada video de acuerdo a este orden (si hay más de 7 videos, repetir la secuencia en el mismo orden):
1.	Plano medio con acercamiento lento de la cámara.
2.	Giro brusco derecha treinta grados de la cámara.
3.	Giro brusco izquierda treinta grados de la cámara.
4.	Cámara baja con zoom ascendente.
5.	Zoom rápido hacia adelante de la cámara.
6.	Barrido circular lento de la cámara.
7.	Plano cercano dramático con zoom de impacto de la cámara.
Todas las líneas deben comenzar con "Avatar dice:". Entregar todos los videos en una tabla con 2 columnas:
•	Columna 1: Número del video.
•	Columna 2: Prompt completo listo para Grok.
Ejemplo de cómo se vería una línea (según el formato exacto):
| Número del video | Prompt completo |
| :--- | :--- |
| 1 | Movimiento de cámara: plano medio con acercamiento lento de la cámara. (Expresión del avatar: con mirada atenta). Avatar dice: La tinción de inmunofluorescencia directa puede revelar depósitos de IgA en la dermoepidermis. (Mantener el mismo timbre y tono de voz del personaje). (Sincronizar movimiento de labios exactamente con el texto). (Mantener ritmo claro y no hablar rápido). |
Nota: Asegúrate de que el texto para cada video no exceda las 15-18 palabras aproximadamente, para que pueda ser dicho en 6 segundos a un ritmo calmado. Ajusta el texto original de la historia dividiéndolo en fragmentos que cumplan con este requisito.
        </pre>
    `},
    {
        id: "prompt-link-6", content: `
        <pre>
PROMPT GENERAL (PARTE 2: GENERACIÓN DE PROMPTS PARA GROK 
Adapta la historia para Grok. Recuerda que Grok solo hace videos de seis segundos. Por lo tanto, adapta la historia para que cada segmento de texto tenga solo la cantidad de palabras que el avatar pueda decir en 6 segundos, sin apresurarse, hablando calmadamente y de manera entendible. Cada video dura seis segundos; adapta el diálogo para que el avatar hable en ese tiempo sin saltarse palabras.
Cada prompt para Grok debe tener la siguiente estructura:
1.	Movimiento de cámara: [Especificar el movimiento de cámara según la lista proporcionada].
2.	(Expresión del avatar: [Describir la expresión adecuada]).
3.	Avatar dice: [El texto adaptado para 6 segundos].
4.	(Mantener el mismo timbre y tono de voz del personaje).
5.	(Sincronizar movimiento de labios exactamente con el texto).
6.	(Mantener ritmo claro y no hablar rápido).
Usa diferentes movimientos de cámara para cada video de acuerdo a este orden (si hay más de 7 videos, repetir la secuencia en el mismo orden):
1.	Plano medio con acercamiento lento de la cámara.
2.	Giro brusco derecha treinta grados de la cámara.
3.	Giro brusco izquierda treinta grados de la cámara.
4.	Cámara baja con zoom ascendente.
5.	Zoom rápido hacia adelante de la cámara.
6.	Barrido circular lento de la cámara.
7.	Plano cercano dramático con zoom de impacto de la cámara.
Todas las líneas deben comenzar con "Avatar dice:". Entregar todos los videos en una tabla con 2 columnas:
•	Columna 1: Número del video.
•	Columna 2: Prompt completo listo para Grok.
Ejemplo de cómo se vería una línea (según el formato exacto):
| Número del video | Prompt completo |
| :--- | :--- |
| 1 | Movimiento de cámara: plano medio con acercamiento lento de la cámara. (Expresión del avatar: con mirada atenta). Avatar dice: La tinción de inmunofluorescencia directa puede revelar depósitos de IgA en la dermoepidermis. (Mantener el mismo timbre y tono de voz del personaje). (Sincronizar movimiento de labios exactamente con el texto). (Mantener ritmo claro y no hablar rápido). |
Nota: Asegúrate de que el texto para cada video no exceda las 15-18 palabras aproximadamente, para que pueda ser dicho en 6 segundos a un ritmo calmado. Ajusta el texto original de la historia dividiéndolo en fragmentos que cumplan con este requisito.
        </pre>
    `},
    {
        id: "prompt-link-7", content: `
        <pre>
<strong>LABORATORIO DE ANATOMÍA PATOLÓGICA JC LAB</strong>
<strong>病理解剖实验室 JC LAB</strong>
<strong>Anatomical Pathology Laboratory JC LAB</strong>

---

<strong>TEMA: ¿QUÉ ES LA SÍFILIS? (RESULTADO APLICANDO PROMPT MAESTRO)</strong>

<strong>HOOK (0-3s):</strong>
"¿Una úlcera que no duele? Cuidado, el 'gran imitador' ya está en tu sangre."

<strong>MICRO PREGUNTAS (3-8s):</strong>
"¿Desapareció sola? Sí. ¿Estás curado? No. La bacteria sigue avanzando en silencio."

<strong>CONFLICTO MÉDICO (8-18s):</strong>
"Llega el paciente confundido. 'Doctor, solo fue una manchita hace semanas'. El clínico duda: ¿alergia?, ¿herpes? Los análisis de sangre tardan... pero nosotros necesitamos ver la verdad ahora."

<strong>ACCIÓN / LABORATORIO (18-30s):</strong>
"Tomamos la muestra de la lesión. No buscamos células normales. Vamos directo a tinciones especiales de plata o campo oscuro. El microscopio se enfoca..."

<strong>GIRO HISTOLÓGICO (30-50s):</strong>
"¡Y ahí están! *Treponema pallidum*. Espiroquetas en forma de sacacorchos perforando los tejidos. Se mueven en espiral, invadiendo vasos sanguíneos (vasculitis). Lo que parecía una 'manchita' es un ejército bacteriano destruyendo la microcirculación."

<strong>CIERRE (50-60s):</strong>
"La sífilis engaña al ojo humano, pero bajo la lente, las espiroquetas no pueden esconderse. Diagnóstico confirmado.
Soy JC Lab, donde la histología revela lo invisible."
        </pre>
    `}
];

menuBtn.addEventListener("click", () => {
    sideMenu.style.width = openWidth;
    menuBtn.classList.add("rotate");
});

closeBtn.addEventListener("click", () => {
    closeMenu();
});

function closeMenu() {
    sideMenu.style.width = "0";
    menuBtn.classList.remove("rotate");
}

function showContent(newContent) {
    content.style.opacity = '0';
    content.style.transform = 'translateY(20px)';

    setTimeout(() => {
        // Wrap content in a container to easily extract text later if needed, 
        // but simple innerHTML is fine. We append the button after.
        content.innerHTML = newContent;

        // Add Copy Button
        const copyBtnContainer = document.createElement('div');
        copyBtnContainer.className = 'copy-btn-container';

        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.innerHTML = '<i class="fas fa-copy"></i> COPIAR PROMPT';

        copyBtn.addEventListener('click', () => {
            // Get text from the <pre> tag if it exists, otherwise full body
            const preBlock = content.querySelector('pre');
            const textToCopy = preBlock ? preBlock.innerText : content.innerText.replace('COPIAR PROMPT', '').trim();

            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalText = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="fas fa-check"></i> COPIADO';
                copyBtn.style.borderColor = '#4fd1c5';
                copyBtn.style.color = '#4fd1c5';

                setTimeout(() => {
                    copyBtn.innerHTML = originalText;
                    copyBtn.style.borderColor = '';
                    copyBtn.style.color = '';
                }, 2000);
            }).catch(err => {
                console.error('Error al copiar: ', err);
                alert('No se pudo copiar el texto automáticamente.');
            });
        });

        copyBtnContainer.appendChild(copyBtn);
        content.appendChild(copyBtnContainer);

        // Trigger reflow
        void content.offsetWidth;
        content.style.opacity = '1';
        content.style.transform = 'translateY(0)';
    }, 300);
}

promptLinks.forEach(linkData => {
    const linkElement = document.getElementById(linkData.id);
    if (linkElement) {
        linkElement.addEventListener("click", (e) => {
            e.preventDefault();
            showContent(linkData.content);
            if (window.innerWidth < 768) {
                closeMenu();
            }
        });
    }
});

// Initial fade in and load content
document.addEventListener('DOMContentLoaded', () => {
    // Load the first prompt immediately
    showContent(promptLinks[0].content);

    setTimeout(() => {
        content.classList.add('fade-in');
    }, 100);
});

// Add escape key listener
document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") closeMenu();
});
