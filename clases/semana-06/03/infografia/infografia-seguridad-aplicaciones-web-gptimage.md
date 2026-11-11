# Infografía · Seguridad en aplicaciones web

## Audiencia y propósito

Estudiantes del módulo, con explicaciones en lenguaje claro. Resumen de la clase completa para repaso y distribución como imagen. No presupone que las siglas de las vulnerabilidades se recuerden: utiliza títulos descriptivos en español.

## Fuentes y alcance

- Fuente conceptual: [README de la clase](../README.md), releído el 10 de noviembre de 2026.
- Referencia de secuencia y cierre: [PPT final de 71 diapositivas](../ppt/Clase-17-Seguridad-en-Aplicaciones-Web.pptx), terminado por Claude, revisado mediante extracción de texto y render de PowerPoint.
- Referencia visual: infografía de requerimientos e historias de usuario de semana 03, clase 01. Se conserva la familia institucional, sin copiar su contenido ni incluir logos.
- La revisión no modifica el PPT final.
- Caso de Ana y Bruno: ficticio. Ana tiene el pedido 1042; Bruno, el 1043.
- La imagen sintetiza controles; no acredita la seguridad completa de una aplicación ni sustituye sus pruebas.
- Se omiten los casos noticiosos como foco y las siglas para dedicar el espacio a mecanismos, controles y evidencia.

### Correspondencia con la guía y el PPT

| Zona | Fuente en README | Referencia del PPT | Fuentes primarias ya citadas por la guía |
| --- | --- | --- | --- |
| Datos e instrucciones | 2.1, 2.2 | 17–28 | [Consultas parametrizadas](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html), [textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent), [URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams#percent_encoding) |
| Identidad y sesión | 3.1 | 32–37 | [Contraseñas](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html), [Sesiones](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) |
| Permisos sobre pedidos | 3.2 | 38–42 | [Referencias directas a objetos](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html) |
| Peticiones inducidas | 3.3 | 43–48 | [Token sincronizado y autorización](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) |
| Archivos y rutas | 4.1 | 54–59 | [Recorrido de directorios](https://owasp.org/www-community/attacks/Path_Traversal), [Carga y recuperación](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) |
| Secretos, errores y componentes | 4.2, 4.3 | 60–65 | [Secretos](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html), [Errores](https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html), [Alcance de auditoría](https://docs.npmjs.com/cli/v11/commands/npm-audit/) |
| Comprobación y evidencia | 4.4 y cierre | 66, 69–71 | Criterio de trabajo del taller y resultados locales documentados en el README |

Las fuentes se reutilizan desde el README, sin repetir la investigación web.

## Generación

Herramienta integrada de generación de imágenes, sin API externa ni claves. Archivo final previsto: `infografia-seguridad-aplicaciones-web-gptimage.png`. Formato vertical, fondo opaco, estilo AIEP sin logos.

## Prompt exacto

```text
Use case: infographic-diagram.
Crea una infografía educativa final, vertical 1536 × 2304, de alta calidad y con texto español perfectamente legible. Es un resumen visual para estudiantes de una clase sobre seguridad en aplicaciones web. VIBE AIEP · SIN LOGOS. No añadas contenido ni estadísticas. No dibujes logotipos ni marcas de agua.

ESTILO Y COMPOSICIÓN:
Fondo crema #F8F3EC, títulos y estructura navy #102A43, texto #243B53, rojo #D62027 en riesgos y énfasis; azules pálidos #E6EEF7 para controles. Tarjetas blancas con borde fino #D8CFC4, seis secciones numeradas con círculos navy. Tipografía sans serif muy nítida, título grande. Ilustración editorial técnica plana e iconografía lineal, cuidada, elegante y cálida. Paleta 60% claros, 30% navy, 10% rojo. Nada de estética hacker, capuchas, candados gigantes decorativos, fotografía, 3D ni gradientes.
La presentación visual ES lenguaje pedagógico: cada sección debe MOSTRAR una relación mediante dirección, contención o contraste, no limitarse a acompañar párrafos con un icono. Variar las composiciones y reservar al menos 40% del espacio a diagramas e iconografía significativa. Márgenes cómodos; texto breve y con jerarquía. Todo debe caber, sin letras minúsculas ilegibles ni bloques recortados.
No usar siglas técnicas sin explicar: por eso los títulos siguientes están escritos en español, sin abreviaturas. No agregar SQLi, XSS, IDOR, CSRF, OWASP ni otras siglas.

TEXTO EXACTO Y DISEÑO POR ZONA (solo este texto debe aparecer; los comentarios de diseño NO se imprimen):

ENCABEZADO:
"Seguridad en aplicaciones web"
"Reconoce el fallo · aplica el control · comprueba el resultado"

SECCIÓN 1, dos escenas en paralelo, una consulta de base de datos y un comentario de navegador:
"1  Separa datos e instrucciones"
"Consultas a la base de datos"
"Concatenar una entrada puede cambiar la consulta."
"Protección: instrucción y valores por separado."
"Comentarios en pantalla"
"Interpretar contenido ajeno puede ejecutar código."
"Texto plano: usar textContent."
Pequeña franja de síntesis:
"Codificar una entrada no la vuelve segura."
Dibujar claramente rojo = entrada mezclada con instrucciones, navy = dato separado o texto literal. textContent es el nombre exacto de una propiedad de código, respetar sus mayúsculas.

SECCIÓN 2, un recorrido de identificación hacia un servidor y un ciclo de sesión:
"2  Verifica la identidad y cuida la sesión"
"Contraseñas"
"Guardar un hash de contraseña con una biblioteca especializada."
"Hash: representación calculada, no la contraseña legible."
"Sesión"
"El servidor valida un identificador aleatorio."
"Renovar al entrar; invalidar al salir o vencer."
Mostrar que la identidad procede del servidor, no de un campo declarado por el cliente. No dibujar hashes reales ni contraseñas.

SECCIÓN 3, una persona Ana conectada a dos pedidos, con permiso al propio y barrera al de Bruno:
"3  Autoriza cada recurso"
"Caso ficticio de la ferretería"
"Ana"
"/pedidos/1042"
"Propio: permitido"
"/pedidos/1043"
"De Bruno: rechazado"
"Una sesión válida no concede acceso a pedidos ajenos."
"El servidor comprueba el propietario en cada petición."
El 1042 pertenece a Ana y el 1043 a Bruno: no intercambiar esos números, personas ni etiquetas. Usar check navy y cruz roja.

SECCIÓN 4, otra página induce una acción que llega con la sesión de Ana; un control la frena:
"4  Protege las acciones"
"Otro sitio puede inducir un cambio usando la sesión de Ana."
"Token: valor secreto generado por el servidor para esa sesión."
"Validarlo antes del cambio y mantener el permiso sobre el pedido."
Ilustrar tres estaciones sencillas: otra página → navegador de Ana → control del servidor. Una barrera identificada con token y permiso; no representar que el token concede permiso por sí mismo.

SECCIÓN 5, diagrama de carpeta con intento de subir y un archivo autorizado elegido por servidor:
"5  Controla archivos y rutas"
"../ significa subir una carpeta."
"El cliente pide una referencia; el servidor elige el archivo y comprueba el dueño."
"Al subir: revisar contenido, tamaño y permiso; generar nombre interno."
No mostrar una ruta manipulada como si fuese autorizada. La carpeta permitida debe tener un límite claro.

SECCIÓN 6, tres columnas visuales ligeras, llave, error, paquete actualizado:
"6  Revisa lo que expones y lo que instalas"
"Secretos"
"Clave expuesta: invalidarla y reemplazarla."
"Errores"
"Mensaje general al cliente; detalle privado en el servidor."
"Componentes"
"Identificar versión, contrastar avisos, actualizar y repetir pruebas."

CIERRE, dos comprobaciones visuales convergen en una evidencia:
"Prueba las dos situaciones"
"Abuso: se evita el efecto indebido."
"Uso legítimo: conserva el resultado esperado."
"Registra petición, control, resultado y pendiente."
"La evidencia demuestra un caso concreto, no seguridad absoluta."

PIE discreto:
"Clase 17 · 11 de noviembre de 2026"
"Fuentes y detalles: guía de la clase."

Revisar todas las tildes, ñ, puntuación y los identificadores textContent, /pedidos/1042, /pedidos/1043 y ../. No incluir logos. Hacer una pieza terminada, no un mockup ni un póster fotografiado.
```

## Revisión

La primera generación resultó en 1024 × 1536 píxeles, fondo RGB opaco. Texto, tildes, paleta y correspondencia de Ana y Bruno correctos. Se solicita una edición localizada: separar visualmente instrucción y valores y corregir el diagrama de recorrido de carpetas, que se interpretaba como una carga. También se sustituye un fragmento decorativo de script por una etiqueta descriptiva.

**Revisión final aprobada:** edición localizada inspeccionada visualmente. PNG final de 1024 × 1536 píxeles, RGB, íntegro. Se comprobaron los textos y tildes, ausencia de logos, seis secciones, Ana/1042 y Bruno/1043, separación de instrucción y valores, intento de salir de la carpeta señalado en rojo y rechazado, token junto con permiso, y cierre con ambas pruebas. La versión inicial queda descartada; se archiva la edición corregida con el nombre final junto a este brief. Se utilizó la herramienta integrada, no el flujo de API/CLI.

### Prompt de corrección localizada

```text
Edita esta infografía conservando EXACTAMENTE el diseño general, proporciones, resolución, paleta, todos los títulos, números de sección y textos correctos. Mantén cada sección en su sitio. Sin logos. Es una corrección pedagógica muy localizada de los diagramas, no una nueva composición.

1. En sección 1, consultas a la base de datos: la opción segura actualmente dice "instrucción + valores". Reemplázala visualmente por DOS compartimentos SEPARADOS dentro de la misma franja navy: uno con "instrucción" y otro con "valores", divididos claramente por espacio o línea vertical. No uses signo + entre ellos. Se deben leer como dos partes entregadas por separado, de acuerdo con la frase existente "Protección: instrucción y valores por separado.". Mantén la opción insegura roja "consulta + entrada".

En la mini ventana de "Comentarios en pantalla", reemplaza el texto "<script>...</script>" por "Contenido recibido". Mantén "Texto literal". No añadas más código ni siglas.

2. En sección 5, sustituye SOLO el diagrama central que ahora tiene el rótulo "Intento de subir" y una flecha azul hacia "Carpeta permitida". Ese diagrama confunde recorrido de carpetas con carga de archivo. Debe representar que ../ intenta SALIR de la carpeta permitida: conserva la carpeta con sus documentos y su rótulo "Carpeta permitida"; dibuja una flecha ROJA que nace en ella y apunta hacia arriba o fuera de su borde, con una CRUZ ROJA de rechazo en el límite. Reemplaza "Intento de subir" por "Ruta manipulada". NO dibujes ninguna flecha azul desde esa ruta manipulada hacia archivos permitidos. No dibujes que el intento obtiene un archivo. La ilustración debe encajar en el espacio existente y no tapar los textos laterales.

Todo lo demás debe permanecer sin cambios y con texto exacto: Ana y sus rutas /pedidos/1042 propio permitido y /pedidos/1043 de Bruno rechazado; token y permiso; hash; sesiones; secretos; errores; componentes; cierre con ambas pruebas. Comprueba tildes, ñ y legibilidad.
```

