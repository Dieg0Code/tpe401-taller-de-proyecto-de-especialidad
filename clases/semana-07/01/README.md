# Clase 18 - Semana 07 - Desarrollo agéntico: contexto, especificaciones y control para construir el sistema con agentes

- **Unidad:** 02 · Proyecto de especialidad innovador: propuesta de valor
- **Fecha:** Lunes 16 de noviembre de 2026
- **Duración:** 3 horas pedagógicas · 140 minutos (08:30 - 10:50), incluida una pausa de 10 minutos
- **Modalidad:** Presencial
- **Docente:** Diego Obando

Un **agente de programación** es un programa que usa un modelo de inteligencia artificial para
trabajar sobre un proyecto de software. Lee los archivos del proyecto, ejecuta comandos, modifica
el código y corre sus **pruebas** (programas que ejecutan una parte del sistema y comparan el
resultado obtenido con el esperado), sin que una persona escriba cada línea.

Aun así, cada **sesión** de trabajo, es decir, cada conversación nueva con el agente, parte sin
memoria del proyecto. El agente no sabe qué tecnologías usa el equipo, qué convenciones sigue
(los acuerdos sobre cómo se nombra, se ordena y se escribe el código), cómo debe verse la
aplicación ni qué **historia de usuario** toca construir ahora. Una historia de usuario es la
descripción de algo que una persona necesita hacer con el sistema. Lo que no está escrito en el
proyecto o en la conversación no existe para el agente, y entonces lo completa suponiendo.

La sesión recorre las piezas con que hoy se le entrega ese contexto a un agente y se controla su
trabajo: los archivos de instrucciones del repositorio (`AGENTS.md`), la descripción del sistema
visual (`DESIGN.md`), las habilidades reutilizables (*skills*), el desarrollo guiado por
especificaciones (SDD) y los mecanismos que amplían o limitan lo que un agente puede hacer:
conexiones con herramientas externas (MCP), subagentes y *hooks*. Todas responden a la misma
pregunta: **¿qué tiene que estar escrito para que un agente construya lo correcto, y cómo se
comprueba que lo hizo?**

Los equipos usan agentes distintos: **Codex**, de la empresa OpenAI; **Antigravity**, de Google,
y **Claude Code**, de la empresa Anthropic. Las tres empresas desarrollan modelos de inteligencia
artificial y su propio agente de programación. La clase no depende de uno en particular: los
archivos y el procedimiento son los mismos, y donde una herramienta cambia un nombre o una
ubicación, se indica.

El ejemplo conductor es una **ferretería ficticia de Osorno** que recibe pedidos por WhatsApp y
los anota en un cuaderno. Su sistema permite registrar pedidos y consultar su estado. El
procedimiento es el mismo que cada equipo puede aplicar a su propio proyecto durante la segunda
parte de la construcción del sistema.

---

# Objetivos de la Clase

## Objetivo General

Al finalizar esta sesión, el estudiante será capaz de preparar el repositorio de su proyecto para
trabajar con un agente de programación, escribiendo el contexto que el agente necesita y una
especificación de la próxima historia de usuario, y de supervisar el resultado, comprobando con
pruebas y revisión humana que el cambio cumple lo especificado.

## Objetivos Específicos

1. **Explicar cómo trabaja un agente de programación**, distinguiéndolo del autocompletado y del
   chat, y describiendo su ciclo de reunir contexto, actuar y verificar el resultado, junto con
   el límite que impone su contexto.
2. **Distinguir la función de los archivos de contexto de un repositorio**: las instrucciones de
   trabajo (`AGENTS.md`), el sistema visual (`DESIGN.md`) y las habilidades reutilizables
   (*skills*), indicando qué pregunta responde cada uno y cuándo lo lee el agente.
3. **Aplicar el desarrollo guiado por especificaciones (SDD) a una historia de usuario**,
   transformándola en requisitos, un diseño técnico y tareas pequeñas antes de pedir la
   implementación.
4. **Reconocer qué agregan y qué riesgos introducen las conexiones con herramientas externas
   (MCP), los subagentes y los *hooks***, explicando qué permisos otorga cada uno y qué controles
   conviene mantener.
5. **Describir cómo se supervisa un cambio hecho por un agente**, identificando la evidencia que
   debe quedar registrada (la especificación entregada, las pruebas ejecutadas y el resultado
   observado) y las decisiones que el equipo debe poder explicar como propias.

---

# Mapa de la Clase

## Siglas para leer el recorrido

| Sigla | Nombre completo | Significado en esta clase | Fuente |
| --- | --- | --- | --- |
| **IA** | Inteligencia artificial | Campo que desarrolla sistemas capaces de realizar tareas como comprender lenguaje o generar texto y código. En esta clase interesa una de sus aplicaciones: los modelos de lenguaje. | — |
| **LLM** | *Large Language Model*: modelo de lenguaje de gran tamaño | Modelo entrenado con grandes volúmenes de texto que genera respuestas a partir de lo que recibe. Es el «cerebro» de un agente de programación. | [Anthropic, construir agentes efectivos](https://www.anthropic.com/engineering/building-effective-agents) |
| **SDD** | *Spec-Driven Development*: desarrollo guiado por especificaciones | Forma de trabajo en que primero se escribe y revisa qué debe hacer el software, y después se pide implementarlo. | [GitHub, Spec Kit](https://github.com/github/spec-kit) |
| **MCP** | *Model Context Protocol*: protocolo de contexto de modelos | Estándar abierto para conectar un agente con herramientas y fuentes de datos externas, como una base de datos o un navegador. | [Model Context Protocol, introducción](https://modelcontextprotocol.io/docs/getting-started/intro) |
| **HTTP** | *Hypertext Transfer Protocol*: protocolo de transferencia de hipertexto | Reglas con que el navegador y el servidor se comunican: el navegador envía una **petición** y el servidor devuelve una **respuesta**. | [MDN, HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) |
| **SQL** | *Structured Query Language*: lenguaje de consultas estructuradas | Lenguaje con que se consultan y modifican los datos de una base de datos relacional, como la de la ferretería. | [MDN, SQL](https://developer.mozilla.org/en-US/docs/Glossary/SQL) |
| **JSON** | *JavaScript Object Notation*: notación de objetos de JavaScript | Formato de texto para intercambiar datos entre programas, con pares `"nombre": valor` entre llaves `{ }` y listas entre corchetes `[ ]`. | [MDN, JSON](https://developer.mozilla.org/en-US/docs/Glossary/JSON) |
| **YAML** | *YAML Ain't Markup Language*: «YAML no es un lenguaje de marcado»; el nombre se contiene a sí mismo | Formato de texto para escribir datos de configuración con pares `clave: valor`, ordenados por sangría (los espacios al inicio de cada línea). | [YAML](https://yaml.org/) |

Los nombres permiten ubicar cada tema en el mapa; su funcionamiento se desarrolla en los bloques
correspondientes.

## Términos que usa toda la clase

| Término | Significado |
| --- | --- |
| **Agente de programación** | Programa que usa un modelo de lenguaje para trabajar sobre un proyecto: lee archivos, ejecuta comandos, modifica el código y comprueba el resultado. |
| **Repositorio** | La carpeta del proyecto con todos sus archivos y el historial de sus cambios. |
| **Git** | Sistema de control de versiones: guarda cada versión de los archivos del repositorio y permite ver qué cambió entre una y otra. |
| **Terminal** | Ventana en que se escriben instrucciones de texto para que el computador las ejecute. |
| **Comando** | Una instrucción escrita en la terminal, como `npm test`. |
| **Prueba** (prueba automatizada) | Código que ejecuta una parte del sistema y compara el resultado obtenido con el esperado. Si coinciden, la prueba **pasa**; si no, **falla**. |
| **Sesión** | Una conversación de trabajo con el agente, desde que se abre hasta que se cierra. |
| **Historia de usuario** | Descripción de algo que una persona necesita hacer con el sistema y para qué. Se desarrolla en el Bloque 3. |
| **Funcionalidad** | Algo que el sistema permite hacer, como filtrar los pedidos por estado. |
| **Convenciones** | Acuerdos del equipo sobre cómo se nombra, se ordena y se escribe el código. |
| **Regla de negocio** | Condición que impone la organización, como cuáles son los estados posibles de un pedido. |
| **Formato o estándar abierto** | Una forma de escribir archivos o de conectar programas cuya descripción es pública: cualquiera puede leerla y usarla sin pedir permiso ni pagar. |
| **Carpeta raíz** | La carpeta principal del repositorio, la que contiene a todas las demás. |
| **Carpeta oculta** | Una carpeta cuyo nombre empieza con un punto, como `.agents/`. El sistema operativo no la muestra por defecto, pero existe y los agentes la leen. |

## El sistema de la ferretería, en piezas

Los ejemplos de la clase usan una aplicación web ficticia. Estas son sus piezas:

| Pieza | Qué es en la ferretería |
| --- | --- |
| **Pantalla** | Lo que la persona del mesón ve en el navegador: la lista de pedidos, los botones y los mensajes. |
| **Servidor** | El programa que recibe las peticiones del navegador, aplica las reglas y consulta la base de datos. Está escrito en JavaScript. |
| **Node.js** | El entorno que ejecuta JavaScript fuera del navegador; con él funciona el servidor. Fuente: [Node.js](https://nodejs.org/en/about). |
| **Express** | Una biblioteca de Node.js para crear las rutas del servidor. Fuente: [Express](https://expressjs.com/). |
| **Ruta** | Una dirección del servidor que atiende un tipo de petición. `GET /pedidos` es la ruta que devuelve la lista de pedidos. **`GET`** es el tipo de petición que se usa para obtener datos sin modificarlos. |
| **Base de datos** | Donde se guardan los pedidos. La ferretería usa **SQLite**, una base de datos que se guarda completa en un solo archivo: `data/ferreteria.db`. Fuente: [SQLite](https://sqlite.org/about.html). |
| **Consulta** | Una instrucción SQL que el servidor envía a la base de datos, por ejemplo, para obtener los pedidos de un estado. |
| **Estados de un pedido** | `pendiente`, `en_preparacion` y `listo_para_retiro`. Así se guardan, sin tildes ni espacios; en la pantalla se muestran como «pendiente», «en preparación» y «listo para retiro». |
| **Código de estado** | El número con que el servidor indica el resultado de una petición: **`200`** significa que se resolvió correctamente y **`400`**, que la petición no es válida. Fuente: [MDN, códigos de estado](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status). |
| **npm** | El gestor de paquetes de Node.js. `npm install` descarga las **dependencias** (las bibliotecas que el proyecto necesita, como Express); `npm test` ejecuta las pruebas. Fuente: [npm](https://docs.npmjs.com/about-npm). |
| **`http://localhost:3000`** | La dirección del servidor cuando se ejecuta en el propio computador: `localhost` significa «este mismo equipo» y `3000` es el número de **puerto**, la entrada por la que el servidor recibe las peticiones. |

## Distribución de la sesión

La pregunta que guía la sesión es: **¿qué tiene que estar escrito para que un agente construya lo
correcto, y cómo se comprueba que lo hizo?**

| Horario | Duración | Bloque | Recorrido |
| --- | --- | --- | --- |
| 08:30 - 08:40 | 10 min | **Encuadre** | La pregunta de la sesión y el recorrido de la sesión: de lo que el agente necesita saber a cómo se comprueba lo que hizo. |
| 08:40 - 09:15 | 35 min | **1. Qué es un agente y por qué el contexto lo decide todo** | Autocompletado, chat y agente. El ciclo de trabajo de un agente: reunir contexto, actuar y verificar. La ventana de contexto, su límite y lo que el agente no sabe al empezar una sesión. |
| 09:15 - 09:50 | 35 min | **2. Los archivos de contexto del repositorio** | Instrucciones de trabajo (`AGENTS.md`), sistema visual (`DESIGN.md`) y habilidades reutilizables (*skills*): qué responde cada uno, qué contiene y cuándo lo lee el agente. |
| 09:50 - 10:00 | 10 min | **Pausa** | Descanso. |
| 10:00 - 10:35 | 35 min | **3. Especificar antes de programar y controlar lo que el agente puede hacer** | Desarrollo guiado por especificaciones (SDD): de la historia de usuario a requisitos, diseño y tareas. Conexiones con herramientas externas (MCP), subagentes y *hooks*: qué agregan, qué permisos otorgan y qué riesgos introducen. |
| 10:35 - 10:45 | 10 min | **4. Supervisar el trabajo del agente** | Cómo se revisa un cambio hecho por un agente: qué pruebas se ejecutaron, qué comprueban y qué decisiones contiene. La evidencia que deja el cambio y la autoría del equipo. |
| 10:45 - 10:50 | 5 min | **Cierre: lo que tiene que estar escrito** | Síntesis de dónde queda escrito cada contexto, cómo se comprueba y el procedimiento completo. |

Cada cambio que se pide a un agente sigue el mismo procedimiento:

**Historia de usuario → contexto escrito → especificación → tareas pequeñas → el agente actúa →
pruebas y revisión humana → evidencia.**

Un cambio se considera terminado cuando existe una prueba de su comportamiento y el equipo puede
explicar cada decisión que contiene, no cuando el agente informa que terminó.

---

# Bloque 1 · Qué es un agente y por qué el contexto lo decide todo

**Duración:** 35 minutos · 08:40 - 09:15

**Objetivo:** distinguir un agente de programación de otras formas de usar IA al programar,
describir su ciclo de trabajo y explicar por qué la calidad de su resultado depende del contexto
que recibe.

## 1.1 Tres formas de usar IA al programar

Una **herramienta**, en este contexto, es una acción que el modelo puede pedir que se ejecute:
leer un archivo, buscar un texto en el proyecto, ejecutar un comando o consultar una página web.
El modelo decide cuál usar; el programa del agente la ejecuta y le devuelve el resultado al
modelo.

Anthropic distingue dos tipos de sistemas construidos con modelos de lenguaje:

> *«Workflows are systems where LLMs and tools are orchestrated through predefined code paths.
> Agents, on the other hand, are systems where LLMs dynamically direct their own processes and
> tool usage».*
>
> Traducción: los **flujos de trabajo** son sistemas en que los modelos de lenguaje y las
> herramientas se coordinan mediante caminos definidos de antemano en el código. Los **agentes**,
> en cambio, son sistemas en que el modelo de lenguaje dirige por sí mismo su proceso y el uso de
> las herramientas.

Fuente: [Anthropic, construir agentes efectivos](https://www.anthropic.com/engineering/building-effective-agents).

La diferencia se ve mejor con una misma tarea. En el sistema de la ferretería, se necesita que la
lista de pedidos se pueda filtrar por estado: «pendiente», «en preparación» o «listo para
retiro».

| Forma de uso | Qué recibe | Qué hace | Quién ejecuta y comprueba |
| --- | --- | --- | --- |
| **Autocompletado** | El archivo abierto y la línea que se está escribiendo | Sugiere la continuación de esa línea o de esa función | La persona acepta o rechaza cada sugerencia, ejecuta y prueba |
| **Chat** | La pregunta y el código que la persona pega en la conversación | Responde con una explicación o un bloque de código | La persona copia el código, lo ubica en el archivo correcto, ejecuta y prueba |
| **Agente** | La petición y acceso al repositorio y a la terminal | Busca los archivos que tratan los pedidos, los modifica, ejecuta las pruebas y corrige si fallan | El agente ejecuta y comprueba durante su trabajo; la persona revisa el cambio completo y decide si se acepta |

El **autocompletado** es la sugerencia que aparece mientras se escribe código en el editor y se
acepta con una tecla. El **chat** es una conversación con un modelo en una ventana aparte, en la
que se escribe una pregunta y se recibe una respuesta en texto.

El agente no es más inteligente que el chat: puede usar el mismo modelo. Lo que cambia es que
**actúa sobre el proyecto** y **observa el resultado de sus acciones**. Por eso su trabajo puede
abarcar varios archivos y varios pasos, y por eso también sus errores pueden abarcarlos.

## 1.2 El ciclo de trabajo de un agente

La documentación de Claude Code describe el trabajo de un agente en tres fases:

> *«When you give Claude a task, it works through three phases: gather context, take action, and
> verify results».*
>
> Traducción: cuando se le entrega una tarea, trabaja en tres fases: **reunir contexto**,
> **actuar** y **verificar los resultados**.

La misma documentación agrega que esas fases se mezclan: el agente vuelve a reunir contexto
cuando un resultado no es el esperado. Fuente:
[Claude Code, cómo funciona](https://code.claude.com/docs/en/how-claude-code-works). La fuente
describe un agente en particular; la definición de agente de la sección anterior es general y no
depende de la herramienta.

```text
            Petición: «agrega un filtro por estado a la lista de pedidos»
                                   │
                                   ▼
    ┌──────────────────► 1. Reunir contexto
    │                       Busca dónde se listan los pedidos, lee el modelo
    │                       de datos y las pruebas existentes
    │                              │
    │                              ▼
    │                    2. Actuar
    │                       Modifica la consulta, la ruta y la pantalla
    │                              │
    │                              ▼
    │                    3. Verificar los resultados
    │                       Ejecuta las pruebas y lee su salida
    │                              │
    └──── falla una prueba ────────┤
                                   │ las pruebas pasan
                                   ▼
                     Informa lo que hizo y lo que comprobó
```

El recorrido es **ilustrativo**: muestra el orden del ciclo con la tarea de la ferretería, no la
salida de una ejecución. El **modelo de datos** es la descripción de qué datos guarda el sistema
y cómo se relacionan; en la ferretería, por ejemplo, que cada pedido tiene un número y un estado.

La fase 3 es la que distingue un agente útil de uno que solo produce código. Anthropic señala que
es crucial que el agente obtenga, en cada paso, una **referencia real del entorno**
(*«ground truth from the environment»*), como el resultado de una herramienta o de ejecutar
código, para evaluar su avance. Fuente:
[Anthropic, construir agentes efectivos](https://www.anthropic.com/engineering/building-effective-agents).

En la práctica, eso significa que **un agente solo puede comprobar lo que el proyecto permite
comprobar**. Si el repositorio no tiene pruebas, o el agente no sabe con qué comando se ejecutan,
la fase 3 se reduce a releer su propio código.

| Qué hace bien un agente en este ciclo | Qué no conviene delegarle | Error frecuente |
| --- | --- | --- |
| Encontrar los archivos involucrados en un cambio y modificarlos de forma consistente | Decidir qué debe hacer el sistema ni si una regla del negocio es correcta | Aceptar «listo, las pruebas pasan» sin mirar qué pruebas se ejecutaron ni qué comprueban |
| Ejecutar las pruebas y corregir lo que falla | Aprobar su propio cambio | Pedir una funcionalidad completa en un solo mensaje y revisar solo si «se ve bien» |

## 1.3 El contexto: lo único que el agente sabe

La **ventana de contexto** es todo lo que el modelo tiene disponible al generar su siguiente
respuesta. En un agente de programación incluye, según la documentación de Claude Code, la
conversación, el contenido de los archivos leídos, la salida de los comandos, los archivos de
instrucciones del proyecto, las habilidades cargadas (las dos últimas se presentan en el
Bloque 2) y las instrucciones del sistema, que es el texto que el fabricante del agente le entrega
al modelo al comenzar. Esa información se mide en **tokens**: los fragmentos de texto en que el
modelo divide lo que recibe; una palabra puede ocupar uno o más tokens. La ventana admite una
cantidad limitada de tokens. Fuente:
[Claude Code, cómo funciona](https://code.claude.com/docs/en/how-claude-code-works).

Tres hechos se desprenden de las fuentes:

1. **Cada sesión empieza sin memoria de la anterior.** *«Each new session starts with a fresh
   context window, without the conversation history from previous sessions»*: cada sesión nueva
   comienza con una ventana de contexto vacía, sin el historial de las conversaciones anteriores.
   Lo que persiste entre sesiones es lo que está escrito en archivos que el agente lee al empezar.
   Fuente: [Claude Code, cómo funciona](https://code.claude.com/docs/en/how-claude-code-works).
2. **La ventana se llena y lo antiguo se puede perder.** A medida que se trabaja, el contexto se
   llena; cuando se resume para liberar espacio, las instrucciones dadas al inicio de la
   conversación pueden perderse. Fuente: la misma página.
3. **Más contexto no es mejor contexto.** Estudios con pruebas de búsqueda de un dato dentro de un
   texto largo encontraron que, a medida que aumenta la cantidad de tokens en la ventana, disminuye
   la capacidad del modelo para recordar con precisión la información que contiene. A ese efecto se
   le llama *context rot* (deterioro del contexto). Por eso Anthropic recomienda tratar el contexto
   como un **recurso finito** y buscar *«the smallest possible set of high-signal tokens that
   maximize the likelihood of some desired outcome»*: el conjunto más pequeño posible de
   información relevante que maximice la probabilidad del resultado buscado. Fuente:
   [Anthropic, ingeniería de contexto para agentes](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents).

La consecuencia para el equipo es directa: **lo que no está escrito, el agente lo supone**. Al
iniciar una sesión en el repositorio de la ferretería, el agente no sabe, entre otras cosas:

| Lo que el agente no sabe al empezar | Qué supone si nadie se lo dice | Dónde debería estar escrito |
| --- | --- | --- |
| Con qué comando se ejecutan las pruebas | Prueba comandos habituales o no ejecuta pruebas | Instrucciones del repositorio · Bloque 2 |
| Qué colores, tipografía y componentes usa la aplicación | Inventa un estilo distinto en cada pantalla | Sistema visual · Bloque 2 |
| Cómo se crea una ruta nueva con su prueba, paso a paso, como lo hace el equipo | Lo resuelve cada vez de una forma diferente | Habilidad reutilizable · Bloque 2 |
| Qué significa «listo para retiro» y qué casos debe cubrir el filtro | Elige una interpretación y la implementa sin preguntar | Especificación de la historia · Bloque 3 |

El trabajo del equipo con un agente deja de ser «escribir un buen mensaje» y pasa a ser **decidir
qué información necesita el agente, escribirla una vez en el lugar correcto y mantenerla
vigente**. A esa disciplina se le llama **ingeniería de contexto**: el conjunto de estrategias para
seleccionar y mantener la información que el modelo recibe mientras trabaja. Fuente:
[Anthropic, ingeniería de contexto para agentes](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents).

## Preguntas de comprobación

1. **Chat y agente:** si el chat y el agente usan el mismo modelo, ¿por qué el agente puede
   completar un cambio que abarca varios archivos?  
   **Pista:** mira la columna «Quién ejecuta y comprueba» de la tabla de las tres formas de uso.
2. **Verificar:** un agente informa «listo, el filtro funciona», pero el repositorio no tiene
   pruebas. ¿Qué pudo comprobar realmente?  
   **Pista:** busca qué necesita la fase 3 del ciclo para obtener una referencia real del entorno.
3. **Contexto:** el lunes el equipo le explicó al agente cómo se ejecutan las pruebas. El martes
   abre una sesión nueva y el agente no las ejecuta. ¿Qué ocurrió?  
   **Pista:** revisa qué persiste entre una sesión y otra.

## Lo que tenía que aparecer en tu respuesta

| Pregunta | Respuesta | Lo que revela |
| --- | --- | --- |
| 1 · Chat y agente | **El agente actúa sobre el repositorio con herramientas y observa el resultado de sus acciones; el chat solo responde con texto que la persona debe aplicar.** | La diferencia no está en el modelo, sino en el acceso al proyecto y en el ciclo de acción y verificación. |
| 2 · Verificar | **Solo pudo releer su propio código o, a lo sumo, comprobar que se ejecuta; sin pruebas no tiene una referencia real de que el filtro cumpla lo pedido.** | Las pruebas del proyecto no son solo para el equipo: son lo que permite que el agente compruebe su trabajo. |
| 3 · Contexto | **La explicación quedó en la conversación del lunes, y cada sesión nueva empieza sin ese historial; debía quedar escrita en un archivo del repositorio que el agente lee al empezar.** | Lo que se dice en una conversación se pierde; lo que se escribe en el repositorio se conserva para cualquier sesión y cualquier agente. |

Las respuestas se apoyan en [Anthropic, construir agentes efectivos](https://www.anthropic.com/engineering/building-effective-agents)
y [Claude Code, cómo funciona](https://code.claude.com/docs/en/how-claude-code-works).

**Puente al Bloque 2:** lo que el agente no sabe al empezar se resuelve escribiéndolo en el
repositorio. El siguiente bloque presenta los tres archivos con que un repositorio le entrega ese
contexto a cualquier agente: las instrucciones de trabajo, el sistema visual y las habilidades
reutilizables.

---

# Bloque 2 · Los archivos de contexto del repositorio

**Duración:** 35 minutos · 09:15 - 09:50

**Objetivo:** distinguir la función de las instrucciones de trabajo (`AGENTS.md`), el sistema
visual (`DESIGN.md`) y las habilidades reutilizables (*skills*), reconociendo qué contiene cada
uno, dónde se ubica y cuándo lo lee el agente.

## 2.1 Tres archivos, tres preguntas

Los tres archivos se escriben en **Markdown**, el formato de texto con marcas simples (`#` para
un título, `-` para una lista) que se usa en los `README.md`, los archivos con que se presenta un
proyecto. La extensión `.md` indica que un archivo está escrito en Markdown. Cada uno responde una
pregunta distinta sobre el proyecto:

| Archivo | Pregunta que responde | Qué contiene en la ferretería | Cuándo lo lee el agente |
| --- | --- | --- | --- |
| **`AGENTS.md`** | ¿Cómo se trabaja en este repositorio? | Comandos para instalar, ejecutar y probar; convenciones del código; lo que no se debe tocar | Al iniciar cada sesión, siempre |
| **`DESIGN.md`** | ¿Cómo se ve el producto? | Colores, tipografía, espaciado y componentes de la aplicación del mesón | Cuando el agente lo lee para construir o modificar una pantalla |
| **Skill (`SKILL.md`)** | ¿Cómo se hace esta tarea que se repite? | El procedimiento del equipo para agregar una ruta nueva con su prueba | Al inicio solo su nombre y su descripción; el resto, cuando la tarea lo requiere |

Un **componente** es una pieza visual que se repite en varias pantallas, como un botón o la
tarjeta de un pedido; el **espaciado** es la distancia entre los elementos de una pantalla.

Ninguno de los tres dice **qué construir ahora**: eso es la especificación de la historia de
usuario, que se trabaja en el Bloque 3. Estos archivos describen el proyecto; la especificación
describe un cambio.

## 2.2 `AGENTS.md`: las instrucciones de trabajo del repositorio

**Qué es.** El sitio oficial lo define como *«a simple, open format for guiding coding agents»*,
un formato abierto y simple para orientar a los agentes de programación, y propone pensarlo como
*«a README for agents»*: un `README` para agentes. El `README.md` explica el proyecto a una
persona; `AGENTS.md` reúne lo que un agente necesita para trabajar en él. No tiene campos
obligatorios: *«AGENTS.md is just standard Markdown»*: es Markdown común. Su desarrollo está a
cargo de la *Agentic AI Foundation*, que depende de la Linux Foundation, una organización sin
fines de lucro que administra proyectos de código abierto. Así, ninguna empresa es dueña del
formato. Fuente: [AGENTS.md](https://agents.md/).

**Qué contiene.** El sitio sugiere estas secciones: descripción del proyecto, comandos para
preparar y probar el proyecto, convenciones de estilo del código, instrucciones para las pruebas y
consideraciones de seguridad. Fuente: [AGENTS.md](https://agents.md/).

Un `AGENTS.md` para la ferretería podría ser el siguiente. El contenido es **didáctico**: el
proyecto, sus carpetas y sus comandos son ficticios.

```markdown
# Pedidos de la ferretería

Aplicación web para registrar los pedidos que llegan por WhatsApp
y consultar su estado. Servidor en Node.js con Express; base de datos SQLite.

## Comandos

- Instalar dependencias: `npm install`
- Ejecutar en desarrollo: `npm run dev` (abre http://localhost:3000)
- Ejecutar las pruebas: `npm test`

## Convenciones

- Las rutas del servidor están en `src/rutas/`, una por recurso.
- Toda consulta a la base de datos usa parámetros;
  nunca se arma SQL concatenando texto.
- Los estados de un pedido son exactamente:
  `pendiente`, `en_preparacion`, `listo_para_retiro`.

## Antes de terminar una tarea

- Ejecutar `npm test` y corregir hasta que todas las pruebas pasen.
- Si se agrega una ruta, se agrega también su prueba en `test/`.

## No hacer

- No modificar `data/ferreteria.db` directamente.
- No escribir claves ni contraseñas en el código; se leen desde el archivo `.env`.
```

Las piezas que nombra el ejemplo (Node.js, Express, SQLite, npm, rutas y `localhost:3000`) están
definidas en la tabla «El sistema de la ferretería, en piezas». Tres líneas necesitan más
explicación:

- `npm run dev` inicia el servidor en **modo de desarrollo**, que vuelve a cargarlo cada vez que
  cambia el código.
- «Toda consulta usa parámetros; nunca se arma SQL concatenando texto»: el dato que escribe una
  persona viaja **separado** de la instrucción SQL. Si se pegara (concatenara) dentro del texto de
  la instrucción, un dato malicioso podría cambiar lo que la instrucción hace.
- `.env` es un archivo que guarda los valores de configuración secretos y que **no** se sube al
  repositorio.

Cada línea responde a una pregunta que el agente no puede adivinar. Las instrucciones son
**concretas y comprobables**: «ejecutar `npm test`» se puede cumplir y verificar; «escribir buen
código» no. Y es breve: como el contexto es un recurso finito, un archivo extenso compite con el
código que el agente necesita leer. Codex, por ejemplo, admite por defecto hasta 32 KiB de estas
instrucciones, y Antigravity, 24 KB por archivo: en ambos casos, del orden de 24.000 a 32.000
letras. Fuentes:
[Codex, AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md) y
[Antigravity, reglas](https://antigravity.google/docs/rules).

**`AGENTS.md` no guarda secretos.** Un **secreto** es un dato que da acceso a algo: una
contraseña o una clave para usar un servicio externo. `AGENTS.md` es un archivo que Git guarda en
el repositorio, con todo su historial, y que el agente incluye en su contexto: una clave escrita ahí queda publicada en el historial y expuesta
al modelo. Lo que sí corresponde es indicar **dónde** se guardan los secretos y que no se
escriben en el código.

**Cómo lo lee cada agente.** El formato es el mismo, pero la ubicación y la forma de combinar
varios archivos cambian según la herramienta:

| Agente | Qué archivo lee | Si hay varios |
| --- | --- | --- |
| **Codex** | `AGENTS.md` en la raíz del proyecto y en cada carpeta hasta la carpeta de trabajo; además, uno global en `~/.codex` | Los une desde la raíz hacia la carpeta actual; el más cercano queda al final y prevalece. Fuente: [Codex, AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md) |
| **Antigravity** | `AGENTS.md` o `GEMINI.md` en la carpeta del espacio de trabajo y sus carpetas superiores; también reglas en `.agents/rules/` | Los acumula todos; no carga los de subcarpetas inferiores a la del espacio de trabajo. Fuente: [Antigravity, reglas](https://antigravity.google/docs/rules) |
| **Claude Code** | `CLAUDE.md`; lee `AGENTS.md` solo cuando no existe un `CLAUDE.md` en la carpeta de trabajo ni en las superiores | Para compartir un solo archivo, la documentación propone un `CLAUDE.md` que importe el otro con la línea `@AGENTS.md`. Fuente: [Claude Code, memoria](https://code.claude.com/docs/en/memory) |

Términos de la tabla:

- La **carpeta de trabajo** es la carpeta desde la que se abre el agente; las **carpetas
  superiores** son las que la contienen, hasta la carpeta raíz.
- Un archivo **global** vale para todos los proyectos de una persona, no solo para uno. Se guarda
  en su carpeta personal, que se escribe `~`. Así, `~/.codex` es la carpeta oculta `.codex`
  dentro de la carpeta personal.
- El **espacio de trabajo** es la carpeta que se abre en Antigravity.
- `GEMINI.md` es un nombre alternativo que Antigravity también lee, y `.agents/rules/` es una
  carpeta donde Antigravity admite **reglas**: archivos adicionales de instrucciones.
- **Importar** un archivo significa incluir su contenido dentro de otro. En Claude Code, la línea
  `@AGENTS.md` dentro de `CLAUDE.md` hace que se lea también `AGENTS.md`.

La documentación de Claude Code menciona otra opción, un **enlace simbólico**: un acceso directo
que hace que dos nombres de archivo apunten al mismo contenido. Pero advierte que, si alguien
trabaja en Windows, conviene usar la importación con `@AGENTS.md`. Fuente:
[Claude Code, memoria](https://code.claude.com/docs/en/memory).

Para un equipo que usa agentes distintos, eso significa escribir **un solo `AGENTS.md`** en la
raíz del repositorio y, si alguien usa Claude Code, agregar un `CLAUDE.md` que lo importe. Así las
instrucciones no se duplican ni se contradicen entre herramientas.

## 2.3 `DESIGN.md`: el sistema visual del producto

**Qué es.** Un formato creado por Google Labs, un equipo de Google, para su herramienta Stitch,
que diseña pantallas con IA. El formato
describe *«a visual identity to coding agents»*: la identidad visual de un producto para los
agentes de programación. Sin él, cada pantalla que genera un agente puede salir con colores,
tamaños y estilos distintos. Fuente: [DESIGN.md, repositorio oficial](https://github.com/google-labs-code/design.md).

**Estado.** El formato está en versión **alfa**, es decir, en una etapa temprana: su
especificación (el documento que define cómo se escribe el archivo) y su herramienta de revisión
siguen en desarrollo y pueden cambiar. Fuente:
[DESIGN.md, especificación](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md).

**Qué contiene.** Dos partes en un mismo archivo:

1. **Tokens de diseño**, entre dos líneas `---` al inicio del archivo, en formato YAML. Un
   **token de diseño** es un valor con nombre que se reutiliza en toda la aplicación: `primary`
   vale `#1F4E79` y cada botón principal usa `primary`, no el código del color. No es lo mismo que
   los tokens de texto del Bloque 1: la palabra es igual, el significado no. La especificación
   agrupa los tokens en `colors` (colores), `typography` (tipografía), `rounded` (redondeo de
   bordes), `spacing` (espaciado) y `components` (componentes). Los tokens son los valores que
   **mandan**: si la explicación y un token se contradicen, vale el token.
2. **Explicación en Markdown**, que dice cómo y cuándo aplicar esos valores. Sus secciones, todas
   opcionales y en este orden, son: *Overview* (descripción general), *Colors* (colores),
   *Typography* (tipografía), *Layout* (distribución en la pantalla), *Elevation & Depth*
   (elevación y profundidad: sombras y capas), *Shapes* (formas), *Components* (componentes) y
   *Do's and Don'ts* (qué hacer y qué no hacer).

Fuente: [DESIGN.md, especificación](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md).

Un `DESIGN.md` breve para la ferretería, también **didáctico**:

```markdown
---
version: alpha
name: Pedidos de la ferretería
colors:
  primary: "#1F4E79"
  secondary: "#F2A33A"
  tertiary: "#2E7D4F"
typography:
  h1:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: 700
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
rounded:
  md: 8px
spacing:
  md: 16px
---

## Overview

Herramienta de trabajo para el mesón: sobria y fácil
de leer de pie, a un metro de la pantalla.

## Colors

- primary: encabezados, botones principales y enlaces.
- secondary: pedidos en preparación.
- tertiary: pedidos listos para retiro.

## Do's and Don'ts

- Usar solo los colores definidos en este archivo.
- No usar el color como única señal de un estado: cada estado muestra también su nombre.
```

Cómo leer el ejemplo:

- `#1F4E79` es un color escrito en notación **hexadecimal**: después de `#`, tres pares de
  dígitos indican la cantidad de rojo, verde y azul. En el ejemplo, `primary` (`#1F4E79`) es un
  azul oscuro; `secondary` (`#F2A33A`), un naranja, y `tertiary` (`#2E7D4F`), un verde.
- `h1` y `body-md` son nombres de estilos de texto: `h1` para el título principal de una pantalla
  y `body-md` para el texto normal, de tamaño mediano.
- `Inter` es el nombre de una familia tipográfica. `px` (píxeles) es la unidad de los tamaños.
  `fontWeight: 700` corresponde a negrita y `400`, a texto normal.
- `md` (mediano) es el nombre de un valor: `rounded: md: 8px` define un redondeo de bordes
  mediano de 8 píxeles, y `spacing: md: 16px`, un espaciado mediano de 16 píxeles.

La última regla del ejemplo no es solo de estilo: una persona que no distingue bien el verde del
naranja no podría saber el estado de un pedido si el color fuera la única señal.

**Cómo se comprueba.** El formato incluye una herramienta de **revisión automática** (en inglés,
*lint*): un programa que lee el archivo y señala errores de forma sin que una persona tenga que
buscarlos. Detecta, entre otras cosas:

- **referencias rotas**: un valor que nombra otro token que no existe;
- **secciones fuera de orden**, respecto del orden que fija la especificación;
- **contraste insuficiente**: un texto cuyo color se distingue poco del fondo y cuesta leer.

Al terminar, la herramienta devuelve un **código de salida**, el número con que todo programa
informa cómo terminó: `0` si no encontró errores y `1` si los encontró. En Windows, la
documentación indica usar esta forma del comando:

```bash
npx -p @google/design.md designmd lint DESIGN.md
```

Cada parte del comando:

- `npx` es el ejecutor de paquetes de Node.js: descarga una herramienta y la ejecuta sin
  instalarla en el proyecto.
- `-p @google/design.md` indica el **paquete** que se descarga: el conjunto de archivos publicado
  con ese nombre.
- `designmd` es el programa que trae ese paquete; `lint` le pide revisar, y `DESIGN.md` es el
  archivo que se revisa.

Fuente: [DESIGN.md, repositorio oficial](https://github.com/google-labs-code/design.md).

Al revisar el ejemplo de la ferretería con ese comando, el 15 de noviembre de 2026, la salida fue:

```json
{
  "findings": [
    {
      "severity": "info",
      "message": "Design system defines 3 colors, 2 typography scales, 1 rounding level, 1 spacing token.",
      "rule": "token-summary"
    }
  ],
  "summary": {
    "errors": 0,
    "warnings": 0,
    "infos": 1
  }
}
```

La salida está en formato JSON. Se lee así: `findings` es la lista de hallazgos y `summary`, el
resumen. La revisión no encontró errores (`errors: 0`) ni advertencias (`warnings: 0`). El único
hallazgo es informativo (`severity: "info"`): un resumen de lo que define el archivo, que son 3
colores, 2 estilos de texto, 1 nivel de redondeo y 1 medida de espaciado. El comando terminó con
código de salida `0`.

**Un nombre, dos significados.** En el desarrollo guiado por especificaciones del Bloque 3 aparece
también un documento de **diseño técnico**, que en algunas herramientas se llama `design.md`.
Son documentos distintos: `DESIGN.md` describe **cómo se ve** el producto entero; el diseño técnico
describe **cómo se construye** un cambio específico.

## 2.4 *Skills*: procedimientos que el agente carga cuando los necesita

**Qué es.** *«Agent Skills are a lightweight, open format for extending AI agent capabilities with
specialized knowledge and workflows»*: las habilidades de agente son un formato abierto y liviano
para ampliar lo que un agente sabe hacer con conocimiento especializado y procedimientos. *«At its
core, a skill is a folder containing a SKILL.md file»*: una habilidad es una carpeta que contiene
un archivo `SKILL.md`. Fuente: [Agent Skills](https://agentskills.io/).

Codex, Antigravity y Claude Code declaran seguir este mismo estándar abierto. Fuentes:
[Codex, skills](https://learn.chatgpt.com/docs/build-skills),
[Antigravity, skills](https://antigravity.google/docs/skills) y
[Claude Code, skills](https://code.claude.com/docs/en/skills).

En esta clase, *skill* se traduce como **habilidad**. A partir de aquí se usan ambas palabras
para lo mismo.

**Qué contiene.** El archivo `SKILL.md` empieza con un encabezado entre dos líneas `---`, escrito
en YAML, con dos campos:

- `name`: el nombre de la habilidad, en minúsculas, números y guiones, igual al nombre de su
  carpeta.
- `description`: qué hace la habilidad y **cuándo usarla**. Es la parte más importante, porque el
  agente decide por ella si la carga.

Después del encabezado vienen las instrucciones. La carpeta puede incluir, además, `scripts/`
(programas breves que el agente ejecuta), `references/` (documentación de consulta) y `assets/` (plantillas
o datos). Fuente: [Agent Skills, especificación](https://agentskills.io/specification).
Antigravity toma el nombre de la carpeta si `name` no está escrito; el estándar lo pide de todos
modos, así que conviene escribirlo siempre. Fuente: [Antigravity, skills](https://antigravity.google/docs/skills).

Una habilidad didáctica para la ferretería, guardada en el archivo
`.agents/skills/nueva-ruta-con-prueba/SKILL.md`: es decir, dentro de la carpeta oculta `.agents`,
en la subcarpeta `skills`, en una carpeta con el nombre de la habilidad. En la descripción, el
texto continúa en las líneas siguientes porque empiezan con espacios; YAML las lee como parte
del mismo valor.

```markdown
---
name: nueva-ruta-con-prueba
description: Crear una ruta nueva del servidor junto con su prueba.
  Usar cuando una tarea pida agregar una operación nueva sobre
  pedidos, clientes o productos.
---

# Nueva ruta con su prueba

1. Escribir primero la prueba en `test/`, con un caso exitoso
   y un caso con datos inválidos.
2. Ejecutar `npm test` y confirmar que la prueba nueva falla.
3. Crear la ruta en `src/rutas/`, usando consultas con parámetros.
4. Ejecutar `npm test` hasta que todas las pruebas pasen.
5. Informar qué archivos se crearon y qué casos cubre la prueba.
```

El paso 2 de la habilidad pide confirmar que la prueba nueva **falla** antes de programar la
ruta. Así se comprueba que la prueba detecta la ausencia de la ruta; una prueba que pasa desde el
principio no demuestra nada sobre el código que se agregará después.

**Cómo se carga: divulgación progresiva.** *Divulgación progresiva* significa entregar la
información por partes, a medida que se necesita, en vez de toda al comienzo. Una habilidad no
ocupa el contexto completo desde el inicio. La especificación describe tres niveles:

| Nivel | Qué se carga | Cuándo | Tamaño aproximado |
| --- | --- | --- | --- |
| 1 · Metadatos | `name` y `description` de todas las habilidades | Al iniciar | ~100 tokens por habilidad |
| 2 · Instrucciones | El contenido completo de `SKILL.md` | Cuando la habilidad se activa | Menos de 5.000 tokens recomendados |
| 3 · Recursos | Archivos de `scripts/`, `references/` y `assets/` | Solo si se necesitan | Variable |

Fuente: [Agent Skills, especificación](https://agentskills.io/specification).

Los **metadatos** son datos que describen a otros datos: aquí, el nombre y la descripción que
dicen de qué trata la habilidad sin incluir sus instrucciones.

Así un repositorio puede tener muchas habilidades sin llenar el contexto: el agente solo sabe que
existen y las abre cuando una tarea coincide con su descripción. También se pueden **invocar**,
es decir, pedir de forma explícita, escribiendo su nombre en la conversación con el agente:
`/nombre-de-la-habilidad` en Antigravity y Claude Code, y `$nombre-de-la-habilidad` en Codex.
Fuentes: las tres documentaciones citadas arriba.

**Dónde se ubican.** Codex y Antigravity buscan las habilidades del proyecto en `.agents/skills/`;
Claude Code, en `.claude/skills/`. Fuentes: las mismas.

**¿Regla o habilidad?** La documentación de Antigravity propone un criterio:
*«Write a rule for constraints and invariants»* y *«Write a skill for multi-step workflows»*: se
escribe una regla para las restricciones y las condiciones que siempre deben cumplirse, y una
habilidad para los procedimientos de varios pasos. Las reglas, en este sentido, son las
instrucciones de `AGENTS.md` y de los archivos equivalentes. Fuente: [Antigravity, reglas](https://antigravity.google/docs/rules).
En la ferretería, «toda consulta usa parámetros» va en `AGENTS.md`; «cómo se crea una ruta con su
prueba» es una habilidad.

## 2.5 Qué aporta el agente y qué sigue siendo del equipo

| Qué puede hacer bien un agente | Qué no conviene delegarle | Error frecuente |
| --- | --- | --- |
| Proponer un primer borrador de `AGENTS.md` leyendo el repositorio: comandos, carpetas, dependencias | Decidir las convenciones del equipo, los estados válidos de un pedido o lo que no se debe tocar | Aceptar el borrador sin ejecutar cada comando que dice, y dejar instrucciones que ya no funcionan |
| Aplicar los tokens de `DESIGN.md` de forma consistente en cada pantalla | Decidir la identidad visual del producto ni si el contraste es suficiente para quien lo usa | Escribir `DESIGN.md` una vez y cambiar los colores en el código sin actualizarlo |
| Seguir los pasos de una habilidad cada vez que la tarea se repite | Definir el procedimiento que el equipo considera correcto | Escribir una descripción vaga, como «ayuda con rutas», que no permite saber cuándo usarla |

Los tres archivos tienen el mismo riesgo: **quedar desactualizados**. Un archivo de contexto que
contradice el código es peor que no tenerlo, porque el agente lo sigue con confianza.

## Preguntas de comprobación

1. **Ubicación de cada dato:** en la ferretería, ¿en cuál de los tres archivos va «el estado listo
   para retiro se muestra en verde» y en cuál «las pruebas se ejecutan con `npm test`»?  
   **Pista:** busca qué pregunta responde cada archivo en la tabla de la sección 2.1.
2. **Varios agentes:** un integrante del equipo usa Codex y otro usa Claude Code. ¿Cómo comparten
   las mismas instrucciones sin escribirlas dos veces?  
   **Pista:** revisa la fila de Claude Code en la tabla «Cómo lo lee cada agente».
3. **Habilidades y contexto:** si el repositorio tiene veinte habilidades, ¿por qué no llenan la
   ventana de contexto al iniciar la sesión?  
   **Pista:** mira qué se carga en el nivel 1 de la divulgación progresiva.

## Lo que tenía que aparecer en tu respuesta

| Pregunta | Respuesta | Lo que revela |
| --- | --- | --- |
| 1 · Ubicación de cada dato | **El color del estado va en `DESIGN.md`, porque describe cómo se ve el producto; el comando de pruebas va en `AGENTS.md`, porque describe cómo se trabaja en el repositorio.** | Cada archivo responde una sola pregunta; mezclarlas hace que el agente no sepa dónde buscar ni cuál prevalece. |
| 2 · Varios agentes | **Un solo `AGENTS.md` en la raíz, que Codex lee directamente, y un `CLAUDE.md` que lo importa con la línea `@AGENTS.md`.** | Las instrucciones del proyecto pertenecen al repositorio, no a la herramienta que usa cada integrante. |
| 3 · Habilidades y contexto | **Al iniciar solo se cargan el nombre y la descripción de cada una, unos 100 tokens; el contenido completo se carga cuando una tarea la activa.** | La descripción decide si una habilidad se usa: una descripción imprecisa la vuelve invisible o la activa cuando no corresponde. |

Las respuestas se apoyan en [AGENTS.md](https://agents.md/),
[Claude Code, memoria](https://code.claude.com/docs/en/memory),
[DESIGN.md, especificación](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
y [Agent Skills, especificación](https://agentskills.io/specification).

**Puente al Bloque 3:** con estos archivos, el agente sabe cómo se trabaja en el repositorio, cómo
se ve el producto y cómo se hacen las tareas repetidas. Le falta saber **qué construir ahora**. El
siguiente bloque convierte una historia de usuario en una especificación y revisa los mecanismos
que amplían o limitan lo que el agente puede hacer.

---

# Bloque 3 · Especificar antes de programar y controlar lo que el agente puede hacer

**Duración:** 35 minutos · 10:00 - 10:35

**Objetivo:** transformar una historia de usuario en una especificación que un agente pueda
implementar y verificar, y reconocer qué agregan y qué riesgos introducen las conexiones con
herramientas externas (MCP), los subagentes y los *hooks*.

## 3.1 El punto de partida: la historia de usuario

Una **historia de usuario** describe una capacidad del sistema desde la persona que la necesita,
con la forma «como [quién], quiero [qué], para [para qué]». Sus **criterios de aceptación** son
las condiciones observables que permiten decidir si la historia quedó resuelta. *Observable*
significa que se puede ver o medir al usar el sistema, sin interpretar intenciones.

En la ferretería:

> **Como** persona del mesón, **quiero** filtrar la lista de pedidos por estado, **para**
> responder rápido a un cliente que pregunta si su pedido está listo.
>
> **Criterios de aceptación:**
>
> - Al elegir «listo para retiro», la lista muestra solo los pedidos en ese estado.
> - Al elegir «todos», la lista vuelve a mostrar todos los pedidos.
> - Si ningún pedido tiene el estado elegido, se muestra el mensaje «No hay pedidos en este
>   estado».

Para una persona del equipo, esto basta para empezar a conversar. Para un agente, quedan
preguntas abiertas: ¿el filtro se aplica en la base de datos o en la pantalla?, ¿qué ruta del
servidor cambia?, ¿qué ocurre si llega un estado que no existe?, ¿qué pruebas demuestran que
funciona? Si nadie las responde, el agente las responde suponiendo, como se vio en el Bloque 1.

## 3.2 Qué es el desarrollo guiado por especificaciones (SDD)

> *«Spec-driven development means writing a "spec" before writing code with AI ("documentation
> first")».*
>
> Traducción: el desarrollo guiado por especificaciones consiste en escribir una
> **especificación** antes de escribir código con IA («la documentación primero»).

La cita es de **Birgitta Böckeler**, ingeniera de la consultora tecnológica Thoughtworks, en un
artículo publicado en el sitio de Martin Fowler, un autor de referencia en ingeniería de
software. La misma autora agrega: *«The spec becomes the source of truth for the human and the
AI»*: la especificación pasa a ser la **fuente de verdad** para la persona y para la IA, es
decir, el documento que manda cuando hay una duda o una contradicción. Fuente:
[Böckeler, entender el SDD](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html).

Una **especificación** es un documento que describe qué debe hacer un cambio y cómo se reconoce
que está bien hecho, con la precisión suficiente para implementarlo sin adivinar. No reemplaza la
historia de usuario: la desarrolla.

Las herramientas de SDD organizan ese desarrollo en documentos sucesivos, y cada uno se revisa
antes de pasar al siguiente. Dos herramientas lo muestran:

| Paso | Pregunta que responde | Kiro: archivo | Spec Kit: comando |
| --- | --- | --- | --- |
| **Principios del proyecto** | ¿Qué reglas valen para todo cambio? | — | `/speckit-constitution` |
| **1 · Requisitos** | ¿Qué debe hacer el cambio y cómo se reconoce que está bien? | `requirements.md` | `/speckit-specify` → `spec.md` |
| **2 · Diseño técnico** | ¿Cómo se construye: qué partes cambian y cómo se conectan? | `design.md` | `/speckit-plan` → `plan.md` |
| **3 · Tareas** | ¿En qué pasos pequeños y ordenados se divide? | `tasks.md` | `/speckit-tasks` → `tasks.md` |
| **4 · Implementación** | El agente ejecuta las tareas | — | `/speckit-implement` |

**Kiro** es un **entorno de desarrollo** (el programa en que se escribe, se ejecuta y se revisa
el código) con un agente incorporado, que organiza cada funcionalidad en esos tres archivos.
Fuente: [Kiro, especificaciones](https://kiro.dev/docs/specs/). **Spec Kit** es un conjunto de
herramientas de GitHub, la plataforma donde se publican repositorios, que agrega estos comandos a
distintos agentes, entre ellos Codex, Antigravity y Claude Code. Los comandos que empiezan con `/`
no se escriben en la terminal, sino en la conversación con el agente. Spec Kit pide crear los
principios del proyecto (en inglés, *constitution*: constitución) *«once per project»*: una vez
por proyecto. Fuentes: [GitHub, Spec Kit](https://github.com/github/spec-kit) y
[Spec Kit, integraciones](https://github.github.io/spec-kit/integrations/index.html).

Los principios del proyecto cumplen una función parecida a la de `AGENTS.md`: reglas que valen
para todo cambio. Los tres pasos siguientes se repiten para cada funcionalidad.

## 3.3 La historia de la ferretería, especificada

Los tres documentos siguientes son **didácticos**: muestran el contenido esperado de cada paso,
no la salida de una herramienta.

**Paso 1 · Requisitos.** Kiro escribe los requisitos con la notación **EARS**
(*Easy Approach to Requirements Syntax*: un enfoque sencillo para la sintaxis de requisitos), cuyo
patrón principal es `WHEN [condición o evento] THE SYSTEM SHALL [comportamiento esperado]`:
«cuando ocurre esto, el sistema debe hacer esto otro». Fuente:
[Kiro, especificaciones de funcionalidades](https://kiro.dev/docs/specs/feature-specs/). Cada
requisito nombra un evento y un resultado observable, y por eso se puede convertir en una prueba.
Un **requisito** es una condición que el sistema debe cumplir; en el ejemplo, las palabras del
patrón se escriben en español.

```markdown
# Requisitos: filtrar pedidos por estado

1. CUANDO la persona elige un estado en el filtro,
   EL SISTEMA DEBE mostrar solo los pedidos con ese estado.
2. CUANDO la persona elige «todos»,
   EL SISTEMA DEBE mostrar todos los pedidos.
3. CUANDO ningún pedido tiene el estado elegido,
   EL SISTEMA DEBE mostrar el mensaje «No hay pedidos en este estado».
4. CUANDO la ruta recibe un estado que no es pendiente, en_preparacion ni listo_para_retiro,
   EL SISTEMA DEBE responder con el código 400 y no consultar la base de datos.
```

El requisito 4 no estaba en la historia: apareció al especificar. El código **400** es la
respuesta HTTP que indica que la petición recibida no es válida. Fuente:
[MDN, código 400](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/400). El
requisito 4 habla de la ruta y no de la pantalla porque una petición puede llegar al servidor sin
pasar por la pantalla, por ejemplo, escrita a mano en la barra de direcciones del navegador.

**Paso 2 · Diseño técnico.** Decide cómo se construye, usando lo que ya dice `AGENTS.md`:

```markdown
# Diseño: filtrar pedidos por estado

- Ruta: GET /pedidos?estado=listo_para_retiro,
  en src/rutas/pedidos.js.
- El filtro se aplica en la consulta SQL,
  con el estado como parámetro.
- Se valida el estado contra la lista de estados
  válidos antes de consultar.
- La pantalla agrega un selector con las opciones
  «todos» y los tres estados.
```

Cómo leer el diseño:

- `GET /pedidos?estado=listo_para_retiro` es una petición que pide la lista de pedidos (`GET
  /pedidos`) y envía el estado elegido en la misma dirección, después del signo `?`. Ese dato
  enviado en la dirección se llama **parámetro**.
- `src/rutas/pedidos.js` es el archivo donde está la ruta: `src` es la carpeta del código fuente,
  `rutas` la subcarpeta de las rutas, y `.js` la extensión de los archivos de JavaScript.
- «Con el estado como parámetro» significa que la consulta SQL recibe el estado por separado, como
  se explicó en el `AGENTS.md` de la sección 2.2.
- Un **selector** es una lista desplegable en la pantalla, de la que se elige una opción.

**Paso 3 · Tareas.** Pasos pequeños, ordenados y comprobables uno por uno:

```markdown
# Tareas: filtrar pedidos por estado

- [ ] 1. Escribir las pruebas de los requisitos 1 a 4
      en test/pedidos.test.js.
- [ ] 2. Validar el parámetro estado en la ruta
      (requisito 4).
- [ ] 3. Filtrar la consulta por estado con un
      parámetro (requisitos 1 y 2).
- [ ] 4. Agregar el selector y el mensaje de lista
      vacía en la pantalla (requisito 3).
- [ ] 5. Ejecutar npm test y corregir hasta que
      todas las pruebas pasen.
```

`- [ ]` es la forma de escribir una casilla sin marcar en Markdown; al completar la tarea se
escribe `- [x]`. `test/pedidos.test.js` es el archivo de pruebas de los pedidos, dentro de la
carpeta `test`. Cada tarea indica qué requisito cumple, así que al revisar se puede seguir el
rastro desde la historia hasta la prueba.

**Lo que se revisa es la especificación, no solo el código.** Detectar en los requisitos que
falta el caso del estado inválido cuesta una línea; detectarlo después en el código cuesta
encontrarlo, corregirlo y volver a probar.

## 3.4 Una discusión abierta: ¿cuánta especificación?

El SDD no es una práctica cerrada. Böckeler distingue tres niveles de compromiso con la
especificación:

| Nivel | Qué significa |
| --- | --- |
| **Especificación primero** (*spec-first*) | Se escribe una especificación pensada antes de programar y se usa durante el trabajo con IA |
| **Especificación como ancla** (*spec-anchored*) | La especificación se conserva y se mantiene después de terminar la tarea |
| **Especificación como fuente** (*spec-as-source*) | La especificación es el archivo principal: la persona solo edita la especificación |

Al probar Kiro y Spec Kit, la autora reportó tres dificultades:

- **Desproporción:** para un fallo pequeño, el flujo de Kiro le pareció *«like using a
  sledgehammer to crack a nut»*: usar un mazo para partir una nuez.
- **Costo de revisión:** *«I'd rather review code than all these markdown files»*: prefería
  revisar código antes que todos esos archivos Markdown.
- **Instrucciones no cumplidas:** *«I frequently saw the agent ultimately not follow all the
  instructions»*: con frecuencia el agente terminaba sin seguir todas las instrucciones.

Fuente: [Böckeler, entender el SDD](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html).
Sus pruebas son de septiembre de 2025, y las herramientas han cambiado desde entonces.

Las dos posiciones tienen fundamento. La especificación hace explícitas las decisiones antes de
que se conviertan en código, pero agrega documentos que también hay que revisar y mantener. Una
regla práctica que se desprende de ambas es **ajustar la especificación al tamaño del cambio**:
una historia con reglas de negocio y varios casos justifica los tres documentos; corregir el
texto de un botón, no. Y aunque exista una especificación, el agente puede no cumplirla:
**las pruebas siguen siendo la comprobación**.

## 3.5 MCP: conectar el agente con otras herramientas

> *«MCP (Model Context Protocol) is an open-source standard for connecting AI applications to
> external systems»* … *«Think of MCP like a USB-C port for AI applications»*.
>
> Traducción: MCP es un estándar de código abierto para conectar aplicaciones de IA con sistemas
> externos. Se puede pensar en MCP como un puerto USB-C para aplicaciones de IA.

Fuente: [Model Context Protocol, introducción](https://modelcontextprotocol.io/docs/getting-started/intro).
Así como un puerto USB-C permite conectar distintos dispositivos con el mismo conector, MCP
permite conectar el agente con distintos sistemas de la misma forma. Un **protocolo** es un
conjunto de reglas que dos programas siguen para comunicarse; *código abierto* significa que el
código del estándar es público y cualquiera puede usarlo.

En una conexión MCP participan tres elementos:

| Participante | Qué es | En el trabajo con un agente |
| --- | --- | --- |
| **Anfitrión** (*host*) | La aplicación de IA que coordina las conexiones | Codex, Antigravity o Claude Code |
| **Cliente** | El componente que mantiene la conexión con un servidor | Uno por cada servidor conectado, dentro del agente |
| **Servidor** | El programa que entrega contexto o acciones | Por ejemplo, uno que permite consultar una base de datos |

Un servidor ofrece tres tipos de elementos: **herramientas** (funciones que el agente puede
ejecutar para realizar acciones), **recursos** (fuentes de datos que aportan contexto) y
**plantillas de instrucciones** (*prompts*: textos reutilizables para estructurar la interacción
con el modelo). Fuente: [Model Context Protocol, arquitectura](https://modelcontextprotocol.io/docs/learn/architecture).

En la ferretería, un servidor MCP de base de datos permitiría que el agente consulte los pedidos
reales al escribir una prueba, en vez de suponer qué columnas tiene la tabla.

Las tres herramientas lo admiten: Claude Code agrega servidores con el comando
`claude mcp add`; Codex, con `codex mcp add` o en su archivo de configuración, y Antigravity,
desde su gestor de MCP (la sección de su aplicación donde se administran las conexiones) o el
archivo `.agents/mcp_config.json`. Fuentes: [Claude Code, MCP](https://code.claude.com/docs/en/mcp),
[Codex, MCP](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) y
[Antigravity, MCP](https://antigravity.google/docs/mcp/).

**Lo que conecta MCP también es un riesgo.** Cada servidor amplía lo que el agente puede leer y
hacer:

- La documentación de Claude Code advierte: *«Verify you trust each server before connecting
  it»*: verificar que se confía en cada servidor antes de conectarlo. Y agrega: *«Servers that
  fetch external content can expose you to prompt injection risk»*: los servidores que traen
  contenido externo pueden exponer al riesgo de **inyección de instrucciones**, es decir, a que un
  texto externo —una página web, un correo, un comentario— contenga órdenes que el agente siga
  como si fueran del usuario. Fuente: [Claude Code, MCP](https://code.claude.com/docs/en/mcp).
- Un servidor local es un programa que se descarga y se ejecuta en el mismo equipo que el agente,
  con acceso a lo que ese equipo permite. Fuente:
  [Model Context Protocol, buenas prácticas de seguridad](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices.md).

En la ferretería, eso significa conectar la base de datos de **prueba**, nunca la que guarda los
pedidos reales de los clientes. Una base de datos de prueba es una copia con datos inventados,
que se puede modificar o borrar sin afectar a nadie.

## 3.6 Subagentes: dividir el trabajo sin llenar el contexto

Un **subagente** es un agente que el agente principal crea para una tarea específica. Trabaja
con **su propia ventana de contexto** y devuelve un resultado al agente que lo creó. Claude Code
lo describe así: el subagente *«does that work in its own context and returns only the
summary»*: hace el trabajo en su propio contexto y devuelve solo el resumen. En Antigravity, el
subagente *«does not inherit the parent's existing conversation history»*: no hereda el historial
de conversación del agente principal. Codex también puede crear subagentes especializados que
trabajan en paralelo, es decir, al mismo tiempo. Fuentes: [Claude Code, subagentes](https://code.claude.com/docs/en/sub-agents),
[Antigravity, subagentes](https://antigravity.google/docs/subagents/) y
[Codex, subagentes](https://learn.chatgpt.com/docs/agent-configuration/subagents).

Esto conecta con el límite del Bloque 1: si el agente principal tuviera que leer veinte archivos
para encontrar dónde se listan los pedidos, todo ese texto ocuparía su contexto. Un subagente
puede hacer esa búsqueda y devolver solo «los pedidos se listan en `src/rutas/pedidos.js`, línea
12», y el agente principal conserva su contexto para implementar.

Un uso habitual es **separar quien escribe de quien revisa**: un subagente que no participó en la
implementación revisa el cambio contra la especificación, sin heredar las suposiciones de quien
lo escribió.

El costo es que la persona ve menos: el trabajo del subagente ocurre fuera de la conversación
principal y solo llega su resumen. Un resumen que dice «revisé y está correcto» no reemplaza
ejecutar las pruebas.

## 3.7 *Hooks*: acciones que ocurren siempre

Una instrucción en `AGENTS.md` es una **petición**: el modelo decide si la sigue, y el Bloque 1
mostró que puede olvidarla. Un ***hook*** es una acción automática que se ejecuta en un momento
definido del trabajo del agente. La documentación de Claude Code explica que los *hooks* dan
*«deterministic control: certain actions always happen rather than relying on the LLM to choose
to run them»*: un control **determinista**, en que ciertas acciones ocurren siempre, en vez de
depender de que el modelo decida ejecutarlas. Fuente:
[Claude Code, guía de hooks](https://code.claude.com/docs/en/hooks-guide).

Cada momento en que puede actuar un *hook* se llama **evento** y tiene un nombre en inglés. Dos
eventos se repiten en las tres herramientas: `PreToolUse` («antes de usar una herramienta») y
`PostToolUse` («después de usar una herramienta»):

| Momento | Cuándo ocurre | Ejemplo en la ferretería |
| --- | --- | --- |
| **`PreToolUse`** | Antes de que el agente use una herramienta; puede bloquear la acción | Impedir cualquier comando que modifique `data/ferreteria.db` |
| **`PostToolUse`** | Después de que el agente usa una herramienta con éxito | Ejecutar el formateador del código cada vez que el agente edita un archivo |

Un **formateador** es un programa que ordena la forma del código (sangría, espacios, saltos de
línea) sin cambiar lo que hace.

Fuentes: [Claude Code, referencia de hooks](https://code.claude.com/docs/en/hooks),
[Codex, hooks](https://learn.chatgpt.com/docs/hooks) y
[Antigravity, hooks](https://antigravity.google/docs/hooks/).

La forma de bloquear cambia según la herramienta: en Claude Code, el *hook* termina con código de
salida `2` y escribe el motivo; en Antigravity, responde con la decisión `"deny"` («denegar»). Codex exige
que los *hooks* se revisen y se marquen como confiables antes de ejecutarse:
*«Non-managed hooks must be reviewed and trusted before they run»*. Fuentes: las mismas.

**Un *hook* también es código que se ejecuta.** Uno descargado sin revisar puede hacer lo mismo
que cualquier programa en el equipo. Se escribe o se lee completo antes de activarlo.

**Permisos.** Además de los *hooks*, cada agente permite definir qué acciones puede hacer sin
preguntar. Antigravity, por ejemplo, organiza sus reglas en tres listas —denegar, preguntar y
permitir— y cuando chocan se aplica este orden: *«Deny > Ask > Allow»*. Fuente:
[Antigravity, permisos](https://antigravity.google/docs/permissions/). Mientras menos permisos
tenga el agente, menos daño puede causar un error o una instrucción inyectada.

## 3.8 Qué aporta el agente y qué sigue siendo del equipo

| Qué puede hacer bien un agente | Qué no conviene delegarle | Error frecuente |
| --- | --- | --- |
| Redactar un primer borrador de requisitos, diseño y tareas a partir de la historia | Decidir las reglas del negocio y los casos límite que importan a la organización | Aprobar la especificación sin leerla y revisar solo el código final |
| Usar servidores MCP para consultar datos o documentación reales | Elegir qué servidores conectar y a qué datos dejarlos acceder | Conectar la base de datos con los datos reales de los clientes |
| Repartir búsquedas y revisiones entre subagentes | Dar por buena una revisión solo porque la hizo otro agente | Confiar en el resumen sin ejecutar las pruebas |
| Trabajar dentro de los límites de los *hooks* y los permisos | Definir esos límites | Dar todos los permisos para que el agente «no pregunte tanto» |

## Preguntas de comprobación

1. **Especificar:** en la ferretería, ¿qué caso apareció al escribir los requisitos que no estaba
   en la historia de usuario, y por qué conviene encontrarlo antes de programar?  
   **Pista:** compara los criterios de aceptación de la sección 3.1 con el requisito 4.
2. **MCP:** ¿por qué conectar el agente a la base de datos de prueba y no a la que guarda los
   pedidos reales?  
   **Pista:** revisa qué amplía cada servidor y qué advierte la documentación sobre el contenido
   externo.
3. **Instrucción o *hook*:** `AGENTS.md` dice «no modificar `data/ferreteria.db`», y aun así el
   agente lo modifica. ¿Qué mecanismo lo habría impedido, y por qué?  
   **Pista:** distingue una petición que el modelo decide seguir de una acción determinista.

## Lo que tenía que aparecer en tu respuesta

| Pregunta | Respuesta | Lo que revela |
| --- | --- | --- |
| 1 · Especificar | **El estado inválido: qué hace la ruta si recibe un estado que no existe. Encontrarlo en los requisitos cuesta una línea; encontrarlo en el código cuesta corregir y volver a probar.** | Especificar no es escribir más documentos: es hacer explícitas las decisiones que el agente tomaría suponiendo. |
| 2 · MCP | **Cada servidor amplía lo que el agente puede leer y hacer; un error o una instrucción inyectada podría modificar o exponer los datos reales de los clientes.** | La conexión que hace más útil al agente es la misma que amplía el daño posible. |
| 3 · Instrucción o *hook* | **Un *hook* `PreToolUse` que bloquee esa acción, porque se ejecuta siempre; la instrucción de `AGENTS.md` depende de que el modelo la siga.** | Lo que no se puede romper se garantiza con un mecanismo, no con una petición. |

Las respuestas se apoyan en [Kiro, especificaciones de funcionalidades](https://kiro.dev/docs/specs/feature-specs/),
[Claude Code, MCP](https://code.claude.com/docs/en/mcp) y
[Claude Code, guía de hooks](https://code.claude.com/docs/en/hooks-guide).

**Puente al Bloque 4:** con el contexto escrito, la especificación revisada y los límites
definidos, el agente puede implementar. Falta lo que ningún archivo resuelve: revisar lo que
hizo, comprobar que cumple la especificación y dejar la evidencia de que el equipo entiende y
asume cada decisión del cambio.

---

# Bloque 4 · Supervisar el trabajo del agente

**Duración:** 10 minutos · 10:35 - 10:45

**Objetivo:** describir cómo se revisa un cambio hecho por un agente, qué evidencia debe quedar
registrada y qué decisiones debe poder explicar el equipo como propias.

## 4.1 «Listo» no es una prueba

Al terminar la historia de la ferretería, el agente informa: «Implementé el filtro por estado.
Todas las pruebas pasan». Esa frase dice lo que el agente cree que hizo. Para saber qué hizo, se
revisan tres cosas, en este orden:

| Qué se revisa | Pregunta | Dónde se mira |
| --- | --- | --- |
| **1 · El cambio** | ¿Qué archivos modificó y qué cambió en cada uno? ¿Tocó algo que no estaba en las tareas? | La diferencia del cambio, con `git diff` |
| **2 · Las pruebas** | ¿Qué pruebas existen, qué comprueba cada una y qué salida entregaron? | Los archivos de prueba y la salida de `npm test`, ejecutado por el equipo |
| **3 · La especificación** | ¿Cada requisito tiene al menos una prueba que lo demuestre? | Los requisitos, uno por uno, frente a las pruebas |

`git diff` es el comando de Git que muestra, línea por línea, qué se agregó y qué se eliminó en
los archivos respecto de la última versión guardada. Fuente:
[documentación de Git, git diff](https://git-scm.com/docs/git-diff).

## 4.2 Una prueba que pasa no siempre comprueba

El paso 2 es el que más se omite. Una prueba puede pasar sin comprobar lo que el requisito pide.
La siguiente prueba **didáctica** está escrita en JavaScript con `node:test`, el módulo de
pruebas incluido en Node.js, y `assert`, que compara un valor obtenido con uno esperado y hace
fallar la prueba si no coinciden. Fuente:
[Node.js, ejecutor de pruebas](https://nodejs.org/api/test.html).

```javascript
import { test } from "node:test";
import assert from "node:assert/strict";

test("filtra los pedidos por estado", async () => {
  const respuesta = await fetch("http://localhost:3000/pedidos?estado=listo_para_retiro");
  assert.equal(respuesta.status, 200);
});
```

Cómo leer la prueba, línea por línea:

- Las dos líneas `import` traen las herramientas que se usan: `test`, para definir una prueba, y
  `assert`, para las comparaciones.
- `test("filtra los pedidos por estado", ...)` define una prueba: el texto es su nombre, que
  aparece en el resultado, y lo que sigue es el código que se ejecuta.
- `async` y `await` indican que el código **espera** una respuesta que tarda: `await` detiene la
  prueba hasta que el servidor responde.
- `fetch` envía la petición a la ruta y guarda la respuesta en `respuesta`.
- `assert.equal(respuesta.status, 200)` compara el código de estado de la respuesta con `200`, que
  indica que la petición se resolvió correctamente.

La prueba pasa aunque la ruta devuelva
**todos** los pedidos: comprueba que la ruta responde, no que filtra. Para comprobar el
requisito 1, tiene que revisar el contenido:

```javascript
import { test } from "node:test";
import assert from "node:assert/strict";

test("filtra los pedidos por estado", async () => {
  const respuesta = await fetch("http://localhost:3000/pedidos?estado=listo_para_retiro");
  const pedidos = await respuesta.json();
  assert.equal(respuesta.status, 200);
  assert.ok(pedidos.length > 0);
  for (const pedido of pedidos) {
    assert.equal(pedido.estado, "listo_para_retiro");
  }
});
```

Lo nuevo de esta versión:

- `respuesta.json()` convierte la respuesta, que llega en formato JSON, en una lista de pedidos.
- `assert.ok(pedidos.length > 0)` exige que la lista tenga al menos un pedido (`length` es la
  cantidad de elementos de la lista). Sin esa línea, una ruta que no devuelve nada también
  pasaría, porque el ciclo siguiente no tendría nada que revisar.
- `for (const pedido of pedidos)` repite las líneas entre llaves una vez por cada pedido de la
  lista, y `assert.equal(pedido.estado, "listo_para_retiro")` revisa que **cada** uno tenga el
  estado elegido.

**Demostración.** Las dos pruebas se ejecutaron con el comando `node --test`, que busca y ejecuta
las pruebas escritas con `node:test` (Node.js versión 24.18.0), contra un
servidor de ejemplo con el filtro roto: ignora el estado recibido y devuelve los dos pedidos que
tiene, el 1042 en estado `listo_para_retiro` y el 1043 en estado `pendiente`. Extracto de la
salida de la primera prueba:

```text
✔ filtra los pedidos por estado (86.2973ms)
ℹ tests 1
ℹ pass 1
ℹ fail 0
```

Extracto de la salida de la segunda:

```text
✖ filtra los pedidos por estado (85.2663ms)
ℹ tests 1
ℹ pass 0
ℹ fail 1
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  + actual - expected

  + 'pendiente'
  - 'listo_para_retiro'
```

`✔` marca una prueba que pasó y `✖`, una que falló. El número entre paréntesis es lo que tardó,
en milisegundos (`ms`: milésimas de segundo). Las líneas que empiezan con `ℹ` resumen el
resultado: cuántas pruebas había (`tests`), cuántas pasaron (`pass`) y cuántas fallaron
(`fail`). `AssertionError` es el error que produce `assert` cuando los valores no coinciden;
debajo, `+` marca el valor obtenido y `-`, el esperado. La primera prueba **pasa** con el filtro
roto. La segunda **falla** y dice por qué: esperaba (`expected`) un pedido en estado
`listo_para_retiro` y obtuvo (`actual`) uno en estado `pendiente`. Los números de pedido y el
servidor son didácticos; la salida es la de la ejecución.

Un agente que escribe el código y sus pruebas puede escribir pruebas que confirman lo que hizo,
no lo que se pidió. Por eso la pregunta del paso 3 es la que cierra la revisión: **¿qué
requisito demuestra cada prueba?**

## 4.3 La evidencia del cambio

Un ***commit*** es una versión guardada del proyecto en Git, con un mensaje que describe el
cambio. Fuente: [documentación de Git, git commit](https://git-scm.com/docs/git-commit).

Un cambio supervisado deja un registro que otra persona puede revisar y **reproducir**, es decir,
volver a ejecutar y obtener el mismo resultado:

| Evidencia | Ejemplo en la ferretería |
| --- | --- |
| **La especificación** | Los requisitos, el diseño y las tareas del filtro por estado |
| **El cambio** | El *commit* que contiene la funcionalidad, con un mensaje que nombra la historia |
| **La comprobación** | El comando `npm test` y su salida, ejecutado por el equipo, no solo informado por el agente |
| **Lo pendiente** | Lo que no se comprobó o quedó fuera, escrito como pendiente y no omitido |

## 4.4 Lo que el equipo debe poder explicar

Usar un agente no cambia de quién es el proyecto. Cuando el equipo presenta el sistema, responde
por cada parte, la haya escrito una persona o un agente. Antes de aceptar un cambio, cada
integrante que lo revisa debería poder responder:

- ¿Qué hace este cambio y por qué se resolvió así y no de otra forma?
- ¿Qué requisito cumple cada parte, y qué prueba lo demuestra?
- ¿Qué pasaría si se elimina una línea que no se entiende?

Si una parte del cambio no se puede explicar, no está lista para aceptarse, aunque las pruebas
pasen. La pregunta no es si el código lo escribió un agente, sino **si el equipo lo entiende y lo
puede sostener**.

| Qué puede hacer bien un agente | Qué no conviene delegarle | Error frecuente |
| --- | --- | --- |
| Explicar un cambio línea por línea y responder preguntas sobre él | Decidir si el cambio se acepta | Aceptar un cambio grande que nadie del equipo leyó completo |
| Proponer pruebas para cada requisito | Decidir si esas pruebas comprueban lo que el requisito pide | Contar como evidencia una prueba que solo verifica que la ruta responde |

## Preguntas de comprobación

1. **El informe del agente:** el agente dice «todas las pruebas pasan». ¿Qué hay que revisar
   antes de aceptar esa afirmación?  
   **Pista:** recorre las tres filas de la tabla de la sección 4.1.
2. **La prueba débil:** ¿por qué la primera prueba de la sección 4.2 pasa aunque el filtro no
   funcione?  
   **Pista:** mira qué valor compara `assert.equal` y qué valor no revisa.
3. **Autoría:** una parte del cambio funciona y sus pruebas pasan, pero nadie del equipo puede
   explicarla. ¿Está lista para aceptarse?  
   **Pista:** relee la última frase de la sección 4.4.

## Lo que tenía que aparecer en tu respuesta

| Pregunta | Respuesta | Lo que revela |
| --- | --- | --- |
| 1 · El informe del agente | **El cambio con `git diff`, las pruebas y su salida ejecutadas por el equipo, y que cada requisito tenga una prueba que lo demuestre.** | El informe del agente es una afirmación; la evidencia es lo que el equipo puede reproducir. |
| 2 · La prueba débil | **Solo comprueba que la respuesta tiene el código `200`; no revisa el estado de los pedidos que devuelve.** | Que una prueba pase solo dice algo si comprueba lo que el requisito pide. |
| 3 · Autoría | **No: si el equipo no puede explicarla, no puede sostenerla ni corregirla cuando falle.** | Las pruebas comprueban el comportamiento; la comprensión del equipo es lo que permite mantenerlo. |

Las respuestas se apoyan en la [documentación de Git](https://git-scm.com/docs/git-diff) y en el
[ejecutor de pruebas de Node.js](https://nodejs.org/api/test.html).

---

# Cierre · Lo que tiene que estar escrito

**Duración:** 5 minutos · 10:45 - 10:50

La pregunta de la sesión era: **¿qué tiene que estar escrito para que un agente construya lo
correcto, y cómo se comprueba que lo hizo?** La clase la respondió por partes:

| Lo que el agente necesita saber | Dónde queda escrito | Cómo se garantiza o se comprueba |
| --- | --- | --- |
| Cómo se trabaja en el repositorio | `AGENTS.md` | Ejecutando cada comando que dice |
| Cómo se ve el producto | `DESIGN.md` | Con la herramienta de revisión del formato |
| Cómo se hace una tarea que se repite | Una habilidad (`SKILL.md`) | Con una descripción precisa de cuándo usarla |
| Qué construir ahora | La especificación: requisitos, diseño y tareas | Con una prueba por requisito |
| Lo que nunca debe hacer | *Hooks* y permisos | Con un mecanismo determinista, no con una petición |
| Si el cambio está bien hecho | La evidencia: cambio, pruebas, salida y pendientes | Con la revisión del equipo, que debe poder explicarlo |

El procedimiento completo es el mismo con cualquier agente:

**Historia de usuario → contexto escrito → especificación → tareas pequeñas → el agente actúa →
pruebas y revisión humana → evidencia.**

Tres ideas resumen la sesión:

1. **Lo que no está escrito, el agente lo supone.** Lo que se dice en una conversación se pierde
   al cerrarla; lo que se escribe en el repositorio sirve a cualquier sesión y a cualquier agente.
2. **Especificar es decidir antes.** Cada pregunta respondida en la especificación es una
   suposición menos en el código.
3. **El agente propone; el equipo comprueba y responde.** Un cambio está terminado cuando existe
   una prueba de su comportamiento y el equipo puede explicar cada decisión que contiene.

## Fuentes principales de la clase

- Anthropic: [construir agentes efectivos](https://www.anthropic.com/engineering/building-effective-agents)
  e [ingeniería de contexto para agentes](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents).
- [AGENTS.md](https://agents.md/), [DESIGN.md](https://github.com/google-labs-code/design.md) y
  [Agent Skills](https://agentskills.io/).
- Documentación de cada agente: [Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md),
  [Antigravity](https://antigravity.google/docs/rules) y
  [Claude Code](https://code.claude.com/docs/en/how-claude-code-works).
- Desarrollo guiado por especificaciones: [Spec Kit](https://github.com/github/spec-kit),
  [Kiro](https://kiro.dev/docs/specs/) y
  [Böckeler, entender el SDD](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html).
- [Model Context Protocol](https://modelcontextprotocol.io/docs/getting-started/intro).
