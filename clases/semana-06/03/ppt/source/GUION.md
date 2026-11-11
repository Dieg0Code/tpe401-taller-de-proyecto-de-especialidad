# Guion de producción · Clase 17

Audiencia: técnica, estudiantes de Programación y Análisis de Sistemas.
Fuente pedagógica: README de la clase. El deck debe poder estudiarse solo.
Extensión solicitada: alrededor de 40 diapositivas, ampliable si lo exige la claridad.
Construcción incremental: este archivo PPTX contiene la introducción y los bloques 1 y 2 completos.

| Tramo | Distribución inicial | Estado |
| --- | --- | --- |
| Introducción y bloque 1 | 1–14 | Construido |
| Bloque 2: búsquedas y comentarios | 15–30 | Construido |
| Bloque 3: identidad, permisos y acciones | 31–51 | Construido |
| Pausa | 52 | Construida |
| Bloque 4: archivos, secretos, componentes y revisión | 53–68 | Construido |
| Cierre | 69–71 | Construido |

El bloque 2 ocupa 15 láminas en lugar de las nueve iniciales para separar URL, sintaxis,
causa del fallo, código completo, corrección y evidencia. El objetivo de unas 40 láminas
se mantiene como referencia; se ajustará al desarrollar los siguientes bloques para conservar
la legibilidad y la explicación completa que pidió el docente.

## Introducción y bloque 1

1. Portada: el fallo, su causa y la comprobación de la protección.
2. Mapa de horarios y meta verificable.
3. Ferretería ficticia: funciones, Ana/1042, Bruno/1043 y regla de acceso.
4. Apertura: mantener componentes y comprobar peticiones.
5. Qué son PHP y Node.js, y su relación con el código propio.
6. RCE como efecto; CVE como programa e identificador.
7. Aviso PHP: condiciones, momento del fallo y actualización del componente.
8. Aviso Node.js: Brotli, descompresión, memoria y condición de exposición.
9. OWASP y Top 10: categorías seleccionadas y alcance de la referencia.
10. HTTP: petición, respuesta, navegador, servidor y base de datos.
11. Cambio de ruta 1042 → 1043: validar y autorizar son comprobaciones diferentes.
12. Pedido, cantidad y precio: qué llega manipulado y qué comprueba el servidor.
13. Tres preguntas con pistas.
14. Respuestas en el mismo orden y «LO QUE REVELA».

Los ejemplos de peticiones de este bloque son escenarios de diseño, identificados como tales.
Las demostraciones ejecutadas y su salida literal corresponden a los bloques siguientes.
Las fuentes están enlazadas en cada diapositiva y sus notas; las licencias de recursos visuales,
en SOURCES.md. No se han añadido ejercicios al deck.

## Bloque 2

15. Apertura: dos intérpretes, base de datos y navegador.
16. URL normal y sus partes; el cuadro de búsqueda arma la dirección.
16b. Recorrido de la entrada: escrita → codificada → decodificada → nombre; por qué %27, + y %3D.
17. Tabla ficticia, SQL y consulta normal: significado de cada palabra y literal.
18. Función insegura completa: entrada concatenada y papel de prepare.
19. Consulta alterada: comilla, OR, 1=1 y comentario --.
20. Función corregida completa: marcador ? y vínculo del valor mediante all(nombre).
21. Salida literal de las funciones: entrada legítima, abuso y comilla legítima.
22. XSS, HTML y DOM: qué representa e interpreta cada componente.
23. POST, cuerpo codificado y GET del pedido; alcance del escenario propuesto.
24. Entrada de laboratorio completa: imagen inválida, evento y marca de ejecución.
25. Código completo con innerHTML.
26. Código completo con textContent; límite del control al texto plano.
27. Resultados ejecutados, uso legítimo y papel complementario de CSP.
28. Preguntas con pistas.
29. Respuestas y puente a los permisos del bloque 3.

Fuentes primarias consultadas: documentación oficial de Node.js, SQLite, documentación web
de Mozilla, guías OWASP y especificación de dominios de documentación. Cada lámina enlaza
las que fundamentan su contenido. Se reutilizan fotos y símbolos ya documentados en SOURCES.md.

El laboratorio SQL se reprodujo con Node.js 24.18.0. Además se extrajeron los cuatro fragmentos
JavaScript de las notas del propio PPTX, se comprobó su sintaxis y se ejecutaron las funciones
SQL formateadas para el deck, con los seis comportamientos previstos. Los dos fragmentos de
navegador extraídos del PPTX se ejecutaron en una pestaña aislada: innerHTML creó una imagen
y la marca si; textContent creó cero imágenes y conservó toda la entrada como texto.
La búsqueda y los formularios ficticios se codificaron con URLSearchParams; no se desplegó
un servidor ni se presentaron esos intercambios propuestos como capturas ejecutadas.

## Bloque 3

Construido con componentes propios (`componentes.ts`): panel de código en texto editable con líneas
enfocadas, mensaje HTTP con filas marcadas, ventana de navegador, verificación con estado
(se comprueba / no se comprueba), registro del servidor, códigos de respuesta y tarjetas de comprobación.

31. Apertura: autenticación, sesión, autorización y protección CSRF como cuatro preguntas.
32. Ana y Bruno, y la regla del caso.
33. Contraseña en texto plano frente a hash; hash y sal.
34. Inicio de sesión: verificar credenciales, ignorar lo declarado, limitar intentos.
35. Sesión: cookie con identificador y registro del servidor.
36. Ciclo de vida: regenerar al entrar, invalidar al salir o vencer.
37. Set-Cookie: Secure, HttpOnly y SameSite; límites de HTTPS y HttpOnly.
38. IDOR desde el navegador de Ana.
39. La petición GET: qué cambió y qué no; cadena de decisión.
40. Códigos 200, 401, 403 y 404; por qué 404 para un pedido ajeno.
41–42. consultarInseguro y consultarSeguro, con verificaciones y vínculo de cada ?.
43. Escenario CSRF con tres actores.
44. Petición legítima frente a inducida.
45. cancelarInseguro: permiso sí, token no.
46. El token en cuatro pasos.
47. cancelarSeguro.
48. POST, SameSite y XSS: lo que no basta.
49. Salida del laboratorio como bitácora (respuesta y estado). Literal en las notas.
50–51. Preguntas y respuestas.

consultarInseguro se presenta con la consulta en líneas separadas, igual que consultarSeguro en el
README; el comportamiento no cambia. Laboratorio reproducido con Node.js 24.18.0: diez salidas idénticas
a las del README.

## Pausa, bloque 4 y cierre

52. Pausa con fotografía y lo que viene al volver.
53. Apertura: archivos, secretos, errores y dependencias.
54. Dirección de descarga normal y manipulada; .., %2F y .env explicados.
55. Árbol de carpetas: la ruta sube y termina en /srv/ferreteria/.env.
56. rutaInsegura: calcula la ruta, no la limita ni revisa el dueño; resultado del laboratorio.
57. Referencia c1042 y registro de comprobantes en el servidor.
58. resolverArchivo; rutaInterna no se envía al cliente.
59. Subida de archivos: filename manipulado y cinco controles.
60. Secretos: tres señales y su respuesta (revocar o rotar).
61. errorInseguro frente a errorPublico; pila de llamadas y 500.
62. Salida literal del laboratorio de archivos y errores.
63. Dependencias directas, transitivas y entorno; package-lock.json.
64. node --version, npm ls y npm audit, con su alcance.
65. Mapa de cobertura: qué riesgo ve cada revisión.
66. Método de revisión con evidencia (la actividad detallada está en la guía).
67–68. Preguntas y respuestas, misma geometría que los bloques anteriores.
69. Cierre: petición → dato manipulable → decisión del código → efecto → protección → nueva prueba.
70. Síntesis: decisión que explicar y evidencia por riesgo.
71. Transferencia: seis señales para buscar en el código del propio proyecto, con el cambio que corresponde.
72. Qué se puede afirmar y qué no después de una revisión.

errorPublico se presenta en tres líneas; es equivalente a la del laboratorio. Laboratorio de archivos
reproducido con Node.js 24.18.0: seis salidas idénticas a las del README.

## Pasada de desambiguación (10/11)

Se explicó cómo viaja y se transforma cada dato, sin explicar sintaxis: codificación de URL y del
cuerpo (%3A), parámetro → variable nombre, error de Brocha d'oro, AA== en Base64, memoria en Brotli,
«permisos de la página» en XSS y about:blank. La numeración posterior a 16 se desplaza en uno (30 láminas).

## Validación del tramo construido

- Revisión visual reforzada: estaciones para el mapa, fotografía de revisión de código,
  atacante → ejecución para RCE, identificador → registro para CVE, límite de memoria para Brotli,
  familias de riesgos con iconografía, bifurcación de pedidos y campos conectados a sus controles.
  La posición, la escala y las conexiones participan en la explicación; no se agregan como decoración.
- Sistema compartido compilado antes de generar el archivo.
- Apertura y exportación de las 29 diapositivas en Microsoft PowerPoint, sin reparación.
- Revisión visual de las 29 láminas y comprobación de límites del texto mediante PowerPoint:
  ningún texto excede su caja con tolerancia de 3 puntos.
- Validador .NET: estructura íntegra y compatible con PowerPoint.
- Comprobación de solapes sin avisos, excluyendo únicamente capas de fondo de portada y
  las figuras de círculos numerados cuya coincidencia con su texto es intencional.
- Texto sin caracteres de sustitución ni referencias al README; notas presentes en las 29 láminas.
- Render y vista general de revisión: `output/clase17-deck/` (fuera del material estudiantil).

## Regeneración

Desde la raíz del repositorio:

```powershell
npm --prefix tools/slides-system run build
& tools/slides-system/node_modules/.bin/tsx clases/semana-06/03/ppt/source/Clase-17-Seguridad-en-Aplicaciones-Web.ts
dotnet run --project tools/pptx-validator -- clases/semana-06/03/ppt/Clase-17-Seguridad-en-Aplicaciones-Web.pptx
```

## Pasada de pulido visual (10/11)

- 08: la memoria se dibuja llena hasta el límite y escrita más allá, en vez de una flecha sobre las celdas.
- 09: las cinco categorías OWASP en filas, ordenadas por bloque y con el bloque donde aparecen hoy.
- 21: lo que protege (`?` y `all(nombre)`) va en verde, no en rojo.
- 22: tabla entrada × buscarInseguro/buscarSeguro con veredicto coloreado.
- 54: cada dirección con su lectura al lado (normal / decodificado).
- 59: se agrega Content-Type: el tipo también lo declara el cliente.
- 61: «el cliente recibe» frente a «el registro del servidor guarda».
- 71: lámina de transferencia con seis señales para buscar en el código del propio proyecto.
