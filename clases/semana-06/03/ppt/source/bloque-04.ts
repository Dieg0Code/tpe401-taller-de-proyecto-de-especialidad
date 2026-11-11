/** Pausa, Bloque 4 · Proteger y revisar la aplicación, y Cierre. Fuente: README, sección 4 y cierre.
 * Laboratorio reproducido el 10/11/2026: ejemplos/bloque-04-archivos.cjs (Node.js 24.18.0).
 * Direcciones y peticiones: escenarios propuestos, no servidores publicados.
 */
module.exports = function bloque4(e:any){
 const {C,F,SH,slide,text,rect,icon,photo,line,end,takeaway,num,components}=e;
 const K=require('./componentes')(e);
 const {round,codeBlock,httpMessage,browser,check,terminal,status,registry,arrow}=K;
 const mono=F.mono;
 const O='https://cheatsheetseries.owasp.org/cheatsheets/';
 const R={
  traversal:'https://owasp.org/www-community/attacks/Path_Traversal',
  env:'https://nodejs.org/api/environment_variables.html',
  path:'https://nodejs.org/api/path.html',posix:'https://posix.opengroup.org/docs/base-2016.html',
  upload:O+'File_Upload_Cheat_Sheet.html',disposition:'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Disposition',
  map:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get',
  secrets:O+'Secrets_Management_Cheat_Sheet.html',
  github:'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository',
  stack:'https://nodejs.org/api/errors.html#errors_error_stack',s500:'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/500',
  errors:O+'Error_Handling_Cheat_Sheet.html',
  ls:'https://docs.npmjs.com/cli/v11/commands/npm-ls/',audit:'https://docs.npmjs.com/cli/v11/commands/npm-audit/',
  auditScope:'https://docs.npmjs.com/cli/v11/commands/npm-audit/#description',lock:'https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/',
  nodeV:'https://nodejs.org/api/cli.html#-v---version',
  php:'https://www.php.net/archive/2026.php#2026-10-21-5',node:'https://nodejs.org/en/blog/vulnerability/october-2026-security-releases',
  authz:O+'Authorization_Cheat_Sheet.html',
 };
 const ref=(label:string,url:string)=>({label,url});
 const pill=(s:any,t:string,x:number,y:number,w:number,fill:string,fg:string,size=13)=>{round(s,x,y,w,.42,fill,{r:.21});text(s,t,x+.12,y+.04,w-.24,.34,size,fg,{bold:true,align:'center'});};
 const circleNum=(s:any,n:number,x:number,y:number,d:number,fill:string,size=15)=>{s.addShape(SH.ellipse,{x,y,w:d,h:d,fill:{color:fill},line:{color:fill}});text(s,String(n),x+.06,y+.06,d-.12,d-.12,size,C.white,{bold:true,align:'center'});};

 // 52 · Pausa.
 {
  const s=e.pptx.addSlide();components.setBackground(s,C.navy);
  photo(s,'pausa-cafe',8.9,0,4.433,7.5);
  components.addTopRule(s,SH,C.red);
  text(s,'PAUSA',.72,.62,5,.32,13,C.softBlue,{bold:true,charSpacing:2});
  text(s,'10 minutos',.72,1.5,6.2,1.1,60,C.white,{fontFace:F.display,bold:true});
  text(s,'10:00 – 10:10',.72,2.7,6,.5,26,C.softBlue,{fontFace:mono});
  line(s,.72,3.6,6.6,3.6,C.titleFill);
  text(s,'AL VOLVER',.72,3.85,6,.3,12,C.softBlue,{bold:true,charSpacing:1.6});
  [['file-text','Archivos'],['key-round','Secretos y errores'],['package','Dependencias'],['clipboard-check','Revisión del proyecto']].forEach((r,i)=>{const y=4.3+i*.5;icon(s,r[0],.72,y+.02,.32,C.white);text(s,r[1],1.24,y,5,.36,18,C.white);});
  rect(s,10.56,.25,2.35,1.03,C.navy);
  end(s,'',[],true);
 }
 // 53 · Apertura del bloque 4.
 {
  const s=slide('Bloque 4 · 10:10–10:45','Proteger y revisar la aplicación',true,4);
  photo(s,'documentos-digitales',.72,2.0,4.3,3.7);
  const st=[['file-text','Archivos','El cliente pide un recurso; el servidor decide qué archivo entrega.'],['key-round','Secretos','Una clave expuesta sigue sirviendo hasta que se invalida.'],['triangle-alert','Errores','La respuesta no debe contar cómo está construido el servidor.'],['package','Dependencias','Saber qué versión corre antes de decir que está actualizada.']];
  st.forEach((r,i)=>{const y=2.0+i*.93;
   s.addShape(SH.ellipse,{x:5.45,y,w:.72,h:.72,fill:{color:C.titleFill},line:{color:C.titleFill}});icon(s,r[0],5.62,y+.17,.38,C.white);
   text(s,r[1],6.4,y,2.3,.4,20,C.white,{bold:true});text(s,r[2],6.4,y+.38,6.2,.42,15,C.softBlue);});
  takeaway(s,'Cierre del bloque: una revisión del proyecto que deje evidencia reproducible.',true);
  end(s,'15 minutos de ejemplos, 17 de revisión del proyecto y 3 de comprobación.',[ref('OWASP · path traversal',R.traversal),ref('OWASP · secretos',R.secrets)],true);
 }
 // 54 · Path traversal visto desde fuera: decodificar antes de entender.
 {
  const s=slide('Archivos · lo que se ve desde fuera','Cambiar el nombre del archivo en la dirección');
  browser(s,{x:.72,y:1.98,w:8.75,h:.62,url:[{text:'ferreteria.example/descargas?archivo='},{text:'archivo-001.pdf'}],size:16});
  browser(s,{x:.72,y:2.78,w:8.75,h:.62,url:[{text:'ferreteria.example/descargas?archivo='},{text:'..%2F.env',mark:true}],size:16});
  text(s,'NORMAL',9.75,2.0,2.85,.24,11,C.slate,{bold:true,charSpacing:1.2});
  text(s,'Un comprobante en PDF',9.75,2.24,2.85,.32,15,C.navy,{bold:true});
  text(s,'DECODIFICADO',9.75,2.8,2.85,.24,11,C.red,{bold:true,charSpacing:1.2});
  text(s,'../.env',9.75,3.03,2.85,.36,19,C.red,{bold:true,fontFace:mono});
  // Decodificación del valor manipulado, en tres piezas.
  const parts:[string,string,string][]=[['..','carpeta superior','Sube un nivel desde la carpeta actual.'],['%2F → /','separador de carpetas','%2F es la barra / codificada en la URL.'],['.env','archivo de configuración','Nombre habitual de variables de entorno; puede guardar claves.']];
  parts.forEach((r,i)=>{const x=.72+i*4.02;
   round(s,x,3.72,3.78,1.98,C.white,{line:C.border});rect(s,x,3.72,3.78,.08,C.red);
   text(s,r[0],x+.22,3.94,3.3,.46,24,C.red,{fontFace:mono,bold:true});
   text(s,r[1],x+.22,4.46,3.3,.34,16,C.navy,{bold:true});
   text(s,r[2],x+.22,4.84,3.36,.76,14.5,C.ink,{valign:'top'});});
  takeaway(s,'Path traversal: usar una referencia a archivos para salir de la carpeta permitida.');
  end(s,'PDF: Portable Document Format. Direcciones didácticas, no un servidor publicado. .env no existe en todos los sistemas.',[ref('OWASP · path traversal',R.traversal),ref('Node.js · variables de entorno',R.env)]);
 }
 // 55 · Árbol de carpetas: la ruta sube y sale de comprobantes.
 {
  const s=slide('Archivos · el recorrido de la ruta','Dos puntos suben una carpeta y la ruta sale de comprobantes');
  const row=(y:number,x:number,ic:string,label:string,color=C.navy,bold=true,w=2.6)=>{icon(s,ic,x,y+.03,.36,color);text(s,label,x+.5,y,w,.42,17,color,{fontFace:mono,bold});};
  round(s,.72,1.98,6.3,3.75,C.white,{line:C.border});
  round(s,1.62,2.78,4.95,1.7,C.successSoft,{r:.05});
  row(2.2,1.0,'folder-open','/srv/ferreteria/',C.navy,true,3.2);
  line(s,1.18,2.66,1.18,4.88,C.border);
  line(s,1.18,3.08,1.6,3.08,C.border);row(2.86,1.68,'folder-lock','comprobantes/',C.success);
  line(s,2.0,3.5,2.0,4.36,C.border);
  line(s,2.0,3.68,2.36,3.68,C.border);row(3.46,2.44,'file-text','archivo-001.pdf',C.ink,false);
  line(s,2.0,4.18,2.36,4.18,C.border);row(3.96,2.44,'file-text','archivo-002.pdf',C.ink,false);
  line(s,1.18,4.88,1.6,4.88,C.border);row(4.66,1.68,'file-lock','.env',C.red);
  text(s,'CARPETA\nPERMITIDA',4.95,2.86,1.5,.5,10.5,C.success,{bold:true,charSpacing:1,align:'right'});
  // Recorrido de la ruta manipulada, paso a paso.
  const steps:[string,string,string][]=[['/srv/ferreteria/comprobantes','punto de partida',C.navy],['+ ..','sube a /srv/ferreteria',C.red],['+ .env','termina fuera de la carpeta',C.red]];
  steps.forEach((r,i)=>{const y=2.05+i*1.0;circleNum(s,i+1,7.35,y+.04,.42,r[2],13);text(s,r[0],7.95,y,4.7,.4,15.5,r[2],{fontFace:mono,bold:true});text(s,r[1],7.95,y+.42,4.7,.32,14);});
  round(s,7.35,5.08,5.25,.62,C.paleRed,{r:.05});text(s,'/srv/ferreteria/.env',7.55,5.14,4.9,.5,19,C.red,{fontFace:mono,bold:true});
  takeaway(s,'Si el servidor usara esa ruta y pudiera leerla, entregaría el archivo de configuración.');
  end(s,'Ubicaciones ficticias del laboratorio. El laboratorio calcula la ruta; no lee archivos.',[ref('OWASP · path traversal',R.traversal),ref('Node.js · path',R.path)]);
 }
 // 56 · Código inseguro y su salida.
 {
  const s=slide('Archivos · código inseguro','resolve calcula la ruta, pero no la limita');
  const c=codeBlock(s,{x:.72,y:1.98,w:11.88,code:"function rutaInsegura(nombreRecibido) {\n  return path.posix.resolve(carpetaPrivada, nombreRecibido);\n}",lang:'javascript',title:'rutaInsegura · Node.js',size:18,focus:{2:C.red}});
  const y=c.bottom+.18;
  check(s,{x:.72,y,w:3.8,icon:'list-tree',title:'Calcula la ruta',where:'Línea 2',state:'pass'});
  check(s,{x:4.76,y,w:3.8,icon:'folder-lock',title:'No sale de la carpeta',where:'En ninguna línea',state:'missing'});
  check(s,{x:8.8,y,w:3.8,icon:'key-round',title:'Es del cliente',where:'En ninguna línea',state:'missing'});
  text(s,[{text:"rutaInsegura('../.env')  →  ",options:{color:C.navy}},{text:'/srv/ferreteria/.env',options:{color:C.red,bold:true}}],.72,y+1.12,11.88,.4,17,C.navy,{fontFace:mono});
  takeaway(s,'El nombre lo elige el cliente: resolve obedece y no verifica permisos ni abre el archivo.');
  end(s,'carpetaPrivada = /srv/ferreteria/comprobantes. posix (Portable Operating System Interface) usa / también en Windows.',[ref('Node.js · path',R.path),ref('POSIX',R.posix)]);
 }
 // 57 · Corrección de diseño: el cliente pide una referencia.
 {
  const s=slide('Archivos · corrección del diseño','El cliente pide una referencia; el servidor elige el archivo');
  httpMessage(s,{x:.72,y:1.98,w:4.6,title:'Petición propuesta',lines:['GET /comprobantes/c1042 HTTP/1.1','Host: ferreteria.example'],size:15,marks:{0:C.navy}});
  arrow(s,5.45,2.6,6.3,2.6,C.navy);
  registry(s,{x:6.45,y:1.98,title:'Registro de comprobantes en el servidor',cols:[{h:'referencia',w:1.5},{h:'propietario',w:1.7},{h:'nombre interno',w:2.95}],rows:[['c1042','1 · Ana','archivo-001.pdf'],['c1043','2 · Bruno','archivo-002.pdf']]});
  const pts:[string,string,string][]=[['hash','La referencia no es una ruta','c1042 no contiene carpetas ni puntos: solo identifica un registro.'],['key-round','El dueño se compara','La identidad viene de la sesión verificada, no de la petición.'],['file-lock','El nombre es interno','La ruta se arma con el nombre interno, nunca con el texto recibido.']];
  pts.forEach((r,i)=>{const x=.72+i*4.02,y=3.84,w=3.78;round(s,x,y,w,1.86,C.white,{line:C.border});rect(s,x,y,w,.08,C.success);icon(s,r[0],x+.26,y+.3,.44,C.success);text(s,r[1],x+.26,y+.86,w-.5,.4,17,C.navy,{bold:true});text(s,r[2],x+.26,y+1.28,w-.5,.62,15,C.ink,{valign:'top'});});
  takeaway(s,'Ana pide c1043 o ../.env: ninguno es un comprobante suyo, y la respuesta es 404.');
  end(s,'Referencias y nombres ficticios del laboratorio.',[ref('OWASP · carga y recuperación de archivos',R.upload)]);
 }
 // 58 · Código corregido.
 {
  const s=slide('Archivos · código corregido','Buscar el registro y comprobar el dueño');
  const code=["function resolverArchivo(usuarioId, archivoId) {","  const archivo = archivos.get(archivoId);","  if (!archivo || archivo.clienteId !== usuarioId) return { codigo: 404 };","  return {","    codigo: 200,","    rutaInterna: path.posix.resolve(carpetaPrivada, archivo.nombreInterno),","  };","}"].join('\n');
  const c=codeBlock(s,{x:.72,y:1.98,w:11.88,code,lang:'javascript',title:'resolverArchivo · Node.js',size:15,focus:{3:C.success,6:C.navy}});
  const y=c.bottom+.14;
  icon(s,'shield-check',.72,y+.04,.36,C.success);text(s,'Línea 3: sin registro, o de otro cliente → 404.',1.2,y,5.4,.44,15,C.navy,{bold:true});
  icon(s,'eye-off',6.75,y+.04,.36,C.red);text(s,'Línea 6: rutaInterna se queda en el servidor.',7.23,y,5.4,.5,15,C.navy,{bold:true});
  takeaway(s,'La ruta sale de un nombre que controla la aplicación, no del texto recibido.');
  end(s,'archivos.get(archivoId) busca la referencia en el registro. || rechaza si se cumple cualquiera de las dos condiciones.',[ref('MDN · Map.get',R.map),ref('OWASP · archivos',R.upload)]);
 }
 // 59 · Subir archivos: el nombre declarado y los cinco controles.
 {
  const s=slide('Archivos · subir un comprobante','Al subir un archivo, cada dato recibido necesita su control');
  text(s,'POST /pedidos/1042/comprobantes',.72,1.96,6,.36,16,C.navy,{fontFace:mono,bold:true});
  round(s,.72,2.42,5.7,.5,C.white,{line:C.border,r:.04});text(s,'filename="boleta.pdf"',.92,2.48,5.3,.38,16,C.ink,{fontFace:mono});
  round(s,.72,3.02,5.7,.5,C.paleRed,{line:C.red,r:.04});text(s,'filename="../configuracion.js"',.92,3.08,5.3,.38,16,C.red,{fontFace:mono,bold:true});
  round(s,.72,3.62,5.7,.5,C.white,{line:C.border,r:.04});text(s,'Content-Type: application/pdf',.92,3.68,5.3,.38,16,C.ink,{fontFace:mono});
  text(s,'Ambos los declara quien envía el archivo: el nombre no se usa como ruta y el tipo no prueba el contenido.',.72,4.3,5.7,.9,15,C.navy,{bold:true,valign:'top'});
  const ctl:[string,string,string][]=[['file-text','Nombre','Generar uno interno; el original, solo como dato.'],['scan-search','Tipo y contenido','Revisar el contenido: el tipo declarado se falsifica.'],['ruler','Tamaño y cantidad','Límites aplicados en el servidor.'],['key-round','Pedido','Comprobar el permiso sobre el pedido 1042.'],['folder-lock','Ubicación','Fuera de la carpeta pública y sin ejecutarse como programa.']];
  ctl.forEach((r,i)=>{const y=1.98+i*.76;icon(s,r[0],6.85,y+.06,.4,C.navy);text(s,r[1],7.45,y,2.0,.36,16,C.navy,{bold:true});text(s,r[2],7.45,y+.33,5.15,.4,13,C.ink);});
  takeaway(s,'Todo lo que acompaña al archivo llega desde el cliente: se controla en el servidor.');
  end(s,'Ruta propuesta; el laboratorio no implementa la carga ni analiza formatos.',[ref('MDN · Content-Disposition',R.disposition),ref('OWASP · cargas de archivos',R.upload)]);
 }
 // 60 · Secretos: tres señales y su respuesta.
 {
  const s=slide('Secretos','Un secreto expuesto sigue funcionando hasta que se invalida');
  round(s,.72,1.98,11.88,.66,C.softBlue,{r:.05});icon(s,'key-round',.92,2.1,.4,C.navy);
  text(s,'Secreto: dato que abre un recurso protegido, como la contraseña de la base de datos o un token de acceso.',1.5,2.04,10.9,.54,15.5,C.navy,{bold:true});
  const cards:[string,string,string,string][]=[['globe','Se publica .env','GET https://ferreteria.example/.env entrega la configuración.','Sacar la configuración de lo que publica el servidor y comprobar que no se entregue.'],['code-xml','Clave en el código','La contraseña aparece en el repositorio o en una captura.','Pasarla a configuración privada; omitir secretos de las evidencias.'],['rotate-ccw','Borrada, pero válida','Se elimina del archivo, pero la credencial sigue sirviendo.','Revocarla o rotarla, y revisar dónde quedó expuesta.']];
  cards.forEach((r,i)=>{const x=.72+i*4.02;
   round(s,x,2.85,3.78,2.85,C.white,{line:C.border});
   icon(s,r[0],x+.22,3.05,.42,C.red);text(s,r[1],x+.78,3.04,2.85,.42,17,C.navy,{bold:true});
   text(s,r[2],x+.22,3.58,3.36,.78,13.5,C.ink,{valign:'top'});
   line(s,x+.22,4.42,x+3.56,4.42,C.border);
   icon(s,'shield-check',x+.22,4.56,.3,C.success);text(s,r[3],x+.62,4.52,2.98,1.06,13.5,C.navy,{bold:true,valign:'top'});});
  takeaway(s,'Las variables de entorno ordenan la configuración; no protegen un valor que ya se publicó.');
  end(s,'Escenarios propuestos, no peticiones ejecutadas.',[ref('OWASP · gestión de secretos',R.secrets),ref('GitHub · datos sensibles expuestos',R.github)]);
 }
 // 61 · Errores: la misma falla, dos respuestas.
 {
  const s=slide('Errores','La respuesta pública no muestra el interior del servidor');
  const a=codeBlock(s,{x:.72,y:1.98,w:7.3,code:"function errorInseguro(error) {\n  return { codigo: 500, mensaje: error.stack };\n}",lang:'javascript',title:'errorInseguro',size:14.5,focus:{2:C.red}});
  codeBlock(s,{x:.72,y:a.bottom+.16,w:7.3,code:"function errorPublico() {\n  return { codigo: 500,\n    mensaje: 'No se pudo completar la operación.' };\n}",lang:'javascript',title:'errorPublico',size:14.5,focus:{3:C.success}});
  status(s,8.35,1.98,500,'Error interno del servidor');
  text(s,'error.stack es la pila de llamadas: los puntos del programa por donde pasó el error. Puede revelar rutas y archivos internos.',8.35,2.6,4.25,1.2,14.5,C.ink,{valign:'top'});
  round(s,8.35,3.9,4.25,1.8,C.softBlue,{r:.06});
  text(s,'EL CLIENTE RECIBE',8.55,4.02,3.9,.24,11,C.slate,{bold:true,charSpacing:1.2});
  text(s,'Un mensaje general.',8.55,4.26,3.9,.3,15,C.navy,{bold:true});
  text(s,'EL REGISTRO DEL SERVIDOR GUARDA',8.55,4.66,3.9,.24,11,C.slate,{bold:true,charSpacing:1.2});
  text(s,'La pila y la hora, sin secretos.',8.55,4.9,3.9,.3,15,C.navy,{bold:true});
  text(s,'Ocultarlo no corrige la causa del error.',8.55,5.3,3.9,.3,14,C.red,{bold:true});
  takeaway(s,'Al cliente, un mensaje general; el diagnóstico, en el registro del servidor.');
  end(s,'La segunda función se presenta en tres líneas para leerla a buen tamaño; es equivalente a la del laboratorio.',[ref('Node.js · error.stack',R.stack),ref('MDN · 500',R.s500),ref('OWASP · manejo de errores',R.errors)]);
 }
 // 62 · Prueba ejecutada del bloque.
 {
  const s=slide('Prueba ejecutada · Node.js 24.18.0','Rutas, referencias y errores, antes y después');
  terminal(s,{x:.72,y:1.98,w:11.88,title:'node ejemplos/bloque-04-archivos.cjs',size:14.5,lines:[
   {t:'Ruta manipulada: /srv/ferreteria/.env',k:'bad'},
   {t:'Archivo propio: {"codigo":200,"rutaInterna":"/srv/ferreteria/comprobantes/archivo-001.pdf"}',k:'good'},
   {t:'Referencia c1043: {"codigo":404}',k:'good'},
   {t:'Referencia ../.env: {"codigo":404}',k:'good'},
   {t:'Error expuesto: {"codigo":500,"mensaje":"Error ficticio en /srv/ferreteria/configuracion.js:12"}',k:'bad'},
   {t:'Error público: {"codigo":500,"mensaje":"No se pudo completar la operación."}',k:'good'},
  ]});
  [['ROJO','lo que revela o deja salir de la carpeta',C.red],['VERDE','lo que se comprueba protegido o legítimo',C.success]].forEach((r,i)=>{const x=.72+i*6.03;rect(s,x,5.12,.08,.4,r[2]);text(s,r[0],x+.22,5.14,1.0,.36,13,r[2],{bold:true,charSpacing:1});text(s,r[1],x+1.22,5.14,4.6,.36,14.5,C.navy);});
  takeaway(s,'El archivo propio sigue disponible: la protección no rompe el uso legítimo.');
  end(s,'El error es un objeto ficticio con una pila fija para que la salida sea reproducible. No lee archivos reales.',[ref('Node.js · path',R.path),ref('OWASP · errores',R.errors)]);
 }
 // 63 · Dependencias: directa y transitiva.
 {
  const s=slide('Dependencias','El proyecto también ejecuta código que no escribió el equipo');
  const box=(x:number,y:number,w:number,ic:string,t:string,sub:string,fill:string,fg:string)=>{round(s,x,y,w,1.05,fill,{line:fill===C.white?C.border:fill,r:.06});icon(s,ic,x+.22,y+.3,.44,fg);text(s,t,x+.82,y+.17,w-1,.4,17,fg,{bold:true});text(s,sub,x+.82,y+.56,w-1,.34,13,fg===C.white?C.softBlue:C.slate);};
  box(.72,1.98,3.4,'code-xml','Proyecto del equipo','código propio',C.navy,C.white);
  box(4.85,1.98,3.6,'package','Directa','la instala el equipo',C.white,C.navy);
  box(9.15,1.98,3.45,'package','Transitiva','llega a través de otra',C.white,C.navy);
  arrow(s,4.14,2.5,4.82,2.5,C.navy,'usa');arrow(s,8.47,2.5,9.12,2.5,C.navy,'usa');
  round(s,.72,3.2,11.88,.8,C.softBlue,{r:.06});icon(s,'server',.95,3.38,.44,C.navy);
  text(s,'Entorno · Node.js o PHP',1.6,3.25,5,.36,17,C.navy,{bold:true});
  text(s,'Ejecuta todo lo de arriba.',1.6,3.6,5,.3,13.5,C.slate);
  text(s,'Aquí estaban PHP2Shell y Node2Shell',6.6,3.42,5.8,.36,16,C.red,{bold:true,align:'right'});
  text(s,'Directa, transitiva o entorno: cualquiera puede traer un fallo conocido.',.72,4.22,11.88,.4,18,C.navy,{bold:true});
  round(s,.72,4.82,11.88,.86,C.white,{line:C.border});icon(s,'file-lock',.95,5.03,.42,C.navy);
  text(s,'package-lock.json',1.58,4.9,5,.34,16,C.navy,{bold:true,fontFace:mono});
  text(s,'Registra el árbol exacto que instaló npm: sirve para repetir la instalación; tenerlo no actualiza nada.',1.58,5.24,10.8,.34,14.5,C.ink);
  takeaway(s,'Antes de decir «está actualizado», hay que saber qué versión corre.');
  end(s,'npm es el gestor de paquetes del ecosistema JavaScript.',[ref('npm · ls',R.ls),ref('npm · package-lock.json',R.lock)]);
 }
 // 64 · Comandos y su alcance.
 {
  const s=slide('Dependencias · comandos','Tres comandos y lo que cada uno revisa');
  terminal(s,{x:.72,y:1.98,w:5.4,title:'carpeta de un proyecto Node.js con npm',size:17,lines:[{t:'node --version',k:'cmd'},{t:'npm ls --depth=0',k:'cmd'},{t:'npm audit',k:'cmd'},{t:'(la salida depende del proyecto)',k:'note'}]});
  const rows:[string,string,string][]=[['node --version','La versión de Node.js de esa terminal.','Contrastarla con la del servidor donde corre la aplicación.'],['npm ls --depth=0','Los paquetes del primer nivel.','No muestra todo el árbol transitivo.'],['npm audit','Fallos conocidos de las dependencias en el registro.','No revisa permisos, consultas ni el entorno.']];
  rows.forEach((r,i)=>{const y=1.98+i*1.22;text(s,r[0],6.5,y,6.1,.34,15,C.navy,{fontFace:mono,bold:true});text(s,r[1],6.5,y+.36,6.1,.34,14.5,C.ink);text(s,r[2],6.5,y+.7,6.1,.34,13.5,C.red,{bold:true});if(i<2)line(s,6.5,y+1.12,12.6,y+1.12,C.border);});
  takeaway(s,'Para PHP2Shell o Node2Shell: comparar con el aviso, actualizar y repetir las pruebas.');
  end(s,'No se muestra una salida de auditoría: debe obtenerse en el entorno que se revisa. Las versiones del laboratorio no son una recomendación.',[ref('Node.js · --version',R.nodeV),ref('npm · ls',R.ls),ref('npm · audit',R.audit),ref('Aviso PHP',R.php),ref('Aviso Node.js',R.node)]);
 }
 // 65 · Mapa de cobertura: cada revisión ve un tipo de riesgo.
 {
  const s=slide('Qué cubre cada revisión','Un informe limpio no prueba los permisos',true);
  const cols=['Fallos conocidos\nen dependencias','Fallos del entorno\n(PHP, Node.js)','Permisos\n(IDOR)','Inyección\n(SQLi, XSS)'];
  const rows:[string,boolean[]][]=[['npm audit',[true,false,false,false]],['Comparar con el aviso oficial',[false,true,false,false]],['Prueba con dos cuentas',[false,false,true,false]],['Entrada manipulada + uso legítimo',[false,false,false,true]]];
  const x0=4.6,cw=2.0;
  cols.forEach((c,j)=>text(s,c,x0+j*cw,1.98,cw,.7,13.5,C.white,{bold:true,align:'center'}));
  rows.forEach(([r,v],i)=>{const y=2.72+i*.66;rect(s,.72,y,11.88,.62,i%2?C.softBlue:C.white,C.border);text(s,r,.92,y+.12,3.6,.4,15.5,C.navy,{bold:true});
   v.forEach((ok,j)=>{const cx=x0+j*cw+cw/2;if(ok){s.addShape(SH.ellipse,{x:cx-.2,y:y+.11,w:.4,h:.4,fill:{color:C.success},line:{color:C.success}});icon(s,'check',cx-.13,y+.18,.26,C.white);}else text(s,'—',cx-.3,y+.12,.6,.38,16,C.border,{align:'center',bold:true});});});
  text(s,'«Sin hallazgos» en npm audit no dice nada sobre si Ana puede ver el pedido de Bruno.',.72,5.45,11.9,.34,15,C.gold,{bold:true});
  takeaway(s,'Cada comprobación responde al riesgo que se quiere verificar.',true);
  end(s,'Síntesis del alcance documentado de cada revisión trabajada en la clase.',[ref('npm audit · alcance',R.auditScope),ref('OWASP · autorización',R.authz)],true);
 }
 // 66 · Método: una revisión que deja evidencia (la actividad está en la guía).
 {
  const s=slide('Revisión del proyecto · 17 minutos','Una revisión que deja evidencia');
  const st:[string,string,string][]=[['clipboard-check','Regla y caso legítimo','Quién puede hacer\nqué y cuál es el\nresultado correcto.'],['file-text','Petición','URL, método, cuenta y dato; sin cookies, tokens ni claves.'],['bug','Un dato cambiado','Una hipótesis\nconcreta: un pedido\najeno, una búsqueda\no un archivo.'],['code-xml','Punto de decisión','Dónde el código\npermite o rechaza;\ncorregir si falla.'],['refresh-cw','Repetir las dos','El abuso y el uso\nlegítimo: qué datos\nsalen y qué estado\nqueda guardado.']];
  st.forEach((r,i)=>{const x=.72+i*2.42;
   round(s,x,1.98,2.18,3.2,C.white,{line:C.border});
   circleNum(s,i+1,x+.18,2.16,.46,i===4?C.success:C.navy,14);
   icon(s,r[0],x+1.5,2.18,.44,i===4?C.success:C.navy);
   text(s,r[1],x+.18,2.85,1.86,.7,16,C.navy,{bold:true,valign:'top'});
   text(s,r[2],x+.18,3.58,1.86,1.5,14.5,C.ink,{valign:'top'});
   if(i<4)arrow(s,x+2.19,3.58,x+2.41,3.58,C.navy);});
  text(s,'Lo que no se ejecutó se registra como pendiente. Una propuesta de un agente de IA no cuenta como resultado observado.',.72,5.32,11.9,.5,14.5,C.slate);
  takeaway(s,'Elegir un riesgo que la funcionalidad realmente tenga; no agregar archivos para cumplir.');
  end(s,'Datos ficticios y entorno local. El registro detallado está en la guía de la clase.',[]);
 }
 // 67/68 · Comprobación con la misma geometría de los bloques anteriores.
 const qs=[
  {label:'Archivos',ic:'folder-lock',q:'¿Por qué resolve devuelve una ruta absoluta y aun así la primera función es insegura para decidir una descarga?',hint:'Compara la carpeta permitida con el resultado de ../.env y observa quién elige el nombre.',a:'resolve calcula la ruta; no autoriza el recurso ni impide que salga de la carpeta prevista.',reveal:'Manejar rutas no reemplaza elegir archivos permitidos y comprobar permisos.'},
  {label:'Exposición',ic:'key-round',q:'¿Qué diferencia hay entre ocultar una pila de error y responder a una credencial que ya se publicó?',hint:'Distingue lo que se devuelve ahora de un acceso que todavía puede funcionar.',a:'La respuesta pública omite detalles internos; una credencial expuesta además se revoca o rota.',reveal:'Dejar de mostrar un secreto no invalida las copias que ya existen.'},
  {label:'Dependencias',ic:'package',q:'¿Un informe de npm audit sin hallazgos demuestra que Ana no puede obtener el pedido de Bruno?',hint:'Compara qué consulta esa herramienta con el control cliente_id del bloque 3.',a:'No. La auditoría de componentes no ejecuta la regla de acceso a los pedidos.',reveal:'Cada comprobación debe corresponder al riesgo que se quiere verificar.'},
 ];
 for(const answer of [false,true]){
  const s=slide('Bloque 4 · Comprobación',answer?'Lo que tenía que aparecer en tu respuesta':'Tres preguntas para comprobar el bloque');
  if(answer)components.setBackground(s,C.white);
  qs.forEach((r,i)=>{const y=1.86+i*1.42;const color=[C.red,C.navy,C.titleFill][i];num(s,i+1,.76,y+.02,color);icon(s,r.ic,11.65,y+.28,.74,color);text(s,r.label,1.38,y,9.85,.27,15,color,{bold:true});text(s,answer?r.a:r.q,1.38,y+.3,9.85,.7,20,C.navy,{bold:answer});text(s,(answer?'LO QUE REVELA · ':'PISTA · ')+(answer?r.reveal:r.hint),1.38,y+1.06,10.99,.23,14,C.slate);if(i<2)line(s,1.38,y+1.36,12.37,y+1.36,C.border);});
  end(s,answer?'Siguiente: el cierre de la clase.':'Se responden con el código, las pruebas y el mapa de cobertura del bloque.',[ref('Node.js · path',R.path),ref('OWASP · errores',R.errors),ref('npm audit',R.audit)]);
 }
 // 69 · Cierre: la cadena que se repitió en toda la clase.
 {
  const s=slide('Cierre · 10:45–10:50','Lo que se repitió en cada ataque de hoy',true);
  const ch:[string,string][]=[['globe','Petición'],['bug','Dato\nmanipulable'],['code-xml','Decisión\ndel código'],['triangle-alert','Efecto'],['shield-check','Protección'],['refresh-cw','Nueva\nprueba']];
  ch.forEach((r,i)=>{const x=.72+i*2.02;const hot=i===2||i===5;
   s.addShape(SH.ellipse,{x:x+.38,y:2.1,w:1.0,h:1.0,fill:{color:hot?C.red:C.titleFill},line:{color:hot?C.red:C.titleFill}});
   icon(s,r[0],x+.62,2.34,.52,C.white);
   text(s,r[1],x,3.28,1.76,.8,17,C.white,{bold:true,align:'center',valign:'top'});
   if(i<5)arrow(s,x+1.42,2.6,x+2.36,2.6,C.softBlue);});
  const ex:[string,string][]=[['SQLi','búsqueda → consulta → filas de más'],['IDOR','número → sin dueño → pedido ajeno'],['CSRF','petición ajena → sin token → cancela'],['Archivos','nombre → ruta → fuera de la carpeta']];
  ex.forEach((r,i)=>{const x=.72+(i%2)*6.03;const y=4.32+Math.floor(i/2)*.56;text(s,r[0],x,y,1.4,.4,15,C.softBlue,{bold:true});text(s,r[1],x+1.45,y,4.5,.4,15,C.white,{fontFace:mono});});
  takeaway(s,'En rojo, lo que el equipo controla: la decisión del código y la prueba que la confirma.',true);
  end(s,'Recorrido de la clase: petición → dato manipulable → decisión del código → efecto → protección → nueva prueba.',[],true);
 }
 // 70 · Cierre: qué decisión y qué evidencia por riesgo.
 {
  const s=slide('Cierre · síntesis','Qué decisión explicar y qué evidencia buscar');
  const rows:[string,string,string][]=[
   ['SQLi','Los valores van separados de la instrucción.','Consulta intacta; la búsqueda normal funciona.'],
   ['XSS','El comentario se presenta como texto.','El marcado no se ejecuta; el texto se conserva.'],
   ['Sesión','Identidad verificada y sesión del servidor.','Sin sesión válida, la operación se rechaza.'],
   ['IDOR','Cada recurso se compara con el permiso.','La cuenta A no obtiene ni modifica lo de B.'],
   ['CSRF','El cambio exige token y además permiso.','Sin token nada cambia; la legítima sí.'],
   ['Archivos','El servidor elige el archivo, no el cliente.','Ruta manipulada o referencia ajena: 404.'],
   ['Secretos y errores','Respuestas y evidencias sin datos privados.','Sin configuración ni pila; claves invalidadas.'],
   ['Dependencias','Versión instalada contrastada con su aviso.','Acción aplicada o pendiente, y nueva prueba.'],
  ];
  rect(s,.72,1.92,11.88,.36,C.navy);
  [['RIESGO',.9,2.0],['DECISIÓN QUE EXPLICAR',3.0,4.5],['EVIDENCIA QUE BUSCAR',7.75,4.7]].forEach(([t,x,w])=>text(s,t as string,x as number,1.96,w as number,.28,11,C.white,{bold:true,charSpacing:1.2}));
  rows.forEach((r,i)=>{const y=2.28+i*.44;rect(s,.72,y,11.88,.44,i%2?C.softBlue:C.white,C.border);
   text(s,r[0],.9,y+.05,2.0,.34,14.5,C.navy,{bold:true});text(s,r[1],3.0,y+.05,4.6,.34,14,C.ink);text(s,r[2],7.75,y+.05,4.75,.34,14,C.ink);});
  takeaway(s,'Cada fila se comprueba con el abuso y con el uso legítimo.');
  end(s,'Síntesis de los ejemplos y fuentes citados en cada bloque.',[]);
 }
 // 71 · Transferencia: señales concretas para revisar el código del propio proyecto.
 {
  const s=slide('Cierre · en tu proyecto','Seis señales para buscar en el código de tu proyecto',true);
  const sig:[string,string,string,string][]=[
   ['SQLI','"... nombre = \'" + nombre + "\'"','Parámetro ? y el valor por separado.',C.red],
   ['XSS','elemento.innerHTML = textoRecibido','textContent; si se admite formato, sanitizar.',C.red],
   ['IDOR','WHERE numero = ?','Agregar el dueño: AND cliente_id = ? de la sesión.',C.navy],
   ['CSRF','POST /pedidos/1042/cancelar  (sin token)','Token de la sesión, o el que trae el framework.',C.navy],
   ['ARCHIVOS','path.resolve(carpeta, nombreRecibido)','Referencia a un registro; nombre interno.',C.titleFill],
   ['SECRETOS Y ERRORES','.env subido · respuesta con error.stack','Revocar la clave; responder un mensaje general.',C.titleFill],
  ];
  sig.forEach((r,i)=>{const x=.72+(i%2)*6.06,y=1.92+Math.floor(i/2)*1.3,w=5.82;
   round(s,x,y,w,1.18,C.white,{line:C.border,r:.05});rect(s,x,y+.12,.07,.94,r[3]);
   text(s,r[0],x+.3,y+.1,w-.5,.26,11,r[3],{bold:true,charSpacing:1.4});
   round(s,x+.3,y+.38,w-.5,.36,C.navy,{r:.04});
   text(s,r[1],x+.42,y+.4,w-.72,.32,13.5,C.white,{fontFace:mono});
   icon(s,'check',x+.3,y+.83,.24,C.success);
   text(s,r[2],x+.64,y+.79,w-.84,.3,14,C.ink,{bold:true});});
  takeaway(s,'Si aparece una señal, se prueba con dos casos: el abuso y el uso legítimo.',true);
  end(s,'Patrones vistos en los ejemplos de la clase: orientan la búsqueda, no reemplazan una revisión completa.',[ref('OWASP · prevención de inyección',R.sqli||O+'SQL_Injection_Prevention_Cheat_Sheet.html'),ref('OWASP · prevención de XSS',O+'Cross_Site_Scripting_Prevention_Cheat_Sheet.html')],true);
 }
 // 72 · Cierre: lo que se puede afirmar.
 {
  const s=slide('Cierre · la conclusión del equipo','Qué se puede afirmar después de una revisión',true);
  round(s,.72,2.0,5.75,3.6,C.titleFill,{r:.06});
  icon(s,'check',.98,2.24,.46,C.white);text(s,'SE PUEDE AFIRMAR',1.6,2.3,4.6,.34,13,C.softBlue,{bold:true,charSpacing:1.5});
  text(s,'Qué control se comprobó,\nen qué entorno\ny frente a qué caso concreto.',.98,2.9,5.3,1.6,24,C.white,{bold:true,valign:'top'});
  text(s,'Con la petición, el resultado y la prueba repetible.',.98,4.7,5.3,.7,15,C.softBlue,{valign:'top'});
  round(s,6.85,2.0,5.75,3.6,C.navy,{line:C.red,dash:'dash',lw:1.5,r:.06});
  icon(s,'ban',7.1,2.24,.46,C.red);text(s,'NO SE PUEDE AFIRMAR',7.72,2.3,4.6,.34,13,C.red,{bold:true,charSpacing:1.5});
  text(s,'«La aplicación\nestá blindada».',7.1,2.9,5.3,1.4,30,C.white,{bold:true,valign:'top'});
  text(s,'Una revisión cubre una operación y un riesgo. Lo siguiente: resolver el pendiente o repetir el método en otra operación.',7.1,4.4,5.3,1.1,15,C.softBlue,{valign:'top'});
  takeaway(s,'Los cambios y las pruebas se conservan como evidencia del desarrollo del proyecto.',true);
  end(s,'Criterio de evidencia del taller.',[],true);
 }
};
