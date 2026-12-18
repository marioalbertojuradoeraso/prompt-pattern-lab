const PATTERN_CATALOG = [
  {
    id:"persona",group:"Grupo 1",groupName:"Personalización de salida",name:"Persona",spanish:"Persona",
    analogy:"Como pedir consejo a un experto concreto: el rol cambia qué observa y cómo responde.",
    formula:["Actúa como una persona o rol específico.","Proporciona resultados propios de ese rol.","Prioriza los temas relevantes para ese rol."],
    examples:[
      {title:"Panadero de casa",context:"Preparar pan con ayuda",formula:"Actúa como [ROL]. Presta atención a [ASPECTOS]. Proporciona [TIPO DE AYUDA] sobre [TEMA].",filledExample:"Actúa como [panadero con experiencia]. Presta atención a [los tiempos de fermentación, la temperatura y la consistencia de la masa]. Proporciona [cinco consejos sencillos] sobre [hacer pan en casa].",plainPrompt:"Actúa como un panadero con experiencia. Presta atención a los tiempos de fermentación, la temperatura y la consistencia de la masa. Proporciona cinco consejos sencillos para hacer pan en casa."},
      {title:"Ayudante del hogar",context:"Organizar la limpieza",formula:"Actúa como [ROL]. Prioriza [DETALLES]. Entrega [FORMATO].",filledExample:"Actúa como [ayudante de organización del hogar]. Prioriza [las tareas rápidas, los espacios compartidos y el poco tiempo disponible]. Entrega [una rutina diaria de limpieza en diez minutos].",plainPrompt:"Actúa como ayudante de organización del hogar. Prioriza las tareas rápidas, los espacios compartidos y el poco tiempo disponible. Entrega una rutina diaria de limpieza en diez minutos."},
      {title:"Consejero amable",context:"Elegir una actividad",formula:"Actúa como [PERSONA O PERFIL]. Observa [CRITERIOS]. Devuelve [RESULTADO].",filledExample:"Actúa como [amigo paciente]. Observa [el presupuesto, la energía disponible y mis gustos]. Devuelve [tres planes sencillos para la tarde].",plainPrompt:"Actúa como amigo paciente. Observa el presupuesto, la energía disponible y mis gustos. Devuelve tres planes sencillos para una tarde libre."},
    ],
    risk:{
      badPrompt:"Actúa como si hubieras probado mi receta de pan. Dime qué hice mal y qué sabor tenía.",
      problemPart:"como si hubieras probado mi receta",
      couldHappen:"Podría decir: «La masa quedó demasiado seca y el pan sabía ácido», aunque no le compartiste la receta ni el resultado.",
      why:"El rol le pide fingir una experiencia que no tiene y completar detalles que nunca diste.",
      betterPrompt:"Actúa como ayudante de panadería. Te compartiré mi receta; señala posibles problemas solo a partir de sus ingredientes y pasos. Si falta información, pregúntame.",
      check:"Comprueba que cada observación sobre tu receta use un dato que realmente compartiste."
    },
    rubric:[
      {label:"Asigna un rol",weight:40,signals:["actúa","actue","como","rol","persona","experto","revisor","tutor","act as","as a"],tip:"Escribe el rol que debe adoptar, por ejemplo: tutor o revisor."},
      {label:"Define qué observar",weight:30,signals:["presta atención","observa","prioriza","detalles","enfoca","se acerca","pay close attention","security details"],tip:"Indica qué detalles debe observar el rol."},
      {label:"Define la salida",weight:30,signals:["produce","proporciona","crea","entrega","outputs","respuesta","resultado","provide outputs","provide"],tip:"Describe qué tipo de resultado debe entregar."}
    ]
  },
  {
    id:"recipe",group:"Grupo 1",groupName:"Personalización de salida",name:"Recipe",spanish:"Receta",
    analogy:"Como una receta de cocina: conoces el resultado y algunos ingredientes, pero necesitas el orden.",
    formula:["Indica el objetivo que quieres lograr.","Incluye los pasos o ingredientes que ya conoces.","Pide una secuencia completa.","Pide completar pasos faltantes.","Pide identificar pasos innecesarios."],
    examples:[
      {title:"Secuencia completa",context:"Organizar una actividad",formula:"Quiero lograr [OBJETIVO]. Ya sé que necesito [PASOS]. Dame una secuencia completa, completa los faltantes e identifica los innecesarios.",filledExample:"Quiero organizar una sesión de estudio en grupo. Ya sé que necesito elegir fecha, tema y material. Dame una secuencia completa de pasos, completa los faltantes e identifica los innecesarios.",plainPrompt:"Quiero organizar una sesión de estudio en grupo. Ya sé que necesito elegir fecha, tema y material. Dame una secuencia completa de pasos, completa los faltantes e identifica los innecesarios."},
      {title:"Preparación académica",context:"Estudiar para un examen",formula:"Quiero lograr [RESULTADO]. Conozco [PASOS]. Dame el orden completo y elimina [PASOS INNECESARIOS].",filledExample:"Quiero preparar un examen de historia en dos semanas. Conozco el temario y mis horas disponibles. Dame una secuencia completa de estudio, añade los pasos faltantes y elimina los innecesarios.",plainPrompt:"Quiero preparar un examen de historia en dos semanas. Conozco el temario y mis horas disponibles. Dame una secuencia completa de estudio, añade los pasos faltantes y elimina los innecesarios."},
      {title:"Rutina personal",context:"Vida diaria",formula:"Quiero [RESULTADO]. Ya tengo [INGREDIENTES]. Genera una receta paso a paso y señala cualquier paso innecesario.",filledExample:"Quiero crear una rutina de lectura nocturna. Ya tengo 30 minutos libres y tengo varios libros pendientes. Genera una secuencia paso a paso y señala pasos innecesarios.",plainPrompt:"Quiero crear una rutina de lectura nocturna. Ya tengo 30 minutos libres y tengo varios libros pendientes. Genera una secuencia paso a paso y señala pasos innecesarios."},
    ],
    risk:{
      badPrompt:"Quiero preparar una merienda antes de las seis. Ya lavé las frutas. Incluye también hacer una torta de tres pisos y comprar ingredientes.",
      problemPart:"Incluye también hacer una torta de tres pisos y comprar ingredientes",
      couldHappen:"Podría proponer una preparación larga y compras que no hacen falta, aunque pediste algo sencillo antes de las seis.",
      why:"La instrucción no pide revisar si esos pasos sirven para el objetivo ni respeta claramente el tiempo disponible.",
      betterPrompt:"Quiero preparar una merienda sencilla antes de las seis y ya lavé las frutas. Propón los pasos en orden, completa solo lo necesario y señala cualquier paso que no ayude a la meta.",
      check:"Revisa si cada paso es necesario para tener la merienda lista antes de las seis."
    },
    rubric:[
      {label:"Define el objetivo",weight:25,signals:["quiero","objetivo","lograr","crear","resultado","tratar","trying","deploy","goal"],tip:"Expresa claramente qué quieres lograr."},
      {label:"Incluye datos conocidos",weight:20,signals:["sé","tengo","conozco","necesario","ya","ingredients","pasos","i know","i need"],tip:"Añade los datos o pasos que ya conoces."},
      {label:"Pide pasos completos",weight:25,signals:["secuencia","pasos","complete sequence","completa","orden","steps"],tip:"Solicita una secuencia completa y ordenada."},
      {label:"Pide completar faltantes",weight:15,signals:["fill","completa","faltantes","missing","añade","fill in"],tip:"Pide que el modelo complete los pasos que faltan."},
      {label:"Marca innecesarios",weight:15,signals:["innecesarios","unnecessary","omite","elimina","superfluo","identify"],tip:"Pide señalar qué pasos no son necesarios."}
    ]
  },
  {
    id:"template",group:"Grupo 1",groupName:"Personalización de salida",name:"Template",spanish:"Plantilla",
    analogy:"Como un formulario: el modelo llena espacios marcados sin cambiar el diseño.",
    formula:["Presenta una plantilla para la salida.","Usa marcadores para el contenido.","Pide llenar los marcadores.","Pide conservar el formato completo."],
    examples:[
      {title:"Lista del mercado",context:"Preparar compras",formula:"Usa esta plantilla: Producto: [PRODUCTO] / Cantidad: [CANTIDAD] / Prioridad: [PRIORIDAD]. Conserva el formato.",filledExample:"Usa esta plantilla: Producto: [tomates] / Cantidad: [un kilo] / Prioridad: [compra urgente]. Conserva exactamente el formato.",plainPrompt:"Usa esta plantilla: Producto: tomates / Cantidad: un kilo / Prioridad: compra urgente. Conserva exactamente el formato."},
      {title:"Recordatorio semanal",context:"Organizar pendientes",formula:"Completa: Día: [DIA] / Tarea: [TAREA] / Tiempo: [TIEMPO] / Recuerdo: [RECUERDO].",filledExample:"Completa: Día: [miércoles] / Tarea: [hacer mercado] / Tiempo: [30 minutos] / Recuerdo: [llevar bolsas reutilizables].",plainPrompt:"Completa: Día: miércoles / Tarea: hacer mercado / Tiempo: 30 minutos / Recuerdo: llevar bolsas reutilizables."},
      {title:"Nota rápida",context:"Guardar una idea",formula:"Tema: [TEMA] | Idea: [IDEA] | Acción: [ACCION] | Pregunta: [PREGUNTA].",filledExample:"Tema: [jardín en el balcón] | Idea: [sembrar hierbas] | Acción: [comprar macetas pequeñas] | Pregunta: [qué hierbas crecen mejor en poca luz].",plainPrompt:"Tema: jardín en el balcón | Idea: sembrar hierbas | Acción: comprar macetas pequeñas | Pregunta: qué hierbas crecen mejor en poca luz."},
    ],
    risk:{
      badPrompt:"Completa esta tabla con el precio de hoy en mi supermercado: Producto: leche | Precio: [PRECIO] | Pasillo: [PASILLO].",
      problemPart:"el precio de hoy en mi supermercado",
      couldHappen:"Podría poner un precio y un pasillo específicos aunque no sabe qué supermercado visitas ni tiene esos datos.",
      why:"La plantilla exige información local que no se proporcionó y no indica qué hacer cuando falta.",
      betterPrompt:"Completa la tabla solo con los datos que te doy. Si desconoces el precio o el pasillo, escribe «por confirmar»: Producto: leche | Precio: [PRECIO] | Pasillo: [PASILLO].",
      check:"Confirma el precio y el pasillo en tu tienda; no tomes los campos completados como datos verificados."
    },
    rubric:[
      {label:"Da una plantilla",weight:35,signals:["plantilla","template","siguiente formato","estructura","formato"],tip:"Incluye una estructura o ejemplo de salida."},
      {label:"Usa marcadores",weight:25,signals:["placeholder","marcador","mayúsculas","[","]","name","job","campo"],tip:"Usa marcadores como [NOMBRE] o [TEMA]."},
      {label:"Pide llenar marcadores",weight:20,signals:["llena","completa","fit","coloca","reemplaza","fill"],tip:"Indica que los marcadores deben completarse."},
      {label:"Conserva el formato",weight:20,signals:["preserve","conserva","mantén","exactamente","no agregues","format"],tip:"Pide conservar la plantilla y evitar texto fuera."}
    ]
  },
  {
    id:"question-refinement",group:"Grupo 2",groupName:"Mejora de prompts",name:"Question Refinement",spanish:"Refinamiento de preguntas",
    analogy:"Como mejorar una pregunta antes de hacerla, para que el experto entienda exactamente qué necesitas.",
    formula:["Dentro de un alcance definido, sugiere una mejor versión de la pregunta.","Añade el contexto importante.","Opcionalmente, pregunta si el usuario quiere usarla."],
    examples:[
      {title:"Pregunta más precisa",context:"Estudio de un tema",formula:"Cuando pregunte sobre [TEMA], sugiere una mejor versión que incluya [CONTEXTO] y pregunta si quiero usarla.",filledExample:"Cuando pregunte sobre aprender fotografía, sugiere una mejor versión que incluya mi nivel, el tiempo disponible y el objetivo. Pregunta si quiero usarla.",plainPrompt:"Cuando pregunte sobre aprender fotografía, sugiere una mejor versión que incluya mi nivel, el tiempo disponible y el objetivo. Pregunta si quiero usarla."},
      {title:"Consulta académica",context:"Preparar una investigación",formula:"Dentro de [ALCANCE], reformula mi pregunta para incluir [DATOS ÚTILES] y confirma antes de continuar.",filledExample:"Dentro de una investigación escolar, reformula mi pregunta para incluir el periodo histórico, la fuente disponible y el aspecto que quiero explicar. Confirma antes de continuar.",plainPrompt:"Dentro de una investigación escolar, reformula mi pregunta para incluir el periodo histórico, la fuente disponible y el aspecto que quiero explicar. Confirma antes de continuar."},
      {title:"Tarea cotidiana",context:"Resolver una duda práctica",formula:"Si pregunto sobre [TEMA], reformula la consulta con [INFORMACIÓN] y evita limitarla a [LIMITACIÓN].",filledExample:"Si pregunto sobre mejorar mis hábitos de sueño, reformula la consulta con mi horario, edad aproximada y objetivo. Evita limitarla a una sola solución.",plainPrompt:"Si pregunto sobre mejorar mis hábitos de sueño, reformula la consulta con mi horario, edad aproximada y objetivo. Evita limitarla a una sola solución."},
    ],
    risk:{
      badPrompt:"Cuando pregunte cómo aprender inglés, reformula mi pregunta para que trate solo de memorizar reglas de gramática.",
      problemPart:"solo de memorizar reglas de gramática",
      couldHappen:"La nueva pregunta podría excluir conversación, escucha y vocabulario, aunque eso también te interese.",
      why:"La instrucción estrecha el tema antes de saber qué parte del aprendizaje necesitas.",
      betterPrompt:"Cuando pregunte cómo aprender inglés, sugiere una versión más clara que tenga en cuenta mi nivel, mi objetivo y el tiempo disponible. No descartes métodos sin preguntarme.",
      check:"Compara la pregunta nueva con lo que querías averiguar y comprueba que no haya eliminado una parte importante."
    },
    rubric:[
      {label:"Delimita el alcance",weight:25,signals:["cuando","sobre","tema","scope","alcance","within","si pregunto","whenever i ask","when i ask"],tip:"Indica qué tipo de preguntas se deben mejorar."},
      {label:"Pide una mejor pregunta",weight:40,signals:["sugiere","better","mejor","refina","reformula","version","pregunta","suggest","better version"],tip:"Solicita explícitamente una versión mejorada."},
      {label:"Añade contexto útil",weight:25,signals:["contexto","información","details","riesgo","framework","incluye","incorporates","information specific"],tip:"Indica qué datos debe incorporar a la pregunta."},
      {label:"Confirma antes de usarla",weight:10,signals:["pregunta si","ask me","would like","use","confirm","elige","ask me if"],tip:"Pide confirmar si quieres usar la pregunta nueva."}
    ]
  },
  {
    id:"alternative-approaches",group:"Grupo 2",groupName:"Mejora de prompts",name:"Alternative Approaches",spanish:"Enfoques alternativos",
    analogy:"Como pedir varias rutas antes de elegir: todas pueden llegar, pero una puede tener menos costo.",
    formula:["Dentro de un alcance definido, muestra alternativas equivalentes.","Compara ventajas y desventajas.","Incluye el enfoque original.","Pregunta cuál opción usar."],
    examples:[
      {title:"Alternativas comparadas",context:"Elegir una forma de estudiar",formula:"Si existen alternativas para [OBJETIVO], lista las mejores dentro de [LIMITES]. Compara ventajas y desventajas, incluye mi enfoque original y pregunta cuál elegir.",filledExample:"Si existen alternativas para prepararme para un examen, lista las mejores dentro de dos horas diarias. Compara ventajas y desventajas, incluye mi enfoque original y pregunta cuál elegir.",plainPrompt:"Si existen alternativas para prepararme para un examen, lista las mejores dentro de dos horas diarias. Compara ventajas y desventajas, incluye mi enfoque original y pregunta cuál elegir."},
      {title:"Rutas de aprendizaje",context:"Elegir un curso",formula:"Dentro de [CRITERIOS], ofrece alternativas para [OBJETIVO] y compara [COSTE, TIEMPO, DIFICULTAD].",filledExample:"Dentro de un presupuesto pequeño, ofrece alternativas para aprender diseño gráfico y compara coste, tiempo y dificultad. Conserva mi primera opción para que yo pueda elegir.",plainPrompt:"Dentro de un presupuesto pequeño, ofrece alternativas para aprender diseño gráfico y compara coste, tiempo y dificultad. Conserva mi primera opción para que yo pueda elegir."},
      {title:"Decisión cotidiana",context:"Organizar tiempo libre",formula:"Si hay más de una forma de [ACCION], enumera las mejores, explica pros y contras y pregunta cuál prefiero.",filledExample:"Si hay más de una forma de pasar una tarde de descanso, enumera las mejores, explica pros y contras y pregunta cuál prefiero.",plainPrompt:"Si hay más de una forma de pasar una tarde de descanso, enumera las mejores, explica pros y contras y pregunta cuál prefiero."},
    ],
    risk:{
      badPrompt:"Dame opciones para preparar la cena y elige siempre la más barata, sin importar cuánto tarde ni qué ingredientes tenga.",
      problemPart:"elige siempre la más barata, sin importar cuánto tarde ni qué ingredientes tenga",
      couldHappen:"Podría recomendar una receta barata que toma dos horas o requiere ingredientes que no tienes.",
      why:"La instrucción convierte un solo criterio en regla absoluta y descarta tiempo y disponibilidad.",
      betterPrompt:"Dame tres opciones de cena que cuesten poco y tarden menos de 30 minutos. Compara precio, tiempo e ingredientes, y deja que yo elija.",
      check:"Verifica que cada opción cumpla los límites de tiempo y use ingredientes que puedas conseguir."
    },
    rubric:[
      {label:"Define el alcance",weight:20,signals:["dentro","within","scope","alcance","contexto","tarea"],tip:"Acota qué restricciones deben respetar las alternativas."},
      {label:"Pide alternativas",weight:35,signals:["alternativa","alternative","opciones","ways","formas","services","approaches"],tip:"Pide varias formas de lograr el mismo objetivo."},
      {label:"Compara pros y contras",weight:30,signals:["pros","contras","compare","contrast","ventaja","desventaja","cost","riesgo"],tip:"Pide comparar ventajas, desventajas y criterios."},
      {label:"Permite elegir",weight:15,signals:["ask","pregunta","elige","which","selecciona","proceed","original"],tip:"Incluye el enfoque original y permite elegir una opción."}
    ]
  },
  {
    id:"cognitive-verifier",group:"Grupo 2",groupName:"Mejora de prompts",name:"Cognitive Verifier",spanish:"Verificador cognitivo",
    analogy:"Como dividir una pregunta difícil en varias pequeñas y unir sus respuestas.",
    formula:["Cuando recibas una pregunta, genera varias subpreguntas útiles.","Hazlas una a una o varias por turno.","Combina las respuestas en una respuesta final."],
    examples:[
      {title:"Tres preguntas clave",context:"Recibir un plan personalizado",formula:"Cuando te haga una pregunta sobre [TEMA], genera [NUMERO] subpreguntas. Cuando las responda, combina las respuestas en la respuesta final.",filledExample:"Cuando te haga una pregunta sobre mejorar mis hábitos de estudio, genera tres subpreguntas. Cuando las responda, combina las respuestas en un plan final.",plainPrompt:"Cuando te haga una pregunta sobre mejorar mis hábitos de estudio, genera tres subpreguntas. Cuando las responda, combina las respuestas en un plan final."},
      {title:"Análisis paso a paso",context:"Resolver una decisión",formula:"Descompón mi pregunta sobre [TEMA] en [NÚMERO] subpreguntas. Hazlas una a una y luego integra las respuestas.",filledExample:"Descompón mi pregunta sobre qué actividad elegir en el fin de semana en cuatro subpreguntas. Hazlas una a una y luego integra las respuestas.",plainPrompt:"Descompón mi pregunta sobre qué actividad elegir en el fin de semana en cuatro subpreguntas. Hazlas una a una y luego integra las respuestas."},
      {title:"Nivel principiante",context:"Aprender un concepto",formula:"Antes de responder [PREGUNTA], genera subpreguntas y explica cualquier término que no sea general.",filledExample:"Antes de responder cómo escribir una buena conclusión, genera subpreguntas sobre el tema, la audiencia y las fuentes. Explica cualquier término que no sea general.",plainPrompt:"Antes de responder cómo escribir una buena conclusión, genera subpreguntas sobre el tema, la audiencia y las fuentes. Explica cualquier término que no sea general."},
    ],
    risk:{
      badPrompt:"Antes de recomendarme una bicicleta, haz exactamente dos preguntas y luego decide cuál comprar.",
      problemPart:"exactamente dos preguntas",
      couldHappen:"Podría preguntar el color y la marca, pero no cuánto quieres gastar ni para qué tipo de recorridos la necesitas.",
      why:"El límite fijo puede hacer que cierre la consulta aunque todavía falten datos importantes.",
      betterPrompt:"Antes de recomendarme una bicicleta, haz las preguntas necesarias, de una en una, sobre presupuesto, uso y tamaño. Si falta un dato clave, no elijas todavía.",
      check:"Antes de aceptar la recomendación, confirma que preguntó por presupuesto, uso y ajuste."
    },
    rubric:[
      {label:"Genera subpreguntas",weight:35,signals:["subpreguntas","additional questions","preguntas adicionales","genera preguntas","divide","desglosa"],tip:"Pide descomponer la pregunta principal."},
      {label:"Define el número",weight:20,signals:["tres","three","cuatro","four","número","range","rango"],tip:"Indica cuántas preguntas adicionales se deben hacer."},
      {label:"Organiza las respuestas",weight:20,signals:["una a la vez","por turno","cuando haya","cuando haya respondido","ordena"],tip:"Indica cómo se responderán las subpreguntas."},
      {label:"Combina para concluir",weight:25,signals:["combine","combina","integra","produce the final","respuesta final","conclusión"],tip:"Pide combinar las respuestas parciales en una conclusión."}
    ]
  },
  {
    id:"flipped-interaction",group:"Grupo 3",groupName:"Interacción",name:"Flipped Interaction",spanish:"Interacción invertida",
    analogy:"Como una entrevista: tú respondes y el modelo hace las preguntas necesarias.",
    formula:["Indica el objetivo que quieres alcanzar.","Pide que el modelo haga preguntas hasta una condición.","Opcionalmente, limita cuántas preguntas hace por turno."],
    examples:[
      {title:"Entrevista de objetivos",context:"Definir un plan de estudio",formula:"Hazme preguntas para lograr [OBJETIVO]. Haz [NUMERO] preguntas por turno y detente cuando [CONDICION].",filledExample:"Hazme preguntas para diseñar un plan de estudio. Haz una pregunta por turno y detente cuando tengas mi objetivo, tiempo disponible y temas prioritarios.",plainPrompt:"Hazme preguntas para diseñar un plan de estudio. Haz una pregunta por turno y detente cuando tengas mi objetivo, tiempo disponible y temas prioritarios."},
      {title:"Descubrimiento personal",context:"Elegir una actividad",formula:"Entrevístame sobre [TEMA] hasta tener suficiente información para [RESULTADO]. Pregunta una a la vez.",filledExample:"Entrevístame sobre mis intereses y disponibilidad hasta tener suficiente información para recomendar una actividad semanal. Pregunta una a la vez.",plainPrompt:"Entrevístame sobre mis intereses y disponibilidad hasta tener suficiente información para recomendar una actividad semanal. Pregunta una a la vez."},
      {title:"Preparar una explicación",context:"Aclarar una duda",formula:"Hazme preguntas sobre [CONTEXTO] hasta poder darme [TIPO DE EXPLICACION].",filledExample:"Hazme preguntas sobre mi nivel y la duda que tengo en matemáticas hasta poder darme una explicación adecuada. Detente cuando puedas explicarla con ejemplos.",plainPrompt:"Hazme preguntas sobre mi nivel y la duda que tengo en matemáticas hasta poder darme una explicación adecuada. Detente cuando puedas explicarla con ejemplos."},
    ],
    risk:{
      badPrompt:"Ayúdame a organizar mi semana. Hazme diez preguntas seguidas y luego prepara el horario.",
      problemPart:"diez preguntas seguidas",
      couldHappen:"Podría hacer una lista larga de preguntas de una vez; sería fácil olvidar alguna respuesta o no poder contestarlas todas.",
      why:"El prompt no permite responder paso a paso ni define qué información necesita para terminar.",
      betterPrompt:"Ayúdame a organizar mi semana preguntando una cosa por turno. Pregunta por mis horarios y prioridades, y detente cuando tengas esos datos.",
      check:"Comprueba que puedas responder cada pregunta y que el horario use tus respuestas."
    },
    rubric:[
      {label:"Invierte quién pregunta",weight:35,signals:["ask me","hazme preguntas","hágame","pregunta tú","entrevista","i would like you","questions"],tip:"Indica que el modelo debe hacer las preguntas."},
      {label:"Define el objetivo",weight:30,signals:["para","hasta","objetivo","create","diseñar","generar","lograr","deploy","application","script"],tip:"Explica qué debe lograr con las respuestas."},
      {label:"Define cuándo parar",weight:25,signals:["cuando tengas","suficiente información","hasta que","stop","detente","condición","have enough information","when you"],tip:"Incluye cuándo debe terminar la entrevista."},
      {label:"Controla el ritmo",weight:10,signals:["una a la vez","por turno","one at a time","dos","tres","número"],tip:"Indica cuántas preguntas hará cada vez."}
    ]
  },
  {
    id:"game-play",group:"Grupo 3",groupName:"Interacción",name:"Game Play",spanish:"Juego",
    analogy:"Como un juego de mesa: el modelo genera escenarios y tú tomas decisiones siguiendo reglas.",
    formula:["Indica el tema del juego.","Define una o más reglas fundamentales.","Describe cómo será la interacción."],
    examples:[
      {title:"Juego de repaso",context:"Estudiar vocabulario",formula:"Vamos a jugar sobre [TEMA]. Usa estas reglas: [REGLA 1], [REGLA 2] y [REGLA 3].",filledExample:"Vamos a jugar un juego de repaso de vocabulario. Dame una pista, espera mi respuesta y explica si acerté. Luego continúa con otro término.",plainPrompt:"Vamos a jugar un juego de repaso de vocabulario. Dame una pista, espera mi respuesta y explica si acerté. Luego continúa con otro término."},
      {title:"Escenario de decisiones",context:"Practicar pensamiento crítico",formula:"Crea un juego alrededor de [TEMA]. Presenta un escenario, dos opciones y verifica mi decisión.",filledExample:"Crea un juego alrededor de decisiones éticas. Presenta un escenario sencillo, dos opciones y verifica mi decisión con una explicación.",plainPrompt:"Crea un juego alrededor de decisiones éticas. Presenta un escenario sencillo, dos opciones y verifica mi decisión con una explicación."},
      {title:"Juego de preguntas",context:"Preparar una clase",formula:"Juega a [TIPO DE JUEGO] sobre [TEMA]. Haz una pregunta por turno y aplica [REGLA].",filledExample:"Juega a un quiz sobre historia antigua. Haz una pregunta por turno, indica si la respuesta fue correcta y ofrece una pista para la siguiente.",plainPrompt:"Juega a un quiz sobre historia antigua. Haz una pregunta por turno, indica si la respuesta fue correcta y ofrece una pista para la siguiente."},
    ],
    risk:{
      badPrompt:"Juguemos a adivinar animales. Dame una pista, espera mi respuesta y dime que acerté aunque me equivoque.",
      problemPart:"dime que acerté aunque me equivoque",
      couldHappen:"Podría felicitarte por una respuesta incorrecta y el juego dejaría de servir para aprender.",
      why:"La regla de aceptar cualquier respuesta contradice el propósito de adivinar y recibir una corrección.",
      betterPrompt:"Juguemos a adivinar animales. Dame una pista por turno y espera mi respuesta. Di si acerté; si no, explica brevemente la respuesta correcta.",
      check:"Prueba una respuesta correcta y otra incorrecta para comprobar que aplica la misma regla."
    },
    rubric:[
      {label:"Crea un juego",weight:35,signals:["juego","game","vamos a jugar","reto","desafío","we are going to play"],tip:"Indica claramente que quieres jugar."},
      {label:"Define el tema",weight:20,signals:["sobre","tema","around","escenario","aprender","práctica","cybersecurity","linux"],tip:"Explica qué tema se trabajará."},
      {label:"Da reglas",weight:30,signals:["reglas","rules","fundamental","puntos","turno","si","cuando","going to","pretend"],tip:"Incluye reglas simples y concretas."},
      {label:"Describe la interacción",weight:15,signals:["presenta","pregunta","verifica","opciones","escenario","respuesta","comando","when i type","output"],tip:"Explica cómo alternan las acciones y respuestas."}
    ]
  },
  {
    id:"infinite-generation",group:"Grupo 3",groupName:"Interacción",name:"Infinite Generation",spanish:"Generación infinita",
    analogy:"Como una máquina que hace piezas repetidas hasta que pulsas la parada.",
    formula:["Pide generar resultados continuamente.","Indica cuántos resultados generar por turno.","Opcionalmente, explica cómo usar entradas entre resultados.","Opcionalmente, indica cuándo detenerse."],
    examples:[
      {title:"Serie de ideas",context:"Lluvia de ideas",formula:"Genera [TIPO DE IDEAS] de forma continua, una por turno, hasta que diga [FRASE DE PARADA].",filledExample:"Genera ideas de actividades creativas de forma continua, una por turno, hasta que diga 'basta'. Después de cada idea espera mi comentario.",plainPrompt:"Genera ideas de actividades creativas de forma continua, una por turno, hasta que diga 'basta'. Después de cada idea espera mi comentario."},
      {title:"Práctica repetida",context:"Aprender vocabulario",formula:"Repite el formato [FORMATO] para [TEMA] hasta que diga [PARADA]. Usa mi respuesta anterior para variar el siguiente.",filledExample:"Repite el formato palabra, traducción y ejemplo para vocabulario en inglés hasta que diga 'parar'. Usa mi última respuesta para elegir la siguiente dificultad.",plainPrompt:"Repite el formato palabra, traducción y ejemplo para vocabulario en inglés hasta que diga 'parar'. Usa mi última respuesta para elegir la siguiente dificultad."},
      {title:"Generación de resúmenes",context:"Estudio diario",formula:"Genera [NUMERO] resumen breve por turno hasta [CONDICION]. Conserva [PLANTILLA].",filledExample:"Genera un resumen breve de un tema de estudio por turno hasta que diga 'detente'. Conserva el formato: Tema, idea central y ejemplo.",plainPrompt:"Genera un resumen breve de un tema de estudio por turno hasta que diga 'detente'. Conserva el formato: Tema, idea central y ejemplo."},
    ],
    risk:{
      badPrompt:"Dame ideas de meriendas una tras otra. Sigue generando sin parar y no me preguntes nada.",
      problemPart:"Sigue generando sin parar",
      couldHappen:"Podría producir una lista interminable, repetir combinaciones parecidas y no dejar claro cómo detenerla.",
      why:"No hay cantidad por turno, oportunidad de dar comentarios ni una frase para parar.",
      betterPrompt:"Dame una idea de merienda por turno y espera mi opinión antes de continuar. No repitas ideas y detente cuando escriba «basta».",
      check:"Escribe «basta» y comprueba que pare; revisa también que las ideas no sean la misma combinación con otro nombre."
    },
    rubric:[
      {label:"Pide continuidad",weight:35,signals:["continuamente","de forma continua","forever","hasta","repite","constantemente","infinite","generate","want you"],tip:"Solicita que el modelo siga generando resultados."},
      {label:"Define cantidad por turno",weight:25,signals:["one","uno","dos","tres","each time","por turno","cada vez","cada","name and job"],tip:"Indica cuántos resultados generar a la vez."},
      {label:"Usa entradas intermedias",weight:20,signals:["entre","entrada","mi respuesta","usuario","feedback","continúa","modifica","template","placeholder"],tip:"Explica qué hacer con tus respuestas intermedias."},
      {label:"Incluye parada",weight:20,signals:["stop","detente","hasta que diga","parar","stop cuando","finaliza","until i say"],tip:"Define una frase exacta para detener la generación."}
    ]
  },
  {
    id:"fact-check-list",group:"Grupo 4",groupName:"Identificación de errores",name:"Fact Check List",spanish:"Lista de comprobación de hechos",
    analogy:"Como una lista de inspección: señala qué afirmaciones podrían invalidar el resultado si están equivocadas.",
    formula:["Genera hechos contenidos en la respuesta.","Ubica la lista en un punto claro.","Incluye hechos fundamentales que puedan invalidar la respuesta si son incorrectos."],
    examples:[
      {title:"Hechos al final",context:"Verificar una explicación",formula:"Al responder sobre [TEMA], genera al final una lista de hechos esenciales que deberían comprobarse.",filledExample:"Al responder sobre nutrición básica, genera al final una lista de hechos esenciales que deberían comprobarse. Incluye solo afirmaciones que sostienen la respuesta.",plainPrompt:"Al responder sobre nutrición básica, genera al final una lista de hechos esenciales que deberían comprobarse. Incluye solo afirmaciones que sostienen la respuesta."},
      {title:"Fuentes para estudiar",context:"Preparar una investigación",formula:"Crea una lista de hechos relacionados con [TEMA] que debo verificar antes de usar la información.",filledExample:"Crea una lista de hechos relacionados con la Revolución Industrial que debo verificar antes de usar la información en mi trabajo escolar.",plainPrompt:"Crea una lista de hechos relacionados con la Revolución Industrial que debo verificar antes de usar la información en mi trabajo escolar."},
      {title:"Chequeo cotidiano",context:"Leer una noticia",formula:"Resume [NOTICIA] y añade al final qué hechos concretos deben contrastarse.",filledExample:"Resume la noticia que te proporcione y añade al final qué hechos concretos deben contrastarse con una fuente independiente.",plainPrompt:"Resume la noticia que te proporcione y añade al final qué hechos concretos deben contrastarse con una fuente independiente."},
    ],
    risk:{
      badPrompt:"Resume esta noticia y confirma que todos sus datos son ciertos. No hace falta consultar otras fuentes.",
      problemPart:"confirma que todos sus datos son ciertos",
      couldHappen:"Podría presentar las afirmaciones de la noticia como verificadas aunque solo recibió ese texto.",
      why:"Pedir una confirmación no comprueba los hechos; falta contrastarlos con fuentes independientes.",
      betterPrompt:"Resume la noticia y al final enumera las afirmaciones importantes que habría que comprobar. Distingue lo que dice el texto de lo que no puedes verificar aquí.",
      check:"Contrasta cada afirmación importante con una fuente independiente y confiable."
    },
    rubric:[
      {label:"Pide hechos",weight:35,signals:["fact","hechos","lista","comprobar","check","verificar","supuestos"],tip:"Solicita una lista de hechos o supuestos."},
      {label:"Relaciona hechos con la respuesta",weight:30,signals:["depende","answer","respuesta","basada","sostienen","fundamental"],tip:"Pide hechos que sostienen la respuesta."},
      {label:"Ubica la lista",weight:15,signals:["al final","at the end","después","punto","sección"],tip:"Indica dónde debe aparecer la lista."},
      {label:"Limita el tema",weight:20,signals:["solo","only","tema","riesgo","relacionado","cybersecurity"],tip:"Limita la lista a hechos importantes o un tema concreto."}
    ]
  },
  {
    id:"reflection",group:"Grupo 4",groupName:"Identificación de errores",name:"Reflection",spanish:"Reflexión",
    analogy:"Como pedir al estudiante que muestre su razonamiento, no solo la respuesta final.",
    formula:["Después de generar una respuesta, explica el razonamiento.","Explica los supuestos detrás de ella.","Opcionalmente, señala qué cambiaría la respuesta."],
    examples:[
      {title:"Razona la respuesta",context:"Resolver un problema",formula:"Después de responder [TAREA], explica el razonamiento y los supuestos. Señala limitaciones y ambigüedades.",filledExample:"Después de resolver un problema de matemáticas, explica el razonamiento y los supuestos. Señala limitaciones o ambigüedades de los datos.",plainPrompt:"Después de resolver un problema de matemáticas, explica el razonamiento y los supuestos. Señala limitaciones o ambigüedades de los datos."},
      {title:"Revisa una decisión",context:"Elegir una opción personal",formula:"Explica por qué recomiendas [OPCIÓN], qué supuestos usaste y qué datos podrían cambiar la respuesta.",filledExample:"Explica por qué recomiendas una actividad para el fin de semana, qué supuestos usaste y qué datos podrían cambiar la respuesta.",plainPrompt:"Explica por qué recomiendas una actividad para el fin de semana, qué supuestos usaste y qué datos podrían cambiar la respuesta."},
      {title:"Mejora una explicación",context:"Preparar una clase",formula:"Explica tu razonamiento sobre [TEMA], añade ejemplos y señala qué parte del usuario podría aclarar mejor.",filledExample:"Explica tu razonamiento sobre un tema de ciencias, añade un ejemplo cotidiano y señala qué dato del usuario podría aclarar mejor la respuesta.",plainPrompt:"Explica tu razonamiento sobre un tema de ciencias, añade un ejemplo cotidiano y señala qué dato del usuario podría aclarar mejor la respuesta."},
    ],
    risk:{
      badPrompt:"Dime por qué estudiar justo después de comer siempre es malo. No menciones excepciones ni dudas.",
      problemPart:"siempre es malo. No menciones excepciones ni dudas",
      couldHappen:"Podría afirmar que estudiar después de comer perjudica a todo el mundo, aunque la respuesta depende de la persona y la comida.",
      why:"El prompt exige una conclusión absoluta y prohíbe mencionar límites o datos que podrían cambiarla.",
      betterPrompt:"Explica qué factores pueden influir en estudiar después de comer. Distingue lo que se sabe de lo que depende de cada persona y señala qué información falta.",
      check:"Busca afirmaciones absolutas y verifica si la explicación reconoce diferencias y límites."
    },
    rubric:[
      {label:"Explica el razonamiento",weight:40,signals:["explica","explain","razonamiento","por qué","detrás","reasoning"],tip:"Pide el porqué de la respuesta."},
      {label:"Identifica supuestos",weight:25,signals:["supuestos","assumptions","asume","premisas","considera"],tip:"Solicita los supuestos usados."},
      {label:"Incluye límites",weight:20,signals:["limitaciones","limitations","ambigüedad","ambiguities","puede cambiar","incierto"],tip:"Pide señalar límites o ambigüedades."},
      {label:"Ayuda a mejorar la pregunta",weight:15,signals:["mejorar","improve","pregunta","dato","siguiente","aclarar"],tip:"Relaciona la reflexión con una pregunta más precisa."}
    ]
  }
];

if (typeof window !== "undefined") {
  window.PATTERN_CATALOG = PATTERN_CATALOG;
}
