# Clase 17 - Semana 06 - Seguridad en aplicaciones web: vulnerabilidades comunes y cómo prevenirlas

- **Unidad:** 02 · Proyecto de especialidad innovador: propuesta de valor
- **Fecha:** Miércoles 11 de noviembre de 2026
- **Duración:** 140 minutos (08:30 - 10:50), incluida una pausa de 10 minutos
- **Modalidad:** Presencial · taller en equipos de proyecto
- **Docente:** Diego Obando

Una aplicación puede registrar pedidos y mostrar resultados correctos, pero permitir que un
cliente consulte datos de otra persona o que una entrada altere una consulta a la base de datos.
Comprobar que una función cumple su propósito también exige revisar qué ocurre cuando alguien
manipula los datos o intenta realizar una acción que no le corresponde.

La sesión recorre vulnerabilidades habituales mediante ejemplos de código inseguro, la
explicación de su causa, una corrección y una prueba de la protección. Los casos recientes
PHP2Shell y Node2Shell abren el recorrido y conectan las decisiones de programación con el
mantenimiento de los componentes que utiliza una aplicación.

El ejemplo conductor es una **ferretería ficticia de Osorno** que recibe pedidos por WhatsApp y
los anota en un cuaderno. Su aplicación permite buscar productos, consultar pedidos, registrar
comentarios y adjuntar comprobantes. Cada equipo aplica el procedimiento a una funcionalidad de
su propio proyecto, durante la etapa de construcción y pruebas del sistema.

---

# Objetivos de la Clase

## Objetivo General

Al finalizar esta sesión, el estudiante será capaz de analizar una funcionalidad web para
identificar decisiones de código o configuración que la vuelven vulnerable, explicar un posible
abuso y aplicar una medida de protección, comprobando tanto el rechazo del abuso como el
funcionamiento del uso legítimo.

## Objetivos Específicos

1. **Identificar qué datos y acciones puede manipular un cliente**, siguiendo su recorrido desde
   el navegador hasta el servidor y la base de datos, y localizar dónde debe comprobarse su uso.
2. **Explicar cómo una entrada puede alterar una consulta a la base de datos o ejecutar código
   no confiable en el navegador**, comparando ejemplos inseguros con consultas parametrizadas y formas
   seguras de presentar contenido.
3. **Distinguir la identificación del usuario de la comprobación de sus permisos**, reconociendo
   fallos en el inicio de sesión, la conservación de la sesión, el acceso a recursos por su
   identificador y las peticiones inducidas desde otro sitio.
4. **Relacionar riesgos de archivos, secretos, configuración y dependencias con controles
   concretos**, explicando qué protege cada medida y qué debe verificarse para aplicarla.
5. **Revisar una funcionalidad del proyecto del equipo y registrar una comprobación de seguridad**,
   indicando el intento de abuso, el resultado esperado, el resultado observado y la corrección
   verificada o el pendiente identificado.

---

# Mapa de la Clase

## Siglas para leer el recorrido

| Sigla | Nombre completo | Significado en esta clase | Fuente |
| --- | --- | --- | --- |
| **SQL** | *Structured Query Language*: lenguaje de consultas estructuradas | Lenguaje utilizado para consultar y modificar datos en bases de datos relacionales. | [MDN, SQL](https://developer.mozilla.org/en-US/docs/Glossary/SQL) |
| **SQLi** | *SQL Injection*: inyección SQL | Ataque en que una entrada modifica la instrucción SQL que ejecuta la aplicación. | [OWASP, prevención de inyección SQL](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) |
| **XSS** | *Cross-Site Scripting*: secuencias de comandos entre sitios | Inyección de contenido que puede ejecutar código en el navegador de otra persona dentro del contexto del sitio vulnerable. | [MDN, XSS](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS) |
| **IDOR** | *Insecure Direct Object Reference*: referencia directa insegura a un objeto | Acceso indebido a un recurso mediante su identificador cuando falta comprobar el permiso correspondiente. | [MDN, IDOR](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/IDOR) |
| **CSRF** | *Cross-Site Request Forgery*: falsificación de peticiones entre sitios | Ataque que induce al navegador de una persona autenticada a enviar una petición no deseada a un sitio que confía en sus credenciales. | [MDN, CSRF](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF) |

Los nombres permiten ubicar cada tema en el mapa; su mecanismo y sus defensas se desarrollan en
los bloques correspondientes.

## Distribución del taller

La pregunta que guía el taller es: **¿qué está confiando la aplicación en que sea cierto y dónde
lo comprueba realmente?**

| Horario | Duración | Bloque | Recorrido y aplicación |
| --- | --- | --- | --- |
| 08:30 - 08:50 | 20 min | **1. Cómo se vuelve vulnerable una aplicación** | Antecedentes recientes: PHP2Shell y Node2Shell. Recorrido navegador → servidor → base de datos. Identificación de entradas manipulables, datos que proteger y comprobaciones necesarias. |
| 08:50 - 09:25 | 35 min | **2. Entradas que terminan interpretándose como código** | Inyección SQL (SQLi) y ejecución de código no confiable en el navegador (XSS). Lectura de código inseguro, explicación del fallo, corrección y comparación del comportamiento. |
| 09:25 - 10:00 | 35 min | **3. Identidad, permisos y acciones** | Inicio de sesión y conservación de la identidad del usuario entre peticiones. Autenticación y autorización. Acceso indebido a pedidos por su identificador (IDOR) y acciones inducidas desde otro sitio (CSRF). Controles en el servidor y pruebas con usuarios distintos. |
| 10:00 - 10:10 | 10 min | **Pausa** | Descanso. |
| 10:10 - 10:45 | 35 min | **4. Proteger y revisar la aplicación** | Ejemplos breves de archivos y rutas inseguras, secretos expuestos, configuración y dependencias. Aplicación al proyecto: probar un abuso, corregir o registrar el pendiente y conservar la evidencia. |
| 10:45 - 10:50 | 5 min | **Cierre: qué quedó comprobado** | Síntesis de los controles, evidencia del equipo y siguiente corrección o prueba pendiente. |

Cada ejemplo sigue el mismo procedimiento:

**Función esperada → código inseguro → dato o acción manipulable → causa del fallo → protección
→ prueba del abuso y del uso legítimo.**

El trabajo del equipo se concentra en una funcionalidad que ya pueda ejecutar. El registro de
la revisión distingue lo observado de lo pendiente: una protección se considera comprobada
cuando existe una prueba de su comportamiento.

---

# Bloque 1 · Cómo se vuelve vulnerable una aplicación

**Duración:** 20 minutos · 08:30 - 08:50

**Objetivo:** identificar qué información controla el cliente y qué comprobaciones necesita el
servidor, relacionando un caso de la ferretería con avisos recientes de seguridad.

## 1.1 Dos noticias para empezar: ¿el fallo está en el código del equipo?

**PHP** es un lenguaje de programación utilizado en desarrollo web. Su nombre es un acrónimo
recursivo: *PHP: Hypertext Preprocessor* («PHP: preprocesador de hipertexto»); la primera parte
vuelve a contener la propia sigla. Fuente: [manual de PHP, introducción](https://www.php.net/intro).
**Node.js** es un entorno que ejecuta JavaScript y permite construir aplicaciones de red; aquí
interesa como parte del servidor que ejecuta la aplicación. Fuente:
[Node.js, descripción del proyecto](https://nodejs.org/en/about).

**RCE** viene de *Remote Code Execution*: **ejecución remota de código**. Significa que un atacante puede conseguir que
el sistema afectado ejecute código a distancia. Es uno de los efectos posibles de las
vulnerabilidades descritas en los dos avisos siguientes; no significa que toda instalación de
esas tecnologías haya sido comprometida. Fuentes: [aviso de PHP](https://www.php.net/archive/2026.php#2026-10-21-5)
y [aviso de Node.js](https://nodejs.org/en/blog/vulnerability/october-2026-security-releases#nodejs-brotli-decoder-out-of-bounds-write-permits-remote-code-execution-cve-2026-111497---high).

**CVE** significa *Common Vulnerabilities and Exposures*: «vulnerabilidades y exposiciones
comunes». Es el nombre del programa que identifica, define y cataloga vulnerabilidades
divulgadas públicamente. Un **identificador CVE**, como los de la tabla, permite referirse a un
registro concreto y buscar el mismo fallo en distintas publicaciones. Fuente:
[programa CVE, descripción del programa](https://www.cve.org/About/Overview).

En el aviso de PHP aparece **Apache con `mod_php`**: Apache es el servidor web y `mod_php` es el
módulo que integra PHP en él. **Sin autenticación** significa que el ataque descrito no requiere
que el atacante haya iniciado sesión. Fuentes: [manual de PHP, instalación como módulo de Apache](https://www.php.net/manual/en/install.unix.apache2.php)
y [aviso de seguridad de PHP](https://www.php.net/archive/2026.php#2026-10-21-5).

| Caso | Qué documenta el aviso oficial | Qué revisar en una aplicación |
| --- | --- | --- |
| **PHP2Shell · 21 de octubre de 2026** | PHP publicó correcciones para CVE-2026-109618 y CVE-2026-109619, dos fallos que pueden permitir RCE sin autenticación. En el caso de Apache con mod_php, el aviso describe una explotación que puede activarse antes de que se ejecute el código de la aplicación. | La versión y el paquete de PHP que realmente ejecutan las peticiones, y la actualización indicada por su proveedor. |
| **Node2Shell · 21 de octubre de 2026** | CVE-2026-111497 afecta al decodificador Brotli incluido en Node.js. Brotli es un formato de compresión; el decodificador recupera los datos comprimidos. Una entrada malformada puede escribir fuera de la memoria reservada y causar una caída del proceso, exposición de memoria o RCE. | Si se usa una versión afectada y si la aplicación descomprime datos controlados por terceros mediante el componente señalado en el aviso. |

Fuentes de las filas: [PHP, aviso del 21 de octubre](https://www.php.net/archive/2026.php#2026-10-21-5)
y [Node.js, apartado sobre el decodificador Brotli](https://nodejs.org/en/blog/vulnerability/october-2026-security-releases#nodejs-brotli-decoder-out-of-bounds-write-permits-remote-code-execution-cve-2026-111497---high).

**OWASP** significa *Open Worldwide Application Security Project*: «proyecto abierto mundial
de seguridad de aplicaciones». Es una fundación sin fines de lucro que publica recursos para
mejorar la seguridad del software. Fuente: [OWASP, presentación de la fundación](https://owasp.org/about).

Estos antecedentes llevan a revisar tanto la aplicación como sus componentes. El
**OWASP Top 10:2025** —un documento de referencia sobre riesgos críticos de seguridad web—
incluye control de acceso, configuración, cadena de suministro de software, inyección y
autenticación. Sus categorías orientan la revisión; no certifican que una aplicación sea segura
ni son un ranking de los ataques observados en esta clase. Fuente:
[OWASP Top 10:2025](https://top10.owasp.org/2025/).

## 1.2 Sigue el dato: del navegador al pedido

**HTTP** significa *Hypertext Transfer Protocol*: «protocolo de transferencia de hipertexto».
Un protocolo establece las reglas de comunicación. En HTTP, el **cliente** inicia una
**petición**, un mensaje que solicita un recurso o una operación, y el **servidor** devuelve una
**respuesta**. El navegador es un cliente habitual. Fuentes:
[documentación web MDN, HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)
y [descripción del intercambio HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview).

**Caso didáctico:** se propone una aplicación de la ferretería en que cada cliente puede
consultar sus pedidos. Ana tiene asignado el pedido 1042 y Bruno, el 1043. Los nombres, los
números y la regla de acceso son datos ficticios para analizar el diseño; no corresponden a
resultados de una demostración ejecutada.

```text
Navegador de Ana
    │ Solicita el pedido 1042
    ▼
Servidor de la aplicación
    │ Comprueba quién solicita y si puede consultar ese pedido
    │ Consulta los datos mediante el mecanismo de acceso a la base
    ▼
Base de datos
    │ Devuelve los datos solicitados por la aplicación
    ▼
Servidor de la aplicación
    │ Construye una respuesta con los datos autorizados
    ▼
Navegador de Ana
```

El esquema representa la arquitectura propuesta para el ejemplo. La comprobación de permisos
se fundamenta en la recomendación de OWASP de verificar la autorización en cada petición y
ejecutar sus controles en el servidor. Fuente:
[OWASP, autorización](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).

Ahora cambia una sola condición: Ana solicita el pedido **1043**. Según la regla del caso,
el servidor debe impedir que obtenga los datos de Bruno. Que 1043 sea un número válido y que el
pedido exista no demuestra que Ana tenga permiso para consultarlo. Esta separación entre
identificar un recurso y autorizar su acceso está documentada en
[OWASP, prevención de referencias directas inseguras a objetos](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html).

## 1.3 Qué puede llegar manipulado y dónde comprobarlo

OWASP advierte que la validación realizada con JavaScript en el cliente puede eludirse y que
las entradas deben validarse en el servidor. Un campo oculto o una opción ausente de la pantalla
no constituyen por sí solos un control de seguridad. Fuente:
[OWASP, validación de entradas](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html).

En la aplicación ficticia, eso se traduce en estas decisiones:

| Dato recibido | Supuesto inseguro | Comprobación necesaria en el ejemplo |
| --- | --- | --- |
| Número del pedido | «Si llegó desde la pantalla, pertenece al cliente». | Verificar el permiso del usuario sobre ese pedido. |
| Cantidad de productos | «El formulario impide cantidades negativas». | Validar en el servidor el tipo y el rango admitidos por la regla del negocio. |
| Precio de un producto | «El navegador envió el precio correcto». | Obtener el precio desde la fuente autorizada del sistema; no aceptar el precio recibido como autoridad. |

Las filas son aplicaciones didácticas de dos recomendaciones: validar tanto la forma de los
datos como su significado para el negocio, y comprobar los permisos en cada petición. Fuentes:
[OWASP, validación de entradas](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)
y [OWASP, autorización](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).

**Validar una entrada y autorizar una operación responden preguntas distintas:** «¿este dato
cumple las reglas?» y «¿esta persona puede realizar esta acción sobre este recurso?». Una
comprobación no sustituye a la otra. Fuentes: las dos guías anteriores.

## 1.4 Aplicación al proyecto del equipo

**Trabajo sugerido: 3 minutos, dentro del tiempo del bloque.** Elige una funcionalidad que el
equipo esté construyendo y completa una fila:

| Funcionalidad | Dato que recibe del cliente | Qué se debe comprobar en el servidor | Qué ocurriría si se omite |
| --- | --- | --- | --- |
| Ejemplo didáctico: consultar un pedido | Número del pedido | Que el usuario tenga permiso para consultarlo | Podría revelar datos de otro cliente si devuelve cualquier pedido solicitado |

La evidencia inicial es una **decisión que revisar**, no una afirmación de que el proyecto tenga
ese fallo. Para determinarlo habrá que inspeccionar su implementación y probar su comportamiento.

## Preguntas de comprobación

1. **Componentes:** ¿por qué revisar solo el código escrito por el equipo no basta ante un aviso
   como el de PHP?  
   **Pista:** observa en qué momento puede activarse el fallo descrito para mod_php.
2. **Permisos:** si 1043 es un número válido y existe en la base de datos, ¿qué falta comprobar
   antes de responder a Ana?  
   **Pista:** distingue localizar el pedido de decidir quién puede verlo.
3. **Cliente y servidor:** ¿por qué impedir cantidades negativas en el formulario no completa
   la protección?  
   **Pista:** identifica dónde se ejecuta esa validación y si el servidor puede recibir otra entrada.

## Lo que tenía que aparecer en tu respuesta

| Pregunta | Respuesta | Lo que revela |
| --- | --- | --- |
| 1 · Componentes | **El fallo puede estar en PHP y activarse antes del código de la aplicación; hay que revisar también el componente y su actualización.** | La revisión del código propio y el mantenimiento del entorno atienden problemas distintos. |
| 2 · Permisos | **Comprobar que Ana está autorizada para consultar ese pedido; en la regla del caso, no lo está.** | Un identificador válido no concede acceso. |
| 3 · Cliente y servidor | **La validación del cliente puede eludirse; el servidor debe aplicar la regla sobre la cantidad recibida.** | La comodidad del formulario no demuestra que la petición recibida sea aceptable. |

Las respuestas se apoyan, respectivamente, en el [aviso de PHP](https://www.php.net/archive/2026.php#2026-10-21-5),
la [guía de autorización de OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
y la [guía de validación de OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html).

**Puente al Bloque 2:** el siguiente paso es seguir una entrada hasta la instrucción que la
utiliza: una búsqueda de productos en la base de datos y un comentario que se presenta en el
navegador. En cada caso se compararán el código inseguro, la causa del fallo y la protección.

---

# Bloque 2 · Entradas que terminan interpretándose como código

**Duración:** 35 minutos · 08:50 - 09:25

**Objetivo:** explicar y corregir una inyección SQL y un caso de XSS, identificando dónde una
entrada deja de tratarse como dato y comienza a interpretarse como una instrucción.

## 2.1 SQLi: una búsqueda que cambia de significado

**SQLi**, de *SQL Injection* («inyección SQL»), ocurre cuando una entrada puede alterar la
instrucción enviada a la base de datos. **SQL** significa *Structured Query Language*
(«lenguaje de consultas estructuradas»). La defensa principal de este ejemplo es entregar el
texto de la instrucción y sus valores por separado. Fuente:
[OWASP, consultas parametrizadas](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html#defense-option-1-prepared-statements-with-parameterized-queries).

**Caso didáctico:** la ferretería busca productos por su nombre exacto. La tabla `producto`
contiene dos filas ficticias:

| id | nombre |
| --- | --- |
| 1 | Cemento |
| 2 | Brocha |

`id` es el identificador del producto. El ejemplo utiliza JavaScript con Node.js y SQLite, un
motor de base de datos que permite trabajar en memoria. El archivo
[Ejemplo SQLi](ejemplos/bloque-02-sqli.cjs) crea estos datos, ejecuta ambas funciones y cierra la
base; no conecta con el proyecto ni con datos reales. Fuente del mecanismo de acceso:
[Node.js, módulo SQLite](https://nodejs.org/api/sqlite.html).

### Cómo se ve desde fuera: la dirección de búsqueda

Una **URL**, *Uniform Resource Locator* («localizador uniforme de recursos»), identifica un
recurso. En el ejemplo, `https://ferreteria.example/productos?nombre=Cemento` contiene el sitio,
la ruta `/productos` y el parámetro de consulta `nombre=Cemento`. `?` abre la consulta de la
dirección y `=` separa el nombre del parámetro de su valor. Fuente:
[MDN, partes de una URL](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL).

`https` indica HTTP protegido mediante TLS (*Transport Layer Security*, «seguridad de la capa
de transporte»), cuya función se retoma en el Bloque 3. Fuente:
[MDN, TLS](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security).
El dominio `.example` está reservado para documentación. **Las direcciones y los intercambios
de estos apartados son ejemplos didácticos propuestos, no rutas publicadas ni capturas de un
servidor ejecutado.** Se conectan con las funciones que sí se probaron. Fuente de la reserva:
[especificación de dominios para ejemplos, sección 2](https://www.rfc-editor.org/rfc/rfc2606.html#section-2).

| Paso | Dirección que se solicita | Qué llega a `buscarInseguro(nombre)` o a `buscarSeguro(nombre)` |
| --- | --- | --- |
| Búsqueda normal | `https://ferreteria.example/productos?nombre=Cemento` | `Cemento` |
| Búsqueda manipulada | `https://ferreteria.example/productos?nombre=%27+OR+1%3D1+--` | `' OR 1=1 --` |

La segunda dirección se generó y se volvió a interpretar con `URLSearchParams` en Node.js.
En esa codificación, `%27` representa la comilla simple, `+` un espacio y `%3D` el signo igual.
**Codificar el transporte no elimina el contenido de la entrada.** Fuente:
[MDN, codificación con URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams#percent_encoding).

Para una ruta que entregara las filas como respuesta, la función insegura devolvería Cemento
y Brocha ante la segunda dirección; la corregida devolvería una lista vacía, porque ese nombre
no existe. Esta proyección se basa en la salida ejecutada de 2.3. La evidencia del fallo sería
que una búsqueda por nombre exacto devuelve filas por una condición introducida en la entrada.

**Dirección → parámetro `nombre` decodificado → función de búsqueda → consulta → filas devueltas.**

### Código inseguro: concatenar la entrada

En el archivo, `db` representa la conexión a la base ficticia. `nombre` recibe el texto de
búsqueda. El operador `+` une fragmentos de texto; `prepare` prepara la instrucción recibida,
`all` la ejecuta y obtiene sus filas, y `return` devuelve el resultado de la función.
Fuente de los métodos: [Node.js, SQLite](https://nodejs.org/api/sqlite.html).

```js
function buscarInseguro(nombre) {
  const sql = "SELECT id, nombre FROM producto WHERE nombre = '" + nombre + "' ORDER BY id";
  return db.prepare(sql).all();
}
```

En esa instrucción, `SELECT` selecciona columnas, `FROM` indica la tabla, `WHERE` filtra y
`ORDER BY id` ordena por identificador. `=` compara valores. Las comillas simples delimitan un
texto SQL. Fuentes: [SQLite, SELECT](https://www.sqlite.org/lang_select.html) y
[SQLite, expresiones y literales](https://www.sqlite.org/lang_expr.html).

Con `Cemento`, el código construye:

```sql
SELECT id, nombre FROM producto WHERE nombre = 'Cemento' ORDER BY id
```

Ahora se utiliza esta entrada de laboratorio:

```text
' OR 1=1 --
```

La instrucción construida pasa a ser:

```sql
SELECT id, nombre FROM producto WHERE nombre = '' OR 1=1 --' ORDER BY id
```

| Fragmento | Qué cambia en esta consulta |
| --- | --- |
| Primera comilla `'` de la entrada | Cierra el texto que el programa había abierto después de `nombre =`. Queda una comparación con el texto vacío `''`. |
| `OR` | Une dos condiciones; basta con que una se cumpla. |
| `1=1` | Compara dos valores iguales: la condición se cumple para las dos filas. |
| `--` | Comienza un comentario hasta el final de la línea; la comilla y el ordenamiento añadidos por el programa dejan de actuar como instrucciones. |

La interpretación de operadores y comillas está documentada en
[SQLite, expresiones](https://www.sqlite.org/lang_expr.html); el comentario, en
[SQLite, sintaxis de comentarios](https://www.sqlite.org/lang_comment.html).

**El fallo está en construir la instrucción con la entrada.** Llamar a `prepare` después de
concatenarla no recupera la separación entre código y datos. En este ejemplo, la consulta
ya alterada llega completa al motor. Evidencia: ejecución del archivo enlazado y salida de 2.3.

### Código corregido: un valor separado de la instrucción

```js
function buscarSeguro(nombre) {
  const sql = 'SELECT id, nombre FROM producto WHERE nombre = ? ORDER BY id';
  return db.prepare(sql).all(nombre);
}
```

`?` reserva el lugar de un **parámetro**, un valor entregado por separado. `all(nombre)` vincula
la entrada con ese lugar. No se ponen comillas alrededor del marcador. Fuentes:
[Node.js, parámetros de SQLite](https://nodejs.org/api/sqlite.html) y
[SQLite, parámetros](https://www.sqlite.org/lang_expr.html#parameters).

En la prueba, la entrada manipulada busca literalmente un nombre que contiene esos caracteres;
no existe en la tabla y el resultado es vacío. La búsqueda normal sigue encontrando Cemento.
La salida de 2.3 permite comprobar ambos resultados.

Los parámetros son para **valores**. Si una pantalla permite elegir una columna de ordenamiento,
el nombre de esa columna debe seleccionarse entre opciones permitidas por el programa. No debe
pegarse cualquier texto recibido en la instrucción. Fuente:
[OWASP, validación de opciones permitidas](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html#defense-option-3-allow-list-input-validation).

## 2.2 XSS: un comentario que el navegador interpreta

**XSS**, de *Cross-Site Scripting* («secuencias de comandos entre sitios»), permite introducir
contenido que ejecute código en el navegador dentro del contexto del sitio vulnerable. Fuente:
[documentación web MDN, XSS](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS).

**HTML** significa *HyperText Markup Language* («lenguaje de marcado de hipertexto»): describe
la estructura del contenido web. El **DOM**, *Document Object Model* («modelo de objetos del
documento»), representa ese documento mediante objetos que JavaScript puede consultar y
modificar. Fuentes: [MDN, HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)
y [MDN, introducción al DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction).

**Caso didáctico:** la ferretería muestra el comentario de un pedido. La variable `comentario`
representa un texto no confiable recibido de un usuario. Se crea un elemento `div`, un
contenedor HTML, y se añade al cuerpo del documento con `append`. Fuentes:
[MDN, createElement](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement)
y [MDN, append](https://developer.mozilla.org/en-US/docs/Web/API/Element/append).

### Cómo se ve desde fuera: enviar un comentario y abrir el pedido

Se propone una ruta para enviar comentarios y otra para consultar el pedido:

| Paso | Petición propuesta | Dato que cambia o efecto que debe observarse |
| --- | --- | --- |
| 1 · Uso normal | `POST https://ferreteria.example/pedidos/1042/comentarios` | Se envía el campo `comentario` con `Entrega antes de las 18:00`. |
| 2 · Entrada manipulada | La misma ruta y el mismo método | Se reemplaza el valor de `comentario` por el marcado de imagen del ejemplo siguiente. |
| 3 · Lectura | `GET https://ferreteria.example/pedidos/1042` | La pantalla presenta el comentario: hay que observar si inserta texto o interpreta HTML. |

**`POST`** envía datos para procesamiento; **`GET`** solicita un recurso. El comentario puede
viajar en el **cuerpo** de la petición, separado de la dirección. Las **cabeceras** aportan
metadatos, como el formato de ese cuerpo. Fuentes:
[MDN, mensajes HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages),
[GET](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/GET)
y [POST](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/POST).

Por ejemplo, un formulario codificado enviaría este cuerpo para la entrada manipulada:

```text
comentario=%3Cimg+src%3D%22data%3Aimage%2Fpng%3Bbase64%2CAA%3D%3D%22+onerror%3D%22this.dataset.ejecutado%3D%27si%27%22%3E
```

Este cuerpo se generó con `URLSearchParams`; al decodificarlo recupera el valor de `comentario`
mostrado en el código. La prueba de navegador de 2.3 comprueba qué ocurre al presentarlo; **no
implementa las rutas ni el almacenamiento propuestos aquí**. Si una aplicación conserva la
entrada y la ejecuta al mostrarla a otros usuarios, se trata de **XSS almacenado**. Fuente de
esta clasificación: [MDN, XSS](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS).

**Formulario → cuerpo de la petición → comentario → presentación con `innerHTML` o `textContent`.**

### Código inseguro: interpretar el comentario como HTML

El siguiente fragmento se ejecuta en el navegador. Su única señal de ejecución es una marca en
el elemento creado; no envía información ni modifica datos del proyecto.

```js
const comentario = '<img src="data:image/png;base64,AA==" onerror="this.dataset.ejecutado=\'si\'">';
const salida = document.createElement('div');
document.body.append(salida);
salida.innerHTML = comentario;
```

`innerHTML` interpreta la cadena como HTML. En esta entrada, `img` describe una imagen y `src`
contiene datos de imagen deliberadamente inválidos. `onerror` es un manejador: código asociado
al error de carga. `this` señala la imagen y `dataset.ejecutado = 'si'` le asigna la marca
`data-ejecutado="si"`. `\'` permite escribir una comilla simple dentro del texto JavaScript
delimitado por comillas simples. Fuentes:
[MDN, riesgo de innerHTML con imágenes](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML#security_considerations),
[MDN, direcciones data](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/data),
[MDN, dataset](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset)
y [MDN, textos y escapes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#string_literals).

En `image/png`, **PNG** significa *Portable Network Graphics*, un formato de imagen.
**Base64** codifica datos como texto; no valida que esos datos formen una imagen correcta.
Fuentes: [MDN, formato PNG](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types#png_portable_network_graphics)
y [MDN, direcciones data y codificación Base64](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/data).

El punto vulnerable es `salida.innerHTML = comentario`: entrega el contenido no confiable al
intérprete de HTML. No hace falta que la entrada contenga una etiqueta `script` para que exista
ejecución. Fuente: [MDN, consideraciones de seguridad de innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML#security_considerations).

### Código corregido: presentar el comentario como texto

```js
const comentario = '<img src="data:image/png;base64,AA==" onerror="this.dataset.ejecutado=\'si\'">';
const salida = document.createElement('div');
document.body.append(salida);
salida.textContent = comentario;
```

`textContent` introduce texto: en un contenedor como este `div`, muestra los caracteres del
comentario sin crear la imagen. Fuente:
[MDN, diferencias entre textContent e innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent#differences_from_innerhtml).

Esta solución corresponde a un **comentario de texto plano**. Si el producto necesita admitir
HTML con formato, hace falta una sanitización que conserve únicamente el contenido permitido,
mediante una biblioteca mantenida. Si el dato se coloca en otro contexto, como un enlace, cambia
el control necesario. **CSP**, *Content Security Policy* («política de seguridad de contenido»),
puede aportar una capa adicional de restricciones del navegador; no sustituye la corrección del
punto vulnerable. Fuente: [OWASP, prevención de XSS](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html).

## 2.3 Comprobar la protección y el uso legítimo

### Resultado ejecutado: búsqueda SQL

Desde la carpeta de la clase, ejecuta `node ejemplos/bloque-02-sqli.cjs`. `node` ejecuta el
archivo JavaScript; se necesita una instalación que incluya el módulo `node:sqlite`. La prueba
se realizó con Node.js **24.18.0** y la base ficticia en memoria. Salida literal:

```text
Entrada: "Cemento"
Inseguro: [{"id":1,"nombre":"Cemento"}]
Seguro: [{"id":1,"nombre":"Cemento"}]
Entrada: "' OR 1=1 --"
Inseguro: [{"id":1,"nombre":"Cemento"},{"id":2,"nombre":"Brocha"}]
Seguro: []
Entrada: "Brocha d'oro"
Inseguro: error SQL
Seguro: []
```

`[]` representa una lista sin filas. El último nombre no existe en la tabla: sirve para comprobar
que una comilla legítima no rompe la consulta parametrizada. La versión insegura produce un
error; el archivo lo captura y muestra `error SQL` en vez del mensaje interno de SQLite.

### Resultado ejecutado: comentario en el navegador

**JSON** significa *JavaScript Object Notation* («notación de objetos de JavaScript»); aquí se
usa para representar los resultados con nombres y valores. `true` significa verdadero:
`textoLiteral` indica que el texto mostrado coincide con toda la entrada. Fuente:
[MDN, JSON](https://developer.mozilla.org/en-US/docs/Glossary/JSON).

Se comprobó la asignación de la misma entrada a dos contenedores, uno con `innerHTML` y otro con
`textContent`, en una página local vacía (`about:blank`). Después del error de carga se contó el
número de imágenes y se consultó la marca de ejecución. Resultado literal del instrumento de
comprobación:

```json
{
  "inseguro": {
    "imagenes": 1,
    "ejecutado": "si"
  },
  "seguro": {
    "imagenes": 0,
    "textoLiteral": true
  }
}
```

Este resultado corresponde a esa prueba aislada. Una aplicación con políticas adicionales puede
bloquear el manejador; la corrección sigue siendo evitar interpretar el comentario de texto
plano como HTML. Fuente del papel complementario de las políticas:
[OWASP, prevención de XSS](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html).

También se ejecutó la asignación del comentario legítimo `Entrega antes de las 18:00` mediante
`textContent`. El instrumento recuperó el texto del contenedor y devolvió:

```json
{
  "comentarioLegitimo": "Entrega antes de las 18:00"
}
```

Repite ambas entradas y registra el comportamiento observado en tu navegador.

## 2.4 Aplicación al proyecto del equipo

**Trabajo sugerido: 5 minutos, dentro del bloque.** Retoma la funcionalidad elegida y sigue una
entrada hasta donde se utiliza. Trabaja en el entorno local del equipo con datos ficticios.

1. Si llega a una consulta, identifica si se concatena con la instrucción o se entrega como
   parámetro. Si llega a la pantalla, identifica si se presenta como texto o se interpreta como HTML.
2. Explica qué espera aceptar esa función y propone una corrección acorde con su tecnología.
3. Registra la URL, el método, el parámetro o campo modificado y los resultados esperados del
   uso legítimo y del abuso. Si puedes ejecutar la funcionalidad, compara el resultado observado
   antes y después; si no, anota la prueba pendiente.

Para observar una petición del proyecto, abre las herramientas de desarrollo del navegador y
su panel **Red / Network**, realiza la operación y selecciona la petición correspondiente.
Examina dirección, método, cabeceras, parámetros o cuerpo y respuesta. En Firefox, el monitor de
red documenta esas vistas. Fuente:
[Firefox, detalles de una petición](https://firefox-source-docs.mozilla.org/devtools-user/network_monitor/request_details/index.html).

| Entrada revisada | Punto donde se utiliza | Riesgo identificado | Protección | Prueba y resultado observado o pendiente |
| --- | --- | --- | --- | --- |
| Completar con una entrada del proyecto | Consulta o presentación en pantalla | Explicar a partir del código | Indicar la corrección concreta | Separar lo ejecutado de lo propuesto |

Si se utiliza un agente de IA (**inteligencia artificial**) como apoyo, puede proponer una
corrección y casos de prueba a partir de un fragmento sin secretos. El equipo debe explicar el
cambio y ejecutar las comprobaciones: una sugerencia del agente no se registra como prueba
superada. Esta es la regla de trabajo del taller.

## Preguntas de comprobación

1. **SQLi:** ¿por qué `prepare` no protege la primera función, pero el parámetro de la segunda
   sí evita que la entrada de la prueba altere la consulta?  
   **Pista:** compara qué recibe `prepare` y cuándo se entrega `nombre`.
2. **XSS:** ¿por qué la misma entrada crea una imagen y ejecuta su manejador con `innerHTML`,
   pero queda como caracteres con `textContent`?  
   **Pista:** identifica cuál de las dos propiedades interpreta HTML.
3. **Verificación:** ¿basta con comprobar que la entrada manipulada ya no produce el abuso?  
   **Pista:** revisa la búsqueda de Cemento y el comentario legítimo propuesto.

## Lo que tenía que aparecer en tu respuesta

| Pregunta | Respuesta | Lo que revela |
| --- | --- | --- |
| 1 · SQLi | **La primera función prepara una instrucción ya alterada. La segunda conserva la instrucción y vincula `nombre` como valor en `?`.** | El método importa junto con la forma en que se le entregan los datos. |
| 2 · XSS | **`innerHTML` interpreta el marcado; `textContent` lo inserta como texto en el contenedor.** | La protección depende del lugar y la forma en que se usa el dato. |
| 3 · Verificación | **También hay que comprobar que el uso legítimo conserva el resultado esperado.** | Una corrección se comprueba por la protección y por el comportamiento que la funcionalidad debe mantener. |

Las dos primeras respuestas se apoyan en los ejemplos ejecutados y en la documentación de
[Node.js, SQLite](https://nodejs.org/api/sqlite.html),
[MDN, innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML)
y [MDN, textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent).
La tercera aplica el criterio de comprobación del taller.

**Puente al Bloque 3:** una consulta parametrizada puede buscar correctamente un pedido y aun
así entregárselo a quien no corresponde. El siguiente control será determinar quién solicita
la operación y qué permiso tiene sobre ese recurso.

---

# Bloque 3 · Identidad, permisos y acciones

**Duración:** 35 minutos · 09:25 - 10:00

**Objetivo:** distinguir autenticación, sesión, autorización y protección contra CSRF, y
comprobar por qué una consulta o una modificación necesita los controles que le corresponden.

## 3.1 Entrar al sistema no concede permiso sobre todo

En el caso didáctico, Ana es la cliente **1** y tiene el pedido **1042**. Bruno es el cliente
**2** y tiene el pedido **1043**. La regla sigue siendo que cada cliente puede consultar y
cancelar solamente sus propios pedidos. Los pedidos comienzan en estado `pendiente`.

| Concepto | Pregunta que responde | Aplicación al caso |
| --- | --- | --- |
| **Autenticación** | ¿Se ha verificado la identidad que declara la persona? | Ana presenta sus credenciales y el sistema comprueba que corresponden a su cuenta. |
| **Sesión** | ¿Cómo se vinculan las siguientes peticiones con esa identidad verificada? | Un identificador de sesión permite al servidor recuperar la sesión de Ana. |
| **Autorización** | ¿Puede esa identidad realizar esta acción sobre este recurso? | Antes de consultar o cancelar el pedido 1043, el servidor comprueba si Ana tiene permiso. |

Fuentes: [OWASP, autenticación](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html),
[OWASP, gestión de sesiones](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
y [OWASP, autorización](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).
OWASP es *Open Worldwide Application Security Project*, el proyecto abierto mundial de
seguridad de aplicaciones presentado en el Bloque 1.

### Contraseñas: qué debe evitar el inicio de sesión

Guardar una contraseña en texto plano permite leerla directamente si se expone ese
almacenamiento. Debe guardarse un **hash de contraseña**: una representación calculada con un
algoritmo específico para este propósito, que se verifica mediante una biblioteca adecuada.
OWASP recomienda Argon2id y contempla otras opciones según el entorno. La **sal** es un valor
aleatorio distinto para cada contraseña; las bibliotecas adecuadas suelen gestionar su creación.
Fuente: [OWASP, almacenamiento de contraseñas](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html).

No se debe registrar un inicio de sesión exitoso porque el navegador envió un nombre de
usuario, un identificador o un rol. El sistema debe verificar las credenciales y limitar los
intentos de acceso para reducir las pruebas automatizadas de contraseñas. Fuente:
[OWASP, autenticación y limitación de intentos](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html#login-throttling).

### Sesiones: qué conservar y qué proteger

Una **cookie** es un dato que el servidor puede indicar al navegador que conserve y envíe en
peticiones posteriores según sus reglas. Para una sesión mantenida en el servidor, el navegador
transporta un identificador; la identidad y los permisos no se aceptan porque vengan declarados
en un formulario. Fuentes: [MDN, Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
y [OWASP, gestión de sesiones](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html).

**HTTPS** corresponde a *Hypertext Transfer Protocol Secure*: HTTP protegido mediante **TLS**,
*Transport Layer Security* («seguridad de la capa de transporte»). TLS protege la comunicación;
no decide quién puede consultar un pedido. Fuente:
[MDN, seguridad de la capa de transporte](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security).

| Decisión insegura | Medida de protección |
| --- | --- |
| Mantener el mismo identificador antes y después de iniciar sesión | Regenerarlo al autenticar y al cambiar privilegios; invalidar el anterior. |
| Dejar una sesión válida indefinidamente o después del cierre de sesión | Aplicar vencimiento e invalidación en el servidor. |
| Enviar la cookie sin restricciones apropiadas | Configurar sus atributos según la aplicación y utilizar HTTPS. |

Fuente: [OWASP, ciclo de vida de la sesión](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html).

En una cookie de sesión, **`Secure`** restringe el envío a conexiones seguras, con excepciones
de desarrollo como localhost; **`HttpOnly`** impide que JavaScript lea la cookie directamente;
**`SameSite`** controla su envío entre sitios. `Strict` es más restrictivo que `Lax`, que admite
ciertas navegaciones entre sitios con métodos seguros. No se elige el atributo solo por su
nombre: debe ser compatible con los flujos de la aplicación. Fuente:
[MDN, atributos de Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie).

`HttpOnly` no impide por sí solo que el navegador envíe peticiones autenticadas. Por eso no
sustituye la protección contra CSRF. Fuente:
[OWASP, alcance de HttpOnly](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html#httponly-attribute).

## 3.2 IDOR: cambiar el número y obtener un pedido ajeno

**IDOR** significa *Insecure Direct Object Reference*: «referencia directa insegura a un
objeto». En este caso, el objeto es un pedido y su referencia directa es el número. El fallo
aparece si se devuelve el pedido solicitado sin comprobar el permiso sobre él. Fuente:
[OWASP, prevención de IDOR](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html).

### Cómo se ve desde fuera: cambiar 1042 por 1043

Ana abre su pedido y cambia solamente el último número de la dirección:

```text
https://ferreteria.example/pedidos/1042
https://ferreteria.example/pedidos/1043
```

La petición propuesta para el segundo caso tiene esta forma simplificada:

```http
GET /pedidos/1043 HTTP/1.1
Host: ferreteria.example
Cookie: sesion=SESION_DE_ANA
```

`HTTP/1.1` indica la versión del protocolo representada; `Host`, el servidor de destino;
`Cookie`, la cookie enviada. `SESION_DE_ANA` es un marcador didáctico, no una credencial real.
**No se cambia de cuenta: se mantiene la sesión y se cambia el recurso solicitado.** Fuentes
del formato: [MDN, mensajes HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages)
y [MDN, Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cookie).

| Implementación de la ruta propuesta | Respuesta que se proyecta desde el laboratorio | Qué evidencia el resultado |
| --- | --- | --- |
| Invoca `consultarInseguro` con la sesión de Ana y el número 1043 | 200 con el pedido 1043, cuyo `cliente_id` es 2 | Se entregan datos del cliente Bruno a Ana. |
| Invoca `consultarSeguro` con los mismos datos | 404 sin datos del pedido | Se mantiene la restricción por propietario. |

Las respuestas de la tabla se apoyan en las funciones y salidas de 3.4; no son capturas HTTP.
El código 404 por sí solo no acredita una autorización correcta: también se revisa que no se
revelen datos y que el pedido propio siga accesible. La técnica de cambiar un identificador se
documenta en [MDN, IDOR](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/IDOR).

**Número en la ruta → parámetro `numero` → sesión de Ana → comprobación de propietario → respuesta.**

El [laboratorio de permisos](ejemplos/bloque-03-permisos.cjs) usa Node.js y SQLite en memoria.
Parte del supuesto explícito de que Ana **ya se autenticó**. `resolverSesion(idSesion)` consulta
un registro mantenido por el servidor y devuelve la sesión correspondiente o `null`, que
representa ausencia de sesión. `sesion.usuarioId` procede de ese registro; no del número de
cliente que alguien escriba en la petición. El archivo crea identificadores aleatorios para la
prueba y no implementa un servicio completo de inicio de sesión.

Los ejemplos devuelven objetos con un campo `codigo` para representar una decisión del servidor.
En una aplicación HTTP, estos valores corresponden a respuestas: **200**, operación exitosa;
**401**, falta autenticación válida; **403**, operación rechazada; **404**, recurso no encontrado.
Se utiliza 404 también para un pedido fuera del conjunto accesible al usuario, sin revelar sus
datos. Fuente: [MDN, códigos de respuesta HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status).

En JavaScript, `if` ejecuta una decisión, `!` niega un valor y `return` termina la función
devolviendo el resultado. En `if (!sesion)`, la ausencia de sesión hace que se devuelva 401.
Fuentes: [MDN, if](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else),
[negación lógica](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT)
y [return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return).

### Código inseguro: comprobar la sesión y omitir el permiso

`get(numero)` ejecuta la consulta con el número como parámetro y recupera una fila o ningún
resultado. `SELECT *` selecciona todas las columnas de esta pequeña tabla de laboratorio.
Fuentes: [Node.js 24.18.0, SQLite](https://nodejs.org/download/release/v24.18.0/docs/api/sqlite.html)
y [SQLite, SELECT](https://www.sqlite.org/lang_select.html).

```js
function consultarInseguro(idSesion, numero) {
  const sesion = resolverSesion(idSesion);
  if (!sesion) return { codigo: 401 };
  const pedido = db.prepare('SELECT * FROM pedido WHERE numero = ?').get(numero);
  if (!pedido) return { codigo: 404 };
  return { codigo: 200, pedido };
}
```

La consulta está parametrizada. Sin embargo, solo filtra por `numero`: no relaciona el pedido
con el cliente autenticado. La prueba de 3.4 muestra que la sesión de Ana obtiene el pedido
1043 de Bruno. Es el fallo de autorización descrito por
[OWASP en su guía de IDOR](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html).

### Código corregido: limitar la consulta al conjunto permitido

La tabla guarda el propietario en `cliente_id`. La condición `AND` exige que se cumplan las dos
comparaciones: número solicitado **y** cliente autenticado. Los dos valores se vinculan a los
dos marcadores `?`, en el mismo orden. Fuentes:
[SQLite, expresiones](https://www.sqlite.org/lang_expr.html)
y [Node.js 24.18.0, parámetros](https://nodejs.org/download/release/v24.18.0/docs/api/sqlite.html).

```js
function consultarSeguro(idSesion, numero) {
  const sesion = resolverSesion(idSesion);
  if (!sesion) return { codigo: 401 };
  const pedido = db.prepare(
    'SELECT * FROM pedido WHERE numero = ? AND cliente_id = ?'
  ).get(numero, sesion.usuarioId);
  if (!pedido) return { codigo: 404 };
  return { codigo: 200, pedido };
}
```

Para esta regla de negocio, se busca dentro de los pedidos de la identidad verificada. Un
identificador difícil de adivinar puede aportar una barrera adicional, pero no reemplaza el
permiso. Fuente: [OWASP, prevención de IDOR](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html).

## 3.3 CSRF: la sesión es válida, pero la acción fue inducida

**CSRF** significa *Cross-Site Request Forgery*: «falsificación de peticiones entre sitios».
En un ataque de este tipo, otro sitio induce al navegador de una persona autenticada a enviar
una petición no deseada. Si las reglas de las cookies permiten adjuntar sus credenciales y la
aplicación acepta esa petición sin la protección correspondiente, puede ejecutarse una acción
con su sesión. No requiere que el atacante conozca la contraseña. Fuente:
[MDN, mecanismo de CSRF](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF).

**Escenario didáctico:** Ana tiene abierta la ferretería y después visita otra página que
intenta provocar una cancelación de su pedido 1042. La aplicación comprueba que el pedido
pertenece a Ana, pero eso no distingue la operación legítima de la petición inducida.
La viabilidad en un navegador concreto depende también de la política de cookies y de las
restricciones del navegador; este escenario no afirma que cualquier petición entre sitios
lleve siempre la sesión. Fuente: [MDN, CSRF](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF).

### Cómo se ve desde fuera: la dirección es la misma, cambia la petición

Aquí no hace falta cambiar 1042 por un pedido ajeno. Se intenta cancelar **el pedido de Ana**
aprovechando su sesión. Los siguientes fragmentos propuestos omiten cabeceras de transporte y
usan marcadores en lugar de secretos; no representan peticiones capturadas.

Una operación legítima podría enviar:

```http
POST /pedidos/1042/cancelar HTTP/1.1
Host: ferreteria.example
Origin: https://ferreteria.example
Cookie: sesion=SESION_DE_ANA
Content-Type: application/x-www-form-urlencoded

csrfToken=TOKEN_DE_ANA
```

La petición inducida desde otro sitio, **si el navegador permite adjuntar esa cookie**, podría
tener la misma ruta pero otro origen y no incluir el token:

```http
POST /pedidos/1042/cancelar HTTP/1.1
Host: ferreteria.example
Origin: https://otra-pagina.example
Cookie: sesion=SESION_DE_ANA
Content-Type: application/x-www-form-urlencoded

```

`Origin` identifica el origen de la petición; `Content-Type` indica el formato del cuerpo.
`application/x-www-form-urlencoded` corresponde a campos de formulario codificados como
nombre y valor. La línea vacía separa cabeceras y cuerpo; el segundo fragmento representa un
cuerpo vacío. `TOKEN_DE_ANA` es un marcador del token legítimo, diferente del identificador de
sesión. Fuentes: [MDN, Origin](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Origin),
[MDN, POST y cuerpos de formulario](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/POST)
y [MDN, mensajes HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages).

Si se conecta la segunda petición con `cancelarInseguro`, el laboratorio proyecta una
cancelación exitosa. Con `cancelarSeguro`, la ausencia de token produce 403 y el pedido sigue
pendiente. El código de este laboratorio comprueba el token; **no implementa una validación de
`Origin`**. Esa cabecera se muestra para entender la procedencia y puede formar parte de una
defensa adicional. Fuente: [OWASP, comprobación del origen](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html#verifying-the-origin-with-standard-headers).

La barra de direcciones no muestra el cuerpo ni las cookies de una petición. Para comprender
este caso se debe inspeccionar la petición completa; ver solamente `/pedidos/1042/cancelar` no
permite distinguir las dos operaciones propuestas. Fuente del desglose:
[MDN, mensajes HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages).

**Acción inducida → petición con la sesión de Ana → validación CSRF → permiso sobre 1042 → cambio o rechazo.**

### Código inseguro: tener permiso no cubre la petición inducida

La siguiente función conserva la autorización del apartado anterior. **Su fallo específico
es omitir la protección contra CSRF** cuando se usa para una modificación autenticada mediante
cookie. `UPDATE` modifica una fila y `SET` asigna el nuevo estado. `run` ejecuta la modificación.
`!==` compara desigualdad sin convertir tipos: si la consulta no devuelve 200, la función
termina sin modificar. Fuentes: [SQLite, UPDATE](https://www.sqlite.org/lang_update.html),
[Node.js 24.18.0, SQLite](https://nodejs.org/download/release/v24.18.0/docs/api/sqlite.html)
y [MDN, desigualdad estricta](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_inequality).

```js
function cancelarInseguro(idSesion, numero) {
  const consulta = consultarSeguro(idSesion, numero);
  if (consulta.codigo !== 200) return consulta;
  db.prepare('UPDATE pedido SET estado = ? WHERE numero = ? AND cliente_id = ?')
    .run('cancelado', numero, consulta.pedido.cliente_id);
  return { codigo: 200, estado: 'cancelado' };
}
```

### Código corregido para el laboratorio: validar un token vinculado a la sesión

Un **token contra CSRF** es un valor secreto e impredecible generado por el servidor. En el
patrón utilizado, se conserva en la sesión, se entrega a la página legítima y esta lo devuelve
en un campo de formulario o una cabecera de la petición. El servidor lo valida antes del
cambio. Debe usarse la protección existente del framework cuando esté disponible. Fuente:
[OWASP, patrón de token sincronizado](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html#synchronizer-token-pattern).

En el ejemplo, `sesion.csrfToken` contiene el valor generado para esa sesión; `tokenRecibido`
contiene el que acompaña a la operación. `typeof` obtiene el tipo, `'string'` significa texto
y el operador `||` combina alternativas: basta que una condición sea verdadera para rechazar.
Fuentes: [MDN, typeof](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)
y [MDN, operador OR](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR).

```js
function cancelarSeguro(idSesion, numero, tokenRecibido) {
  const sesion = resolverSesion(idSesion);
  if (!sesion) return { codigo: 401 };
  if (typeof tokenRecibido !== 'string' || tokenRecibido !== sesion.csrfToken) {
    return { codigo: 403 };
  }
  return cancelarInseguro(idSesion, numero);
}
```

La última línea reutiliza la modificación que **ya comprueba el propietario**. La protección
añadida se ejecuta antes. La prueba incluye un token correcto de Ana intentando cancelar el
pedido de Bruno: debe seguir rechazándose. Es una aplicación didáctica de controles separados;
los resultados se muestran en 3.4.

El laboratorio prueba estas decisiones mediante llamadas locales a funciones. No publica rutas
web ni demuestra por sí mismo el transporte de cookies entre sitios. En la aplicación real,
además hay que integrar el gestor de sesiones, validar los datos y aplicar la protección CSRF
en todas las rutas que cambian estado. Fuente:
[OWASP, prevención de CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).

Los **métodos HTTP** indican el propósito de la petición: **`GET`** solicita una representación
del recurso y no debe usarse para cancelar pedidos; **`POST`** envía datos para que el servidor
los procese y puede producir cambios. Fuentes: [MDN, GET](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/GET)
y [MDN, POST](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/POST).
Usar `POST` por sí solo no bloquea CSRF: el ataque puede enviar un formulario con ese método.
Fuente: [MDN, CSRF](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF).

**`SameSite` complementa la defensa**, según el flujo; no reemplaza automáticamente la
validación del token en este patrón. Un XSS que ejecute código dentro del sitio puede comprometer
sus defensas contra CSRF, por lo que también se mantiene la protección del Bloque 2. Fuente:
[OWASP, prevención de CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).

## 3.4 Comprobar identidad, permisos y cambios

Desde la carpeta de la clase, ejecuta `node ejemplos/bloque-03-permisos.cjs`. El archivo recrea
los dos pedidos ficticios en memoria. Sus comprobaciones verifican también el estado guardado:
un rechazo no debe dejar el pedido cancelado. Se ejecutó con Node.js **24.18.0**. Salida literal:

```text
Consulta ajena insegura: {"codigo":200,"pedido":{"numero":1043,"cliente_id":2,"estado":"pendiente"}}
Consulta ajena protegida: {"codigo":404}
Consulta propia protegida: {"codigo":200,"pedido":{"numero":1042,"cliente_id":1,"estado":"pendiente"}}
Consulta sin sesion valida: {"codigo":401}
Cancelacion insegura sin token: {"codigo":200,"estado":"cancelado"}
Cancelacion protegida sin token: {"codigo":403,"estado":"pendiente"}
Cancelacion protegida con token incorrecto: {"codigo":403,"estado":"pendiente"}
Token valido sobre pedido ajeno: {"codigo":404,"estado":"pendiente"}
Cancelacion legitima protegida: {"codigo":200,"estado":"cancelado"}
Consulta tras invalidar sesion: {"codigo":401}
```

El token válido no anula el permiso sobre el pedido. La última línea corresponde a una
invalidación local del registro de sesión; no prueba un flujo completo de cierre de sesión
en navegador. Estas salidas describen exclusivamente el archivo ejecutado.

### Aplicación al proyecto del equipo

**Trabajo sugerido: 5 minutos, dentro del bloque.** Selecciona una consulta privada y, si existe,
una modificación asociada. Define primero quién puede realizarlas y sobre qué recursos.

| Comprobación propuesta | Qué observar en el proyecto |
| --- | --- |
| Usuario sin sesión válida | Que la operación privada no entregue datos ni modifique registros. |
| Usuario A solicita un recurso de B | Que se aplique la regla de permiso sobre ese recurso. |
| Operación legítima sobre recurso propio | Que mantenga el resultado esperado. |
| Modificación sin token o con token incorrecto, si se usa el patrón de sesión con cookie | Que se rechace y el estado no cambie. |
| Modificación con token válido sobre recurso ajeno | Que la autorización siga impidiendo el cambio. |

Registra la URL y el método, con qué cuenta se ejecutó la prueba, qué identificador o campo se
cambió, el código de respuesta y si se devolvieron datos o cambió el estado. Conserva la relación
con el control encontrado en el código. Omite los valores reales de cookies y tokens del registro
compartido; basta indicar la cuenta y si el token estaba presente y era válido.

Si el equipo utiliza
otra arquitectura de autenticación, identifica cómo transporta las credenciales antes de
aplicar una defensa contra CSRF. No traslades la tabla como si todos los sistemas utilizaran
sesiones con cookies. Fuente del alcance del mecanismo:
[MDN, CSRF](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF).

Si un agente de inteligencia artificial ayuda a revisar los permisos, entrégale la regla
explícita y fragmentos sin secretos. El equipo decide la regla de acceso y ejecuta las pruebas;
una afirmación del agente no acredita que el control funcione. Es el criterio de trabajo del taller.

## Preguntas de comprobación

1. **Identidad y autorización:** ¿por qué la primera consulta devuelve el pedido de Bruno
   aunque la sesión de Ana sea válida y la consulta esté parametrizada?  
   **Pista:** observa las condiciones del `WHERE` y compáralas con la regla del caso.
2. **Petición inducida:** ¿por qué comprobar que Ana es propietaria de 1042 no basta para
   proteger su cancelación frente a CSRF?  
   **Pista:** identifica con qué sesión llegaría la petición inducida y qué falta validar.
3. **Controles combinados:** ¿qué debe pasar si Ana envía su token válido para cancelar 1043?  
   **Pista:** compara el control del token con la condición `cliente_id` y revisa la salida.

## Lo que tenía que aparecer en tu respuesta

| Pregunta | Respuesta | Lo que revela |
| --- | --- | --- |
| 1 · Identidad y autorización | **La consulta comprueba sesión y número, pero omite el permiso sobre el pedido.** | Parametrizar y autenticar no establecen quién puede acceder a cada recurso. |
| 2 · Petición inducida | **Puede llegar con la sesión válida de Ana y dirigirse a un pedido suyo; falta la protección contra la petición inducida.** | Una identidad y un permiso válidos no sustituyen el control CSRF. |
| 3 · Controles combinados | **Debe rechazarse sin cambiar el pedido; el laboratorio devuelve 404 y conserva `pendiente`.** | El token de una sesión no concede permisos sobre recursos ajenos. |

Las respuestas se fundamentan en el laboratorio ejecutado y en las guías de
[IDOR](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html)
y [CSRF de OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).

**Puente al Bloque 4:** después de la pausa, la revisión continúa con archivos, secretos,
configuración y dependencias. Cada equipo reunirá sus comprobaciones sobre una funcionalidad
del mismo sistema que está construyendo.

---

# Bloque 4 · Proteger y revisar la aplicación

**Duración:** 35 minutos · 10:10 - 10:45

**Objetivo:** reconocer riesgos en el manejo de archivos, secretos, errores y dependencias, y
reunir una comprobación de seguridad sobre una funcionalidad del proyecto.

**Recorrido sugerido:** 15 minutos de ejemplos y revisión técnica, 17 minutos de trabajo en el
proyecto y 3 minutos de preguntas de comprobación. El cierre general ocupa los 5 minutos finales
de la sesión.

## 4.1 Archivos: el cliente solicita un recurso, no decide una ruta interna

### Cómo se ve desde fuera: cambiar el nombre del archivo

Se propone una descarga de comprobantes con este parámetro:

```text
https://ferreteria.example/descargas?archivo=archivo-001.pdf
https://ferreteria.example/descargas?archivo=..%2F.env
```

Son direcciones didácticas, no un servidor publicado. `%2F` representa `/`: el segundo valor
decodificado es `../.env`. **Path traversal**, «recorrido de directorios», consiste en manipular
una referencia a archivos para intentar acceder fuera de la ubicación permitida. `..` señala
el directorio superior. Fuente: [OWASP, path traversal](https://owasp.org/www-community/attacks/Path_Traversal).

`.env` es un nombre convencional de archivo de variables de entorno; puede contener
configuración sensible. No es una URL especial ni existe necesariamente en todos los sistemas.
Fuente: [Node.js, archivos de variables de entorno](https://nodejs.org/api/environment_variables.html).
La extensión `.pdf` corresponde a **PDF**, *Portable Document Format* («formato de documento
portátil»). Fuente: [Adobe, formatos PDF](https://experienceleague.adobe.com/en/docs/experience-manager-learn/forms/document-services/pdf-forms-and-documents).

### Código inseguro: resolver la ruta que envía el cliente

En el [laboratorio de archivos](ejemplos/bloque-04-archivos.cjs), `carpetaPrivada` vale
`/srv/ferreteria/comprobantes`, una ubicación ficticia del servidor. `path.posix.resolve`
calcula una ruta absoluta a partir de sus argumentos; **no verifica permisos ni abre el archivo**.
Se utiliza la variante `posix` para obtener el mismo ejemplo de rutas con `/` incluso al ejecutar
en Windows. Fuente: [Node.js, módulo path](https://nodejs.org/api/path.html).
**POSIX** significa *Portable Operating System Interface* («interfaz portátil de sistema
operativo»). Fuente: [The Open Group, especificación POSIX](https://posix.opengroup.org/docs/base-2016.html).

```js
function rutaInsegura(nombreRecibido) {
  return path.posix.resolve(carpetaPrivada, nombreRecibido);
}
```

Con `../.env`, el resultado ejecutado es `/srv/ferreteria/.env`, fuera de la carpeta de
comprobantes. La brecha de lectura aparecería si el servidor usara esa ruta para devolver un
archivo y su proceso tuviera permiso para leerlo. El laboratorio comprueba el cálculo de la
ruta; **no lee archivos ni demuestra que exista un secreto en esa ubicación**. Fuente del
mecanismo de ataque y su dependencia de permisos:
[OWASP, path traversal](https://owasp.org/www-community/attacks/Path_Traversal).

### Corrección del diseño: referencia interna y permiso

En lugar de recibir una ruta, se propone `GET /comprobantes/c1042`. El servidor mantiene un
registro confiable que relaciona esa referencia con el propietario y el nombre interno:

| Referencia pública | Cliente propietario | Nombre interno generado por la aplicación |
| --- | --- | --- |
| `c1042` | 1 · Ana | `archivo-001.pdf` |
| `c1043` | 2 · Bruno | `archivo-002.pdf` |

Los nombres son ficticios y pertenecen al registro del laboratorio. `archivos.get(archivoId)`
busca esa referencia. `usuarioId` debe venir de la identidad verificada en el servidor. La
condición rechaza si el registro no existe **o** pertenece a otro cliente. Fuente del método
de búsqueda: [MDN, Map.get](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get).

```js
function resolverArchivo(usuarioId, archivoId) {
  const archivo = archivos.get(archivoId);
  if (!archivo || archivo.clienteId !== usuarioId) return { codigo: 404 };
  return {
    codigo: 200,
    rutaInterna: path.posix.resolve(carpetaPrivada, archivo.nombreInterno),
  };
}
```

La ruta se calcula con un nombre controlado por la aplicación, no con el texto recibido. El
campo `rutaInterna` es una salida de diagnóstico del laboratorio: **no debe enviarse al cliente**.
La aplicación usaría esa decisión internamente para entregar el archivo autorizado. Fuente del
patrón de referencias y almacenamiento privado:
[OWASP, carga y recuperación de archivos](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html).

### Subir un comprobante también necesita controles

Para la ruta propuesta `POST /pedidos/1042/comprobantes`, cambiar `filename="boleta.pdf"` por
`filename="../configuracion.js"` ilustra por qué no se debe adoptar el nombre recibido como
ruta de almacenamiento. `filename` es el nombre declarado en la parte del formulario que
transporta el archivo. Fuente: [MDN, Content-Disposition](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Disposition).

| Qué recibe la aplicación | Qué debe controlar |
| --- | --- |
| Nombre del archivo | Generar un nombre interno y conservar el original solo si hace falta como metadato. |
| Extensión, tipo declarado y contenido | Permitir formatos necesarios y comprobar el contenido; el `Content-Type` recibido se puede falsificar y no basta por sí solo. |
| Tamaño y cantidad de archivos | Aplicar límites en el servidor. |
| Pedido al que se adjunta | Verificar el permiso sobre ese pedido. |
| Ubicación de almacenamiento | Mantener archivos privados fuera del directorio público y evitar su ejecución como programas. |

Fuente: [OWASP, protección de cargas de archivos](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html).
Estos son controles de una implementación de carga; el laboratorio no implementa esa ruta ni
un analizador de formatos.

## 4.2 Secretos y errores: qué está revelando la respuesta

Un **secreto** es un dato que permite acceder a un recurso protegido, como una contraseña de
base de datos o un token de acceso. Debe administrarse fuera del código compartido y entregarse
solo a los componentes que lo necesitan. Usar variables de entorno es un mecanismo de
configuración, no una protección si luego se publican sus valores. Fuente:
[OWASP, gestión de secretos](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html).

| Señal visible propuesta | Decisión que debe revisarse | Protección |
| --- | --- | --- |
| `GET https://ferreteria.example/.env` entrega configuración | El servidor está publicando un archivo privado. | Mantener la configuración fuera de la publicación web y comprobar que no se entreguen sus valores. |
| Una contraseña aparece en el código o en una captura | El secreto se distribuye con el material compartido. | Sustituirlo por configuración privada; omitir secretos de las evidencias. |
| Se borra una clave expuesta del archivo actual, pero sigue siendo válida | Se confunde borrar el texto con impedir su uso. | Revocar o rotar la credencial y revisar dónde se expuso. |

La primera fila es un escenario propuesto, no una petición ejecutada. Fuentes de las medidas:
[OWASP, gestión de secretos](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)
y [GitHub, respuesta ante secretos expuestos](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).

### Código inseguro: devolver el detalle interno del error

La propiedad `error.stack` contiene una representación de la pila de llamadas: información
sobre los puntos del programa relacionados con el error. Puede revelar ubicaciones internas.
Fuente: [Node.js, error.stack](https://nodejs.org/api/errors.html#errors_error_stack).
**500** representa un error interno del servidor. Fuente:
[MDN, respuesta 500](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/500).

```js
function errorInseguro(error) {
  return { codigo: 500, mensaje: error.stack };
}
```

### Código corregido: separar respuesta pública y diagnóstico

```js
function errorPublico() {
  return { codigo: 500, mensaje: 'No se pudo completar la operación.' };
}
```

La respuesta pública no contiene la pila. En una aplicación completa, el diagnóstico debe
registrarse de forma controlada en el servidor, sin exponer secretos, y el error debe atenderse.
Ocultarlo no corrige su causa. Fuente:
[OWASP, manejo de errores](https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html).

### Salida ejecutada del laboratorio de archivos y errores

Desde la carpeta de la clase, ejecuta `node ejemplos/bloque-04-archivos.cjs`. Se comprobó con
Node.js **24.18.0**. El error es un objeto ficticio con una pila fija, para que la salida sea
reproducible; no corresponde a una falla real del sistema:

```text
Ruta manipulada: /srv/ferreteria/.env
Archivo propio: {"codigo":200,"rutaInterna":"/srv/ferreteria/comprobantes/archivo-001.pdf"}
Referencia c1043: {"codigo":404}
Referencia ../.env: {"codigo":404}
Error expuesto: {"codigo":500,"mensaje":"Error ficticio en /srv/ferreteria/configuracion.js:12"}
Error público: {"codigo":500,"mensaje":"No se pudo completar la operación."}
```

Se verifican la referencia propia, la ajena, el intento de ruta y el contenido del error. Estas
salidas no acreditan el manejo completo de archivos de una aplicación real.

## 4.3 Dependencias: identificar qué versión está funcionando

Una **dependencia** es un componente externo que utiliza el proyecto; una dependencia
**transitiva** llega a través de otro componente. En proyectos que usan npm, el gestor de
paquetes del ecosistema JavaScript, se puede inspeccionar el árbol instalado con `npm ls`.
Fuente: [documentación de npm, listado de dependencias](https://docs.npmjs.com/cli/v11/commands/npm-ls/).

Estos comandos son una propuesta para ejecutar en la carpeta de un proyecto Node.js con npm:

```sh
node --version
npm ls --depth=0
npm audit
```

| Comando | Qué permite revisar |
| --- | --- |
| `node --version` | La versión de Node.js que ejecuta esa terminal; hay que contrastarla con la del entorno donde corre la aplicación. |
| `npm ls --depth=0` | Los paquetes instalados en el primer nivel; no muestra todo el árbol transitivo. |
| `npm audit` | Vulnerabilidades conocidas reportadas para las dependencias consultadas en el registro configurado. |

Fuentes: [Node.js, opción de versión](https://nodejs.org/api/cli.html#-v---version),
[npm ls](https://docs.npmjs.com/cli/v11/commands/npm-ls/)
y [npm audit](https://docs.npmjs.com/cli/v11/commands/npm-audit/).
No se presenta una salida de auditoría del proyecto: debe obtenerse en el entorno que se revise.

`package-lock.json` registra el árbol exacto de dependencias resuelto por npm. Sirve para
reproducir instalaciones, pero conservarlo no actualiza los componentes por sí mismo. Fuente:
[npm, package-lock.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/).

Un informe sin hallazgos no verifica las consultas, los permisos ni todos los componentes del
servidor: el alcance documentado de `npm audit` son las vulnerabilidades conocidas de
dependencias. Fuente: [npm audit, descripción](https://docs.npmjs.com/cli/v11/commands/npm-audit/#description).
Para PHP2Shell y Node2Shell se debe contrastar el componente instalado con su aviso oficial,
aplicar la actualización correspondiente y repetir las pruebas de la aplicación. Fuentes:
[aviso de PHP](https://www.php.net/archive/2026.php#2026-10-21-5)
y [aviso de Node.js](https://nodejs.org/en/blog/vulnerability/october-2026-security-releases).

Las versiones de los laboratorios de esta guía documentan la reproducción de los ejemplos;
no son una recomendación de versión para desplegar un proyecto.

## 4.4 Aplicación al proyecto: una revisión que deje evidencia

**Trabajo sugerido: 17 minutos.** Retoma la funcionalidad revisada en los bloques anteriores.
Elige un riesgo que corresponda a su implementación y que puedas comprobar en el entorno local
con datos ficticios. Si no hay carga de archivos, no agregues una para cumplir el ejercicio.

1. **Explica la regla y prepara un caso legítimo.** Por ejemplo, quién puede descargar un
   comprobante y cuál es el resultado correcto.
2. **Registra la petición.** URL, método, cuenta de prueba, campo o identificador relevante y
   respuesta; omite valores de cookies, tokens y credenciales.
3. **Cambia un dato con una hipótesis concreta.** Por ejemplo, solicitar un comprobante ajeno,
   enviar una entrada de búsqueda manipulada o probar una referencia de archivo no permitida.
4. **Revisa el punto de decisión en el código y corrígelo si corresponde.** Conserva el cambio
   que explica por qué ahora se rechaza ese abuso.
5. **Repite el abuso y el caso legítimo.** Comprueba los datos devueltos y el estado persistido,
   según la operación. Registra como pendiente lo que no se ejecutó.

| Campo de la evidencia | Qué registrar |
| --- | --- |
| Funcionalidad y regla | Operación, usuario y resultado permitido. |
| Entorno | Versión ejecutada y datos ficticios necesarios para repetir la prueba. |
| Petición legítima y variante | Método, ruta y dato cambiado; cuenta utilizada sin sus secretos. |
| Resultado esperado y observado | Código, datos mostrados o cambio guardado. |
| Decisión del código | Dónde se permite o rechaza; qué se modificó si había un fallo. |
| Nueva prueba | Qué ocurrió al repetir el abuso y el uso legítimo. |
| Pendiente | Qué no se pudo comprobar y cuál es la siguiente acción. |

El registro pertenece al trabajo de construcción y pruebas del mismo software. Una corrección
propuesta sin ejecución queda como pendiente; una captura de una respuesta debe acompañarse de
los pasos que permiten reproducirla. Este es el criterio de evidencia del taller.

Si se usa un agente de inteligencia artificial para revisar el cambio, puede ayudar a proponer
casos a partir de la regla y del fragmento de código. El equipo debe contrastarlos con la fuente
de su tecnología y ejecutarlos. No se entregan secretos al agente ni se toma su diagnóstico como
un resultado observado. Es la regla de trabajo de la sesión.

## Preguntas de comprobación

1. **Archivos:** ¿por qué `resolve` devuelve una ruta absoluta y aun así la primera función es
   insegura para decidir una descarga?  
   **Pista:** compara la carpeta permitida con el resultado de `../.env` y observa quién elige el nombre.
2. **Exposición:** ¿qué diferencia hay entre ocultar una pila de error y responder a una
   credencial que ya se publicó?  
   **Pista:** distingue la información que se devuelve ahora de un acceso que todavía puede funcionar.
3. **Dependencias:** ¿un informe de `npm audit` sin hallazgos demuestra que Ana no puede obtener
   el pedido de Bruno?  
   **Pista:** compara qué consulta esa herramienta con el control `cliente_id` del Bloque 3.

## Lo que tenía que aparecer en tu respuesta

| Pregunta | Respuesta | Lo que revela |
| --- | --- | --- |
| 1 · Archivos | **`resolve` calcula la ruta; no autoriza el recurso ni impide que una entrada salga de la carpeta prevista.** | Una función de manejo de rutas no reemplaza la selección de archivos permitidos y sus permisos. |
| 2 · Exposición | **La respuesta pública debe omitir detalles internos; una credencial expuesta además requiere revocación o rotación.** | Dejar de mostrar un secreto no invalida las copias que ya existen. |
| 3 · Dependencias | **No. La auditoría de componentes no ejecuta la regla de acceso a los pedidos.** | Cada comprobación debe corresponder al riesgo que se quiere verificar. |

Fuentes: [Node.js, path](https://nodejs.org/api/path.html),
[OWASP, errores](https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html),
[GitHub, credenciales expuestas](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
y [npm audit](https://docs.npmjs.com/cli/v11/commands/npm-audit/).

---

# Cierre · Qué quedó comprobado

**Duración:** 5 minutos · 10:45 - 10:50

El recorrido de la clase conecta **petición → dato manipulable → decisión del código → efecto
→ protección → nueva prueba**. La siguiente tabla reúne los controles trabajados; es una
síntesis de los ejemplos y las fuentes citadas en cada bloque.

| Riesgo revisado | Decisión que debe poder explicar el equipo | Evidencia que buscar |
| --- | --- | --- |
| SQLi | Los valores se entregan separados de la instrucción. | La entrada manipulada no altera la consulta y la búsqueda válida sigue funcionando. |
| XSS | El comentario de texto plano se presenta como texto. | El marcado no se ejecuta y el comentario legítimo se conserva. |
| Autenticación y sesión | La identidad procede de una verificación y una sesión gestionada por el servidor. | La operación privada rechaza una sesión ausente o invalidada. |
| IDOR | El recurso se comprueba contra la regla de permisos. | La cuenta A no obtiene ni modifica el recurso de B. |
| CSRF, en el patrón trabajado | El cambio valida el token de sesión y mantiene la autorización. | El rechazo no modifica el pedido y la operación legítima sí funciona. |
| Archivos y rutas | El cliente solicita una referencia; el servidor decide el archivo permitido. | Una ruta manipulada o una referencia ajena no entrega el archivo. |
| Secretos y errores | Las respuestas y evidencias no contienen información privada. | No se expone la configuración ni la pila; las credenciales expuestas se invalidan. |
| Dependencias | Se conoce el componente instalado y se contrasta con su aviso. | Versión revisada, acción aplicada o pendiente, y prueba posterior si hubo cambios. |

## Resultado del equipo

Completa con la evidencia del trabajo realizado:

> Se revisó **[funcionalidad]** con **[cuenta y datos de prueba]**. Al cambiar **[dato de la
> petición]**, se esperaba **[resultado]** y se observó **[resultado real]**. El control está en
> **[función o regla]**. Después de **[corrección, si correspondió]**, la nueva prueba mostró
> **[resultado]** y el uso legítimo **[resultado]**. Queda pendiente **[prueba o corrección]**.

Si todavía no se pudo ejecutar la prueba, registra la hipótesis y el procedimiento como
pendientes. Evita concluir «la aplicación está blindada» a partir de una sola revisión: la
conclusión que puede sostener el equipo es **qué control comprobó, en qué entorno y frente a
qué caso concreto**.

Conserva los cambios y las pruebas como evidencia del desarrollo del proyecto. El siguiente
paso es resolver el pendiente identificado o aplicar el mismo procedimiento a otra operación
del sistema, manteniendo su relación con el usuario, los datos y la regla de negocio.
