/** Bloque 2: composición derivada del README; pruebas locales reproducidas el 10/11/2026.
 * Las URL son escenarios propuestos, no servidores desplegados.
 * El texto ejecutable completo se guarda también en notas para copiarlo sin depender del SVG.
 */
module.exports = function bloque2(e:any){
 const {pptx,SH,C,F,S,components,slide,text,rect,icon,photo,line,num,end,takeaway}=e;
 const {round,codeBlock}=require('./componentes')(e);
 const R={
  sql:'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html',
  sqlite:'https://nodejs.org/api/sqlite.html',select:'https://www.sqlite.org/lang_select.html',
  expr:'https://www.sqlite.org/lang_expr.html',comment:'https://www.sqlite.org/lang_comment.html',
  url:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL',
  params:'https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams',
  tls:'https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security',
  reserved:'https://www.rfc-editor.org/rfc/rfc2606.html#section-2',
  xss:'https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS',
  html:'https://developer.mozilla.org/en-US/docs/Web/HTML',
  dom:'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction',
  messages:'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages',
  inner:'https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML#security_considerations',
  txt:'https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent',
  data:'https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/data',
  dataset:'https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset',
  create:'https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement',
  append:'https://developer.mozilla.org/en-US/docs/Web/API/Element/append',
  escape:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#string_literals',
  defense:'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html',
  png:'https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types#png_portable_network_graphics',
  json:'https://developer.mozilla.org/en-US/docs/Glossary/JSON',
 };
 const ref=(label:string,url:string)=>({label,url});
 function code(s:any,source:string,lang:string,title:string,opts:any={}){
  return codeBlock(s,{x:opts.x??.72,y:opts.y??1.98,w:opts.w??11.88,code:source,lang,title,size:opts.fontSize??20,focus:opts.focus});
 }
 function stage(s:any,name:string,label:string,x:number,y:number,color=C.navy){icon(s,name,x+.43,y,.83,color);text(s,label,x,y+1.05,2.15,.65,21,color,{bold:true,align:'center'});}
 const input="' OR 1=1 --";
 const evil='<img src="data:image/png;base64,AA==" onerror="this.dataset.ejecutado=\'si\'">';
 const encoded=new URLSearchParams({nombre:input}).toString();
 const unsafe=[
  'function buscarInseguro(nombre) {',
  '  const sql =',
  '    "SELECT id, nombre FROM producto WHERE nombre = \'" +',
  '    nombre + "\' ORDER BY id";',
  '  return db.prepare(sql).all();',
  '}',
 ].join('\n');
 const safe=[
  'function buscarSeguro(nombre) {',
  '  const sql =',
  "    'SELECT id, nombre FROM producto WHERE nombre = ? ORDER BY id';",
  '  return db.prepare(sql).all(nombre);',
  '}',
 ].join('\n');
 // 15 · Apertura: una misma entrada llega a dos intérpretes distintos.
 {
  const s=slide('Bloque 2 · 08:50–09:25','Cuando un dato empieza a actuar como una instrucción',true,2);
  photo(s,'mensajes-celular',.76,2,3.45,3.66);
  text(s,'Búsqueda o\ncomentario',4.62,2.11,3.04,.96,28,C.white,{bold:true});
  icon(s,'arrow-right',7.18,3.45,.56,C.white);
  icon(s,'database',8.31,2.07,.83,C.white);text(s,'Base de datos',9.48,2.12,2.95,.4,23,C.white,{bold:true});text(s,'Interpreta una consulta.',9.48,2.71,2.95,.58,17,C.softBlue);
  icon(s,'globe',8.31,4.04,.83,C.white);text(s,'Navegador',9.48,4.09,2.95,.4,23,C.white,{bold:true});text(s,'Interpreta contenido web.',9.48,4.68,2.95,.58,17,C.softBlue);
  text(s,'El dato puede cambiar\nlo que se interpreta.',4.62,4.19,3.04,1.35,21,C.softBlue);
  takeaway(s,'Seguir la entrada hasta su uso: consulta a la base o contenido que presenta el navegador.',true);
  end(s,'Casos didácticos: una búsqueda por nombre exacto y un comentario de pedido.',[ref('OWASP · inyección SQL',R.sql),ref('Documentación web · XSS',R.xss)],true);
 }
 // 16 · URL: segmentos grandes, luego el cambio real codificado y decodificado.
 {
  const s=slide('Lo que se ve desde fuera','La búsqueda comienza en una dirección manipulable');
  text(s,'URL · Uniform Resource Locator · Localizador uniforme de recursos',.76,1.94,11.8,.34,20,C.navy,{bold:true});
  text(s,[{text:'https://',options:{color:C.slate}},{text:'ferreteria.example',options:{color:C.navy}},{text:'/productos',options:{color:C.titleFill}},{text:'?nombre=Cemento',options:{color:C.red}}],.76,2.63,11.8,.51,24,C.navy,{fontFace:F.mono,bold:true});
  [['globe','ferreteria.example','Sitio de ejemplo.'],['folder','/productos','Ruta: la sección de productos.'],['search','?nombre=Cemento','Parámetro nombre, valor Cemento.']].forEach((r,i)=>{const x=.76+i*4.17;const c=[C.navy,C.titleFill,C.red][i];icon(s,r[0],x,3.4,.48,c);text(s,r[1],x+.65,3.43,3.45,.33,18,c,{bold:true});text(s,r[2],x+.65,3.91,3.45,.29,15);});
  rect(s,.76,4.55,4.3,.62,C.white,C.border);icon(s,'search',.92,4.68,.36,C.slate);text(s,'Cemento',1.45,4.66,3.4,.4,22,C.navy);
  text(s,'Cuadro de búsqueda',.76,5.27,4.3,.3,14,C.slate);
  line(s,5.25,4.86,6.25,4.86,C.navy,true);
  text(s,'Al buscar, el navegador arma la dirección: lo escrito queda como valor del parámetro nombre. Cualquiera puede escribir esa dirección a mano.',6.45,4.5,6.1,.9,17,C.navy);
  takeaway(s,'? inicia los parámetros · = separa el nombre del parámetro de su valor.');
  end(s,'https: HTTP sobre TLS (Transport Layer Security, seguridad de la capa de transporte). .example está reservado para documentación.',[ref('Documentación web · URL',R.url),ref('URLSearchParams · codificación',R.params),ref('TLS · transporte',R.tls),ref('Dominios de ejemplo',R.reserved)]);
  s.addNotes('Direcciones ficticias. URL normal: https://ferreteria.example/productos?nombre=Cemento\nURL manipulada: https://ferreteria.example/productos?'+encoded+'\nLa codificación se generó con URLSearchParams; las funciones se probaron sin servidor HTTP.');
 }
 // 16b · La codificación solo transporta: del cuadro de búsqueda a la variable nombre.
 {
  const s=slide('Cómo viaja la entrada','La dirección codifica el texto y el servidor lo recupera igual');
  const st=[['user-round','Se escribe en el buscador',input,C.navy],['globe','El navegador lo codifica','%27+OR+1%3D1+--',C.red],['server','El servidor lo decodifica',input,C.navy],['code-xml','La función lo recibe','nombre',C.red]];
  st.forEach((r,i)=>{const x=.76+i*3.08;icon(s,r[0],x+.95,1.98,.72,r[3]);text(s,r[1],x,2.8,2.75,.33,15,C.navy,{bold:true,align:'center'});rect(s,x+.05,3.2,2.65,.52,C.white);text(s,r[2],x+.12,3.27,2.51,.38,18,r[3],{fontFace:F.mono,bold:true,align:'center'});if(i<3)line(s,x+2.75,3.46,x+3.08,3.46,C.navy,true);});
  const ch=[["'",'%27','% avisa que sigue un carácter codificado; 27 es la comilla en hexadecimal (base 16).'],['espacio','+','Una dirección no puede llevar espacios: el formulario los escribe como +.'],['=','%3D','En la dirección, = ya separa el parámetro de su valor; dentro del valor se codifica.']];
  ch.forEach((r,i)=>{const y=4.02+i*.6;rect(s,.76,y-.03,1.3,.44,C.white,C.border);text(s,r[0],.8,y,1.22,.38,r[0].length>1?15:22,C.navy,{fontFace:F.mono,bold:true,align:'center'});icon(s,'arrow-right',2.2,y+.04,.3,C.slate);rect(s,2.66,y-.03,1.0,.44,C.paleRed);text(s,r[1],2.7,y,.92,.38,18,C.red,{fontFace:F.mono,bold:true,align:'center'});text(s,r[2],3.9,y+.02,8.7,.34,15);});
  takeaway(s,'Codificar no protege: la función recibe exactamente lo escrito, comilla incluida.');
  end(s,'El navegador codifica al enviar el formulario; el servidor decodifica el parámetro nombre antes de llamar a la función de búsqueda.',[ref('URLSearchParams · codificación',R.params),ref('Documentación web · URL',R.url)]);
  s.addNotes('Recorrido: dirección → parámetro nombre decodificado → función de búsqueda → consulta → filas devueltas. Codificación generada con URLSearchParams: '+encoded);
 }
 // 17 · SQL antes de la inyección: datos, consulta y vocabulario.
 {
  const s=slide('La función esperada','Buscar el nombre exacto de un producto');
  text(s,'SQL · Structured Query Language · Lenguaje de consultas estructuradas',.76,1.94,11.8,.34,20,C.navy,{bold:true});
  icon(s,'database',.96,2.64,.64);text(s,'Tabla producto',1.86,2.76,2.9,.4,24,C.navy,{bold:true});
  rect(s,.76,3.48,3.72,.45,C.navy);text(s,'id',.98,3.56,.62,.25,16,C.white,{bold:true});text(s,'nombre',1.89,3.56,2.2,.25,16,C.white,{bold:true});
  [['1','Cemento'],['2','Brocha']].forEach((r,i)=>{rect(s,.76,3.98+i*.57,3.72,.5,C.white);text(s,r[0],.98,4.07+i*.57,.62,.3,20);text(s,r[1],1.89,4.07+i*.57,2.2,.3,20);});
  code(s,"SELECT id, nombre\nFROM producto\nWHERE nombre = 'Cemento'\nORDER BY id",'sql','Consulta normal',{x:4.88,y:2.6,w:7.72,fontSize:23});
  text(s,'id identifica cada producto; nombre contiene su texto.',.76,5.32,11.8,.32,17);
  takeaway(s,'SELECT elige columnas · FROM indica la tabla · WHERE filtra · ORDER BY ordena · = compara.');
  end(s,'SQLite es el motor de base de datos del laboratorio; funciona en memoria con dos filas ficticias. Las comillas simples delimitan texto.',[ref('SQLite · SELECT',R.select),ref('SQLite · expresiones',R.expr),ref('Node.js · SQLite',R.sqlite)]);
 }
 // 18 · Función completa. La guía usa números de línea, no posiciones estimadas de tokens.
 {
  const s=slide('SQLi · SQL Injection · Inyección SQL','El código inseguro mezcla la instrucción y la entrada');
  code(s,unsafe,'javascript','buscarInseguro · Node.js',{focus:{4:C.red}});
  icon(s,'bug',.76,5.22,.44,C.red);text(s,'Línea 4: + une el texto y mete nombre dentro de la instrucción.',1.38,5.24,11.2,.4,19,C.red,{bold:true});
  takeaway(s,'prepare recibe una consulta ya construida. Prepararla después no deshace la concatenación.');
  end(s,'nombre trae el valor del parámetro de la dirección, ya decodificado. db es la conexión con la base; prepare prepara la instrucción y all obtiene las filas.',[ref('Node.js · prepare y all',R.sqlite),ref('OWASP · inyección SQL',R.sql)]);
 }
 // 19 · Consulta alterada completa y cuatro piezas de la entrada explicadas en paralelo.
 {
  const s=slide('La causa del fallo','Una comilla permite cambiar el filtro');
  text(s,'Entrada manipulada:',.76,1.98,3.15,.38,20,C.navy,{bold:true});text(s,input,4.1,1.92,8.4,.58,33,C.red,{fontFace:F.mono,bold:true});
  code(s,"SELECT id, nombre FROM producto\nWHERE nombre = '' OR 1=1 --' ORDER BY id",'sql','Instrucción que realmente recibe SQLite',{y:2.62,fontSize:24,focus:{2:C.red}});
  const parts=[["'",'Cierra el texto','La comparación queda\ncon el texto vacío.'],['OR','Une condiciones','Basta que una\nse cumpla.'],['1=1','Siempre verdadero','Las dos filas\ncumplen el filtro.'],['--','Inicia un comentario','Lo añadido después\nno se ejecuta.']];
  parts.forEach((r,i)=>{const x=.76+i*3.08;text(s,r[0],x,4.45,2.75,.51,29,C.red,{bold:true,fontFace:F.mono});text(s,r[1],x,5.04,2.8,.34,18,C.navy,{bold:true});text(s,r[2],x,5.49,2.8,.53,15);});
  end(s,'El comentario -- llega hasta el fin de línea. La consulta alterada devuelve Cemento y Brocha en la prueba local.',[ref('SQLite · operadores y literales',R.expr),ref('SQLite · comentarios',R.comment)]);
  s.addNotes('La consulta se mantiene en dos líneas: -- y el resto añadido por el programa permanecen en la misma línea. Evidencia: ejemplos/bloque-02-sqli.cjs.');
 }
 // 20 · Dos carriles: el marcador no se concatena con la entrada.
 {
  const s=slide('La corrección','La consulta y su valor viajan por separado');
  code(s,safe,'javascript','buscarSeguro · Node.js',{fontSize:19,focus:{3:C.success,4:C.success}});
  icon(s,'code-xml',.76,5.02,.48,C.success);text(s,'? reserva el lugar del valor.',1.45,5.03,5.1,.38,19,C.success,{bold:true});
  icon(s,'package',6.93,5.02,.48,C.success);text(s,'all(nombre) entrega el valor aparte.',7.65,5.03,4.87,.38,19,C.success,{bold:true});
  takeaway(s,'El mismo texto se busca como nombre literal: ya no puede cambiar la estructura de esta consulta.');
  end(s,'No se ponen comillas alrededor de ?. Los parámetros vinculan valores; columnas y ordenamientos se eligen entre opciones permitidas.',[ref('Node.js · parámetros',R.sqlite),ref('SQLite · parámetros',R.expr),ref('OWASP · opciones permitidas',R.sql)]);
 }
 // 21 · Salida literal del laboratorio: no se representa como una captura de servidor.
 {
  const s=slide('Prueba ejecutada · Node.js 24.18.0','La protección también debe conservar la búsqueda normal',true);
  text(s,'node ejemplos/bloque-02-sqli.cjs',.72,1.84,11.8,.28,14,C.softBlue,{fontFace:F.mono});
  // Columnas: entrada · función insegura · función segura. Verde = resultado correcto; rojo = abuso o falla.
  const X=[.72,3.72,8.24],W=[2.86,4.36,4.36];
  text(s,'ENTRADA',X[0]+.06,2.24,W[0],.3,12,C.softBlue,{bold:true,charSpacing:1.2});
  [['bug','buscarInseguro',C.paleRed],['shield-check','buscarSeguro',C.successSoft]].forEach(([ic,t,c],j)=>{icon(s,ic,X[j+1]+.06,2.2,.36,c);text(s,t,X[j+1]+.52,2.21,W[j+1]-.6,.34,17,c,{bold:true,fontFace:F.mono});});
  line(s,.72,2.64,12.6,2.64,C.titleFill);
  const ok={c:C.success,bg:C.successSoft,ic:'check'},bad={c:C.red,bg:C.paleRed,ic:'circle-x'};
  const rows:any[]=[
   {in:'Cemento',what:'Búsqueda normal',cells:[[ok,'Encuentra Cemento',['[{"id":1,"nombre":"Cemento"}]']],[ok,'Encuentra Cemento',['[{"id":1,"nombre":"Cemento"}]']]]},
   {in:"' OR 1=1 --",what:'Entrada manipulada',red:true,cells:[[bad,'Devuelve todo el catálogo',['[{"id":1,"nombre":"Cemento"},',' {"id":2,"nombre":"Brocha"}]']],[ok,'Ninguna coincidencia',['[]']]]},
   {in:"Brocha d'oro",what:'Nombre legítimo con comilla',cells:[[bad,'La consulta se rompe',['error SQL']],[ok,'Busca el nombre; no existe',['[]']]]},
  ];
  rows.forEach((r,i)=>{
   const y=2.76+i*1.04,h=.94;
   text(s,r.in,X[0]+.06,y+.1,W[0],.4,19,r.red?C.paleRed:C.white,{bold:true,fontFace:F.mono});
   text(s,r.what,X[0]+.06,y+.52,W[0],.3,13.5,C.softBlue);
   r.cells.forEach(([st,verdict,out]:any,j:number)=>{
    const x=X[j+1],w=W[j+1];
    round(s,x,y,w,h,st.bg,{r:.06});
    icon(s,st.ic,x+.18,y+.13,.3,st.c);
    text(s,verdict,x+.58,y+.1,w-.72,.34,15.5,st.c,{bold:true});
    text(s,out.join('\n'),x+.58,y+.46,w-.72,out.length*.2+.06,12,C.ink,{fontFace:F.mono});
   });
  });
  takeaway(s,'[] es una lista vacía · {} contiene un registro · : separa el nombre del campo de su valor.',true);
  end(s,'JSON: JavaScript Object Notation, notación de objetos de JavaScript. Base ficticia en memoria, sin servidor HTTP. Brocha d\'oro no existe.',[ref('Node.js · SQLite',R.sqlite),ref('Documentación web · JSON',R.json)],true);
  s.addNotes('Se reprodujeron las nueve líneas de resultados del README. La función insegura captura el error interno y muestra error SQL. Brocha d\'oro no existe en la tabla.');
 }
 // 22 · Qué interpreta el navegador: HTML es la descripción, DOM su representación viva.
 {
  const s=slide('La segunda entrada: un comentario','XSS: contenido ajeno que ejecuta código en el navegador');
  text(s,'XSS · Cross-Site Scripting · Secuencias de comandos entre sitios',.76,1.94,11.8,.34,20,C.red,{bold:true});
  stage(s,'code-xml','HTML',.93,2.73);
  rect(s,5.03,2.59,7.53,1.88,C.softBlue);text(s,'NAVEGADOR',5.33,2.86,5.9,.29,14,C.navy,{bold:true});icon(s,'globe',11.73,2.79,.38);
  icon(s,'network',5.44,3.5,.55);text(s,'DOM',6.24,3.54,1.15,.4,23,C.navy,{bold:true});
  line(s,8.86,3.8,7.61,3.8,C.navy,true);icon(s,'code-xml',9.07,3.49,.6);text(s,'JavaScript',9.87,3.64,2.3,.33,18,C.navy,{bold:true});
  line(s,3.4,3.57,4.9,3.57,C.navy,true);
  // Tres columnas alineadas: nombre completo en negrita y qué hace, en dos líneas.
  ([[.76,3.9,'HyperText Markup Language','Lenguaje de marcado de hipertexto:\ndescribe la estructura del contenido.'],[5.03,4.1,'Document Object Model','Modelo de objetos del documento:\nJavaScript lo lee y lo modifica.'],[9.3,3.3,'Código de la página','Se ejecuta con los permisos\nde la página.']] as [number,number,string,string][]).forEach(([x,w,t,d])=>{
   text(s,[{text:t,options:{bold:true,color:C.navy,breakLine:true}},{text:d,options:{color:C.ink}}],x,4.66,w,1.1,16,C.ink,{valign:'top'});});
  takeaway(s,'Una entrada no confiable puede crear elementos y ejecutar manejadores si se interpreta como HTML.');
  end(s,'Un manejador es código asociado a un evento, como el error al cargar una imagen. Su mecanismo se descompone a continuación.',[ref('Documentación web · XSS',R.xss),ref('HTML · estructura',R.html),ref('DOM · introducción',R.dom)]);
 }
 // 23 · POST/GET y cuerpo. Se muestra qué cambia, sin fingir un intercambio capturado.
 {
  const s=slide('Petición propuesta · dominio de documentación','El comentario viaja en el cuerpo, no tiene que ir en la URL');
  text(s,'POST envía datos para procesarlos; GET solicita un recurso.',.76,1.94,11.8,.4,21,C.navy,{bold:true});
  num(s,1,.76,2.55,C.red);text(s,'POST https://ferreteria.example/pedidos/1042/comentarios',1.43,2.51,11.1,.4,21,C.red,{fontFace:F.mono,bold:true});
  rect(s,1.43,3.0,11.12,.62,C.white);text(s,'comentario=Entrega+antes+de+las+18%3A00',1.67,3.13,10.6,.36,23,C.navy,{fontFace:F.mono});
  text(s,'El cuerpo usa la misma codificación de la dirección: + es un espacio y %3A son los dos puntos.\nEl servidor lo decodifica y guarda «Entrega antes de las 18:00».\nEl abuso reemplaza ese texto por el marcado de la siguiente lámina.',1.43,3.72,10.95,.88,16);
  num(s,2,.76,4.79,C.navy);text(s,'GET https://ferreteria.example/pedidos/1042',1.43,4.75,11.1,.4,23,C.navy,{fontFace:F.mono,bold:true});
  text(s,'Al abrir el pedido, la pantalla presenta el comentario guardado.',1.43,5.3,10.95,.34,19);
  takeaway(s,'Si se guarda y se ejecuta al mostrarse a otros, es XSS almacenado. Aquí solo se prueba la presentación.');
  end(s,'Las cabeceras describen metadatos, como el formato del cuerpo. POST/GET son nombres de métodos HTTP. Rutas y almacenamiento propuestos.',[ref('Documentación web · mensajes HTTP',R.messages),ref('URLSearchParams · codificación',R.params),ref('XSS · caso almacenado',R.xss)]);
  s.addNotes('Las rutas no se implementaron. Si la aplicación almacena el comentario y lo ejecuta al mostrarlo a otras personas, es XSS almacenado. El laboratorio comprueba únicamente la presentación en una página vacía.');
 }
 // 24 · Entrada de laboratorio, completa, y anatomía con correspondencia por líneas.
 {
  const s=slide('Entrada de laboratorio · no transmite información','La imagen falla al cargar y ejecuta su manejador');
  code(s,'<img\n  src="data:image/png;base64,AA=="\n  onerror="this.dataset.ejecutado=\'si\'">','html','Marcado que se usa como comentario',{fontSize:22});
  const parts=[['1','img crea una imagen.','Una etiqueta HTML común: no hace falta script.'],['2','src trae datos que no forman imagen.','data: lleva los datos en la dirección; AA== es un byte.'],['3','onerror ejecuta el manejador.','this es la imagen; dataset.ejecutado deja la marca si.']];
  parts.forEach((r,i)=>{const y=4.22+i*.56;if(i>0)line(s,.76,y-.1,12.57,y-.1,C.border);text(s,'LÍNEA '+r[0],.76,y+.05,1.2,.27,12,C.red,{bold:true,charSpacing:1});text(s,r[1],1.95,y,4.75,.38,18,C.navy,{bold:true});text(s,r[2],6.85,y+.03,5.72,.34,15,C.ink);});
  takeaway(s,'Sin etiqueta script: basta un atributo que el navegador ejecuta cuando la imagen falla.');
  end(s,'PNG: Portable Network Graphics, formato de imagen. Base64 codifica datos como texto. La marca resultante es data-ejecutado="si".',[ref('innerHTML · riesgo con imágenes',R.inner),ref('Direcciones data',R.data),ref('dataset · marcas',R.dataset),ref('PNG · formato',R.png)]);
  s.addNotes('El marcado se divide en líneas solo para leer su anatomía. Las pruebas usaron la misma entrada en una sola línea: '+evil);
 }
 const domCode=(prop:string)=>[
  'const comentario =',
  '  \'<img src="data:image/png;base64,AA==" \' +',
  '  \'onerror="this.dataset.ejecutado=\\\'si\\\'">\';',
  "const salida = document.createElement('div');",
  'document.body.append(salida);',
  'salida.'+prop+' = comentario;',
 ].join('\n');
 // 25/26 · Snippets completos en láminas separadas, legibles desde el fondo de la sala.
 for(const secure of [false,true]){
  const prop=secure?'textContent':'innerHTML';const color=secure?C.navy:C.red;
  const s=slide(secure?'La corrección · comentario de texto plano':'XSS · punto vulnerable',secure?'textContent muestra caracteres sin crear la imagen':'innerHTML entrega el comentario al intérprete de HTML');
  code(s,domCode(prop),'javascript',prop+' · navegador',{fontSize:21,focus:{6:secure?C.success:C.red}});
  icon(s,secure?'shield-check':'bug',.76,5.25,.48,color);text(s,'Línea 6: '+(secure?'conserva la entrada como texto.':'interpreta el marcado y crea una imagen.'),1.45,5.25,11.1,.4,20,color,{bold:true});
  takeaway(s,secure?'La protección corresponde a un div que muestra texto plano: no es una regla universal para todo contexto.':'div es un contenedor; createElement lo crea y append lo añade al cuerpo del documento.');
  end(s,secure?'Si se admite HTML con formato: sanitizar significa conservar solo el contenido permitido, mediante una biblioteca mantenida.':"comentario es texto no confiable; salida es el contenedor. \\' permite incluir una comilla en una cadena JavaScript.",[ref(secure?'textContent · inserción de texto':'innerHTML · interpretación',secure?R.txt:R.inner),ref('createElement y contenedores',R.create),ref('append · documento',R.append),ref(secure?'OWASP · contexto de salida':'JavaScript · escapes',secure?R.defense:R.escape)]);
 }
 // 27 · Mediciones reales + límites del control. No se inventan capturas de una aplicación.
 {
  const s=slide('Prueba de navegador · página vacía local','La diferencia se comprueba en los elementos creados');
  [['innerHTML','bug','1 imagen','ejecutado: "si"',C.red],['textContent','shield-check','0 imágenes','textoLiteral: true',C.navy]].forEach((r,i)=>{const x=.76+i*6.1;icon(s,r[1],x,2.1,.67,r[4]);text(s,r[0],x+.93,2.2,4.75,.42,26,r[4],{bold:true,fontFace:F.mono});text(s,r[2],x,3.02,5.6,.85,39,r[4],{bold:true});text(s,r[3],x,4.02,5.6,.4,24,r[4],{bold:true,fontFace:F.mono});});
  text(s,'true = verdadero: el texto coincide con toda la entrada, sin interpretarla.',.76,4.76,11.8,.35,18);
  rect(s,.76,5.3,11.8,.44,C.white);text(s,'Uso legítimo: "Entrega antes de las 18:00" se conserva con textContent.',.95,5.35,11.4,.32,18,C.navy,{bold:true});
  takeaway(s,'CSP = Content Security Policy, política de seguridad de contenido: es una capa adicional, no la corrección.');
  end(s,'Resultados ejecutados en about:blank, una página vacía del navegador. La política del navegador puede bloquear el manejador; por eso se identifica también el punto vulnerable.',[ref('OWASP · prevención de XSS y CSP',R.defense),ref('textContent · texto literal',R.txt)]);
  s.addNotes('Salida literal obtenida con una pestaña aislada de Playwright:\n'+JSON.stringify({inseguro:{imagenes:1,ejecutado:'si'},seguro:{imagenes:0,textoLiteral:true},comentarioLegitimo:'Entrega antes de las 18:00'},null,2)+'\nSe muestran pares de nombres y valores, no se afirma que sean una respuesta HTTP. No se desplegaron rutas ni almacenamiento.');
 }
 // 28/29 · Cierre paralelo: tres preguntas, pistas y respuestas con lo que revelan.
 const qs=[
  {label:'SQLi',ic:'database',q:'¿Qué hace ? en la segunda función que prepare no hace en la primera?',hint:'Compara qué recibe prepare y cuándo se entrega nombre.',a:'La primera prepara una instrucción ya alterada; la segunda vincula nombre como valor en ?.',reveal:'El método importa junto con la forma de entregarle los datos.'},
  {label:'XSS',ic:'globe',q:'¿Por qué la misma entrada crea una imagen con innerHTML y queda como texto con textContent?',hint:'Identifica cuál de las dos propiedades interpreta HTML.',a:'innerHTML interpreta el marcado; textContent lo introduce como texto en este contenedor.',reveal:'El control depende del lugar y de la forma de usar el dato.'},
  {label:'Verificación',ic:'flask-conical',q:'¿Basta con comprobar que la entrada manipulada ya no produce el abuso?',hint:'Revisa la búsqueda normal y el comentario legítimo.',a:'También debe conservarse el resultado esperado del uso legítimo.',reveal:'Una corrección debe proteger y mantener la función esperada.'},
 ];
 for(const answer of [false,true]){
  const s=slide('Bloque 2 · Comprobación',answer?'Lo que tenía que aparecer en tu respuesta':'Tres preguntas para comprobar el bloque');if(answer)components.setBackground(s,C.white);
  qs.forEach((r,i)=>{const y=1.86+i*1.42;const color=[C.red,C.navy,C.titleFill][i];num(s,i+1,.76,y+.02,color);icon(s,r.ic,11.65,y+.28,.74,color);text(s,r.label,1.38,y,9.85,.27,15,color,{bold:true});text(s,answer?r.a:r.q,1.38,y+.3,9.85,.7,20,C.navy,{bold:answer});text(s,(answer?'LO QUE REVELA · ':'PISTA · ')+(answer?r.reveal:r.hint),1.38,y+1.06,10.99,.23,14,C.slate);if(i<2)line(s,1.38,y+1.36,12.37,y+1.36,C.border);});
  end(s,answer?'Siguiente: una consulta segura todavía necesita comprobar quién puede recibir sus resultados.':'Se responden con la consulta, la presentación del comentario y las pruebas del bloque.',[ref('Node.js · parámetros',R.sqlite),ref('innerHTML · interpretación',R.inner),ref('textContent · inserción',R.txt)]);
 }
};
