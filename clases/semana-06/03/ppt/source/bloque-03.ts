/** Bloque 3 · Identidad, permisos y acciones. Fuente: README de la clase, sección 3.
 * Laboratorio reproducido el 10/11/2026: ejemplos/bloque-03-permisos.cjs (Node.js 24.18.0).
 * Peticiones HTTP: formas propuestas con marcadores (SESION_DE_ANA, TOKEN_DE_ANA), no capturas.
 */
module.exports = function bloque3(e:any){
 const {C,F,slide,text,rect,icon,line,end,takeaway}=e;
 const K=require('./componentes')(e);
 const {round,codeBlock,httpMessage,browser,check,status,registry,checkCards,arrow}=K;
 const mono=F.mono;
 const O='https://cheatsheetseries.owasp.org/cheatsheets/';
 const M='https://developer.mozilla.org/en-US/docs/Web/';
 const R={
  authn:O+'Authentication_Cheat_Sheet.html',throttle:O+'Authentication_Cheat_Sheet.html#login-throttling',
  sess:O+'Session_Management_Cheat_Sheet.html',httponly:O+'Session_Management_Cheat_Sheet.html#httponly-attribute',
  pwd:O+'Password_Storage_Cheat_Sheet.html',authz:O+'Authorization_Cheat_Sheet.html',
  idor:O+'Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html',
  csrf:O+'Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html',
  token:O+'Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html#synchronizer-token-pattern',
  setcookie:M+'HTTP/Reference/Headers/Set-Cookie',cookie:M+'HTTP/Reference/Headers/Cookie',
  origin:M+'HTTP/Reference/Headers/Origin',messages:M+'HTTP/Guides/Messages',status:M+'HTTP/Reference/Status',
  get:M+'HTTP/Reference/Methods/GET',post:M+'HTTP/Reference/Methods/POST',
  mdnIdor:M+'Security/Attacks/IDOR',mdnCsrf:M+'Security/Attacks/CSRF',tls:M+'Security/Defenses/Transport_Layer_Security',
  sqlite:'https://nodejs.org/download/release/v24.18.0/docs/api/sqlite.html',expr:'https://www.sqlite.org/lang_expr.html',
  update:'https://www.sqlite.org/lang_update.html',
 };
 const ref=(label:string,url:string)=>({label,url});
 const pill=(s:any,t:string,x:number,y:number,w:number,fill:string,fg:string,size=13)=>{round(s,x,y,w,.42,fill,{r:.21});text(s,t,x+.12,y+.04,w-.24,.34,size,fg,{bold:true,align:'center'});};

 // 31 · Apertura: cuatro preguntas distintas que el bloque separa.
 {
  const s=slide('Bloque 3 · 09:25–10:00','Entrar al sistema no es poder hacerlo todo',true,3);
  const g=[['fingerprint','Autenticación','¿Es quien dice ser?'],['ticket','Sesión','¿La siguiente petición viene de esa misma persona?'],['key-round','Autorización','¿Puede hacer esto con este pedido?'],['shield-check','Protección CSRF','¿La acción la pidió ella, desde la ferretería?']];
  g.forEach((r,i)=>{const x=.72+i*3.06;
   s.addShape(e.SH.ellipse,{x:x+.62,y:2.0,w:1.3,h:1.3,fill:{color:i===3?C.red:C.titleFill},line:{color:i===3?C.red:C.titleFill}});
   icon(s,r[0],x+.94,2.32,.66,C.white);
   if(i<3)arrow(s,x+2.1,2.65,x+3.5,2.65,C.softBlue);
   text(s,r[1],x,3.55,2.6,.42,22,C.white,{bold:true,align:'center'});
   text(s,r[2],x+.05,4.05,2.5,.9,16,C.softBlue,{align:'center',valign:'top'});});
  text(s,'Tres situaciones con Ana: iniciar sesión, pedir un pedido ajeno y una cancelación que ella no pidió.',.72,5.14,11.9,.4,16,C.white);
  takeaway(s,'Cada control responde una pregunta distinta: aprobar uno no aprueba los demás.',true);
  end(s,'Autenticación, sesión, autorización y CSRF: cuatro controles del recorrido de una petición.',[ref('OWASP · autenticación',R.authn),ref('OWASP · sesiones',R.sess),ref('OWASP · autorización',R.authz),ref('OWASP · CSRF',R.csrf)],true);
 }
 // 32 · El caso y la regla, antes de cualquier código.
 {
  const s=slide('El caso','Ana y Bruno: la regla que el servidor debe aplicar');
  [['Ana','Cliente 1','Pedido 1042 · pendiente',C.navy],['Bruno','Cliente 2','Pedido 1043 · pendiente',C.titleFill]].forEach((p,i)=>{const y=2.0+i*1.72;
   round(s,.72,y,4.05,1.5,C.white,{line:C.border});
   s.addShape(e.SH.ellipse,{x:.98,y:y+.32,w:.86,h:.86,fill:{color:p[3]},line:{color:p[3]}});icon(s,'user-round',1.14,y+.48,.54,C.white);
   text(s,p[0],2.1,y+.2,2.5,.46,24,C.navy,{bold:true});text(s,p[1],2.1,y+.68,2.5,.3,15,C.slate);text(s,p[2],2.1,y+1.0,2.6,.3,13,C.navy,{fontFace:mono,bold:true});});
  round(s,5.15,2.0,7.45,1.12,C.softBlue,{r:.06});rect(s,5.15,2.0,.09,1.12,C.red);
  text(s,'REGLA DEL CASO',5.5,2.12,6,.26,11,C.red,{bold:true,charSpacing:1.4});
  text(s,'Cada cliente puede consultar y cancelar solo sus propios pedidos.',5.5,2.42,6.9,.58,20,C.navy,{bold:true});
  [['fingerprint','Autenticación','Ana demuestra que es Ana: usuario y contraseña.'],['ticket','Sesión','Cada petición siguiente se asocia a Ana.'],['key-round','Autorización','Se revisa si Ana puede ver o cancelar 1043.']].forEach((r,i)=>{const y=3.38+i*.78;
   icon(s,r[0],5.2,y+.06,.44,C.navy);text(s,r[1],5.85,y,2.2,.56,17,C.navy,{bold:true});text(s,r[2],8.0,y,4.6,.56,15);});
  takeaway(s,'Autenticar responde quién es Ana; autorizar responde qué puede hacer Ana.');
  end(s,'Caso ficticio. Ambos pedidos comienzan en estado pendiente.',[ref('OWASP · autenticación',R.authn),ref('OWASP · autorización',R.authz)]);
 }
 // 33 · Contraseñas: la misma tabla filtrada, en texto plano y con hash.
 {
  const s=slide('Autenticación · contraseñas','La contraseña no se guarda: se guarda su hash');
  registry(s,{x:.72,y:1.98,title:'Tabla usuarios · texto plano',cols:[{h:'usuario',w:1.35},{h:'contraseña',w:3.8}],rows:[['ana','Ferre2026!'],['bruno','Martillo#7']],mark:0});
  registry(s,{x:6.7,y:1.98,title:'Tabla usuarios · hash de contraseña',cols:[{h:'usuario',w:1.35},{h:'hash_contraseña',w:4.55}],rows:[['ana','$argon2id$v=19$m=19456…'],['bruno','$argon2id$v=19$m=19456…']]});
  icon(s,'eye',.72,3.92,.36,C.red);text(s,'Si la tabla se filtra, las contraseñas se leen tal cual.',1.2,3.86,5.3,.5,15,C.red,{bold:true});
  icon(s,'shield-check',6.7,3.92,.36,C.success);text(s,'Si se filtra, la contraseña no aparece: habría que adivinarla, y cada intento es lento.',7.18,3.86,5.4,.52,15,C.navy,{bold:true});
  line(s,.72,4.52,12.6,4.52,C.border);
  icon(s,'hash',.72,4.66,.4,C.navy);text(s,'Hash',1.25,4.62,1.2,.32,17,C.navy,{bold:true});
  text(s,'Cálculo que no se puede revertir. Al iniciar sesión se calcula otra vez con lo escrito y se compara.',1.25,4.98,5.0,.66,14);
  icon(s,'refresh-cw',6.7,4.66,.4,C.navy);text(s,'Sal',7.23,4.62,1.2,.32,17,C.navy,{bold:true});
  text(s,'Valor aleatorio distinto para cada contraseña. La biblioteca lo crea y lo guarda dentro del hash.',7.23,4.98,5.35,.66,14);
  takeaway(s,'Se usa una biblioteca hecha para contraseñas (OWASP recomienda Argon2id), no un cálculo propio.');
  end(s,'Contraseñas y hash abreviados, ficticios. Argon2id es un algoritmo diseñado para almacenar contraseñas.',[ref('OWASP · almacenamiento de contraseñas',R.pwd)]);
 }
 // 34 · Inicio de sesión: el formulario puede traer campos que no se deben creer.
 {
  const s=slide('Autenticación · inicio de sesión','Iniciar sesión es verificar, no creer lo que llega');
  const b=browser(s,{x:.72,y:1.98,w:5.55,h:3.78,url:[{text:'ferreteria.example/ingresar'}]});
  [['Usuario','ana'],['Contraseña','••••••••••']].forEach((f,i)=>{const y=b.y+.05+i*.86;text(s,f[0],b.x+.2,y,2,.26,13,C.slate,{bold:true});round(s,b.x+.2,y+.3,b.w-.4,.44,C.white,{line:C.border,r:.04});text(s,f[1],b.x+.36,y+.36,b.w-.7,.32,16,C.navy,{fontFace:mono});});
  round(s,b.x+.2,b.y+1.8,b.w-.4,.5,C.paleRed,{line:C.red,dash:'dash',r:.04});
  text(s,'rol=admin',b.x+.36,b.y+1.87,1.5,.36,16,C.red,{fontFace:mono,bold:true});text(s,'campo agregado a la petición',b.x+2.0,b.y+1.89,b.w-2.3,.32,12.5,C.red,{bold:true,align:'right'});
  round(s,b.x+.2,b.y+2.48,1.9,.44,C.navy,{r:.06});text(s,'Ingresar',b.x+.3,b.y+2.52,1.7,.36,15,C.white,{bold:true,align:'center'});
  const rows:[string,string,string,string][]=[['check','Verifica las credenciales','Compara la contraseña escrita con el hash guardado.',C.success],['ban','Ignora lo que la petición declara','Un rol, un id o «ya inicié sesión» no prueban identidad.',C.red],['clock-alert','Limita los intentos','Tras varios fallos, espera o bloqueo temporal.',C.navy]];
  rows.forEach((r,i)=>{const y=2.0+i*1.12;icon(s,r[0],6.7,y+.05,.46,r[3]);text(s,r[1],7.35,y,5.25,.38,18,C.navy,{bold:true});text(s,r[2],7.35,y+.42,5.25,.5,15);});
  [0,1,2,3].forEach(i=>icon(s,'circle-x',7.35+i*.5,5.32,.34,C.red));
  s.addShape(e.SH.ellipse,{x:9.35,y:5.32,w:.34,h:.34,fill:{color:C.navy},line:{color:C.navy}});icon(s,'lock-keyhole',9.41,5.38,.22,C.white);text(s,'4 fallos → pausa',9.9,5.3,2.7,.38,14,C.slate,{bold:true});
  takeaway(s,'La identidad la decide el servidor al comprobar credenciales, no un campo del formulario.');
  end(s,'Formulario y campo rol ficticios. Limitar intentos frena las pruebas automatizadas de contraseñas.',[ref('OWASP · autenticación',R.authn),ref('OWASP · limitar intentos',R.throttle)]);
 }
 // 35 · Sesión: el navegador lleva una ficha; el significado vive en el servidor.
 {
  const s=slide('Sesión','Después de entrar, el navegador solo lleva un identificador');
  round(s,.72,2.0,4.4,2.5,C.white,{line:C.border});
  icon(s,'globe',.95,2.2,.44,C.navy);text(s,'Navegador de Ana',1.55,2.2,3.3,.44,18,C.navy,{bold:true});
  round(s,.95,2.95,3.95,1.25,C.warningSoft,{line:C.gold,r:.1});
  icon(s,'cookie',1.15,3.15,.42,C.navy);text(s,'COOKIE',1.72,3.16,2,.3,11,C.slate,{bold:true,charSpacing:1.4});
  text(s,'sesion=SESION_DE_ANA',1.15,3.65,3.6,.38,16,C.navy,{fontFace:mono,bold:true});
  arrow(s,5.25,3.3,6.35,3.3,C.navy);text(s,'en cada\npetición',5.2,2.72,1.2,.5,12,C.navy,{bold:true,align:'center'});
  registry(s,{x:6.55,y:2.0,title:'Registro de sesiones en el servidor',cols:[{h:'identificador',w:2.65},{h:'usuario',w:1.65},{h:'vence',w:1.75}],rows:[['SESION_DE_ANA','1 · Ana','10:30'],['SESION_DE_BRUNO','2 · Bruno','10:15']]});
  text(s,'El servidor busca el identificador recibido en su registro: de ahí sale que la petición es de Ana.',6.55,3.85,6.05,.62,15,C.navy,{bold:true});
  icon(s,'cookie',.72,4.8,.36,C.navy);text(s,'Cookie: dato que el servidor pide guardar al navegador; este lo reenvía solo en las siguientes peticiones a ese sitio.',1.2,4.74,11.4,.5,15);
  icon(s,'ticket',.72,5.32,.36,C.navy);text(s,'SESION_DE_ANA es un marcador. El identificador real es un valor aleatorio largo, imposible de adivinar.',1.2,5.29,11.4,.42,15);
  takeaway(s,'La identidad sale del registro del servidor, nunca de un dato que declare la petición.');
  end(s,'Registro y horas ficticios. Sesión mantenida en el servidor, identificada mediante cookie.',[ref('MDN · Set-Cookie',R.setcookie),ref('OWASP · sesiones',R.sess)]);
 }
 // 36 · Ciclo de vida: cuándo cambia el identificador y cuándo deja de valer.
 {
  const s=slide('Sesión · ciclo de vida','El identificador cambia al entrar y deja de valer al salir');
  line(s,1.6,3.06,11.2,3.06,C.border);
  const st=[['globe','Visita sin sesión','Puede existir un identificador anónimo.','id: A7f…',C.slate],['refresh-cw','Inicia sesión','Regenerar: nace uno nuevo y el anterior deja de valer.','id: Q9k…',C.red],['ticket','Usa la aplicación','Cada petición se reconoce por ese identificador.','id: Q9k…',C.navy],['log-out','Cierra sesión o vence','Invalidar en el servidor: el identificador ya no sirve.','id: ✕',C.red]];
  st.forEach((r,i)=>{const cx=1.6+i*3.2;
   icon(s,r[0],cx-.24,2.0,.48,r[4]);
   s.addShape(e.SH.ellipse,{x:cx-.25,y:2.81,w:.5,h:.5,fill:{color:r[4]},line:{color:r[4]}});text(s,String(i+1),cx-.19,2.87,.38,.38,16,C.white,{bold:true,align:'center'});
   text(s,r[1],cx-1.4,3.5,2.8,.38,18,C.navy,{bold:true,align:'center'});
   text(s,r[2],cx-1.4,3.92,2.8,.7,14,C.ink,{align:'center',valign:'top'});
   pill(s,r[3],cx-.85,4.7,1.7,r[4]===C.red?C.paleRed:C.softBlue,r[4]===C.slate?C.slate:r[4],13);});
  text(s,'Regenerar al entrar impide que alguien que conocía el identificador anterior quede dentro con la sesión de Ana. También se regenera al cambiar privilegios.',.72,5.25,11.9,.56,14.5,C.slate);
  takeaway(s,'Cerrar sesión debe terminarla en el servidor; borrar la cookie del navegador no basta.');
  end(s,'Identificadores abreviados y ficticios. Además se aplica un vencimiento por tiempo.',[ref('OWASP · ciclo de vida de la sesión',R.sess)]);
 }
 // 37 · Atributos de la cookie y lo que no cubren.
 {
  const s=slide('Sesión · reglas de la cookie','La cookie de sesión viaja con reglas');
  round(s,.72,1.98,11.88,.6,C.white,{line:C.border,r:.05});
  text(s,[{text:'Set-Cookie: ',options:{bold:true,color:C.navy}},{text:'sesion=SESION_DE_ANA; ',options:{color:C.ink}},{text:'Secure',options:{bold:true,color:C.red}},{text:'; ',options:{color:C.ink}},{text:'HttpOnly',options:{bold:true,color:C.red}},{text:'; ',options:{color:C.ink}},{text:'SameSite=Lax',options:{bold:true,color:C.red}}],.98,2.06,11.4,.44,19,C.ink,{fontFace:mono});
  text(s,'Set-Cookie es la cabecera de la respuesta con la que el servidor entrega la cookie y sus reglas.',.72,2.68,11.9,.32,14,C.slate);
  [['lock-keyhole','Secure','Solo viaja por HTTPS. Excepción de desarrollo: localhost.'],['eye-off','HttpOnly','El JavaScript de la página no puede leerla.'],['link-2','SameSite=Lax','Decide si viaja en peticiones que vienen de otro sitio. Strict es más restrictivo; Lax permite algunas navegaciones.']].forEach((r,i)=>{const x=.72+i*4.02;
   round(s,x,3.15,3.78,1.55,C.white,{line:C.border});rect(s,x,3.15,3.78,.08,C.red);
   icon(s,r[0],x+.22,3.38,.4,C.navy);text(s,r[1],x+.78,3.38,2.8,.4,18,C.navy,{bold:true,fontFace:mono});
   text(s,r[2],x+.22,3.88,3.38,.76,13.5,C.ink,{valign:'top'});});
  icon(s,'lock-keyhole',.72,4.9,.32,C.slate);text(s,'HTTPS = HTTP con TLS: protege el viaje, no decide permisos.',1.15,4.86,5.4,.42,14,C.navy,{bold:true});
  icon(s,'shield-alert',6.7,4.9,.32,C.red);text(s,'HttpOnly no impide que el navegador envíe la cookie: no reemplaza la protección CSRF.',7.13,4.84,5.47,.5,14,C.red,{bold:true});
  takeaway(s,'Los atributos se eligen según los flujos de la aplicación, no por su nombre.');
  end(s,'TLS: Transport Layer Security, seguridad de la capa de transporte.',[ref('MDN · atributos de Set-Cookie',R.setcookie),ref('MDN · TLS',R.tls),ref('OWASP · alcance de HttpOnly',R.httponly)]);
 }
 // 38 · IDOR visto desde el navegador de Ana.
 {
  const s=slide('IDOR · lo que ve Ana','Ana cambia un número y ve un pedido ajeno');
  const b=browser(s,{x:.72,y:1.98,w:6.2,h:3.78,url:[{text:'ferreteria.example/pedidos/'},{text:'1043',mark:true}],size:16});
  round(s,b.x+b.w-2.25,b.y,2.25,.4,C.softBlue,{r:.2});icon(s,'user-round',b.x+b.w-2.1,b.y+.08,.24,C.navy);text(s,'Sesión: Ana',b.x+b.w-1.78,b.y+.04,1.5,.32,13,C.navy,{bold:true});
  text(s,'Pedido 1043',b.x+.1,b.y+.55,4,.55,28,C.navy,{fontFace:F.display,bold:true});
  [['Cliente','Bruno · cliente 2',C.red],['Estado','pendiente',C.ink]].forEach((r,i)=>{const y=b.y+1.3+i*.52;text(s,r[0],b.x+.1,y,1.3,.36,15,C.slate,{bold:true});text(s,r[1],b.x+1.45,y,3.8,.36,16,r[2],{bold:true});});
  round(s,b.x+.1,b.y+2.5,b.w-.2,.42,C.paleRed,{r:.05});icon(s,'eye',b.x+.25,b.y+2.57,.28,C.red);text(s,'Ana está viendo datos de Bruno',b.x+.68,b.y+2.54,b.w-.9,.34,15,C.red,{bold:true});
  text(s,'IDOR · Insecure Direct Object Reference',7.3,1.98,5.3,.36,16,C.red,{bold:true});
  text(s,'Referencia directa insegura a un objeto.',7.3,2.36,5.3,.34,16,C.navy);
  [['package','Objeto','el pedido'],['hash','Referencia directa','el 1043 de la dirección']].forEach((r,i)=>{const y=2.95+i*.72;icon(s,r[0],7.3,y+.04,.42,C.navy);text(s,r[1],7.9,y,2.3,.5,16,C.navy,{bold:true});text(s,r[2],10.1,y,2.5,.5,15);});
  round(s,7.3,4.5,5.3,1.2,C.softBlue,{r:.06});
  text(s,'El fallo: el servidor entrega el pedido que se pide sin comprobar si Ana tiene permiso sobre él.',7.5,4.6,4.95,1.0,16,C.navy,{bold:true});
  takeaway(s,'Ana no cambió de cuenta: mantuvo su sesión y cambió el recurso que pide.');
  end(s,'Pantalla ficticia del caso; corresponde a la versión insegura del laboratorio.',[ref('OWASP · prevención de IDOR',R.idor),ref('MDN · IDOR',R.mdnIdor)]);
 }
 // 39 · La petición: qué cambió y qué no.
 {
  const s=slide('IDOR · lo que recibe el servidor','Misma sesión, otro pedido');
  httpMessage(s,{x:.72,y:1.98,w:6.35,title:'Petición propuesta',lines:['GET /pedidos/1043 HTTP/1.1','Host: ferreteria.example','Cookie: sesion=SESION_DE_ANA'],size:18,marks:{0:C.red,2:C.navy}});
  const ex:[string,string,string][]=[['GET','solicita el recurso; no cambia datos.',C.navy],['/pedidos/1043','el pedido solicitado: cambió.',C.red],['HTTP/1.1','versión del protocolo.',C.navy],['Host','servidor de destino.',C.navy],['Cookie','la sesión de Ana: no cambió.',C.navy]];
  ex.forEach((r,i)=>{const y=1.98+i*.4;text(s,r[0],7.45,y,1.95,.34,15,r[2],{fontFace:mono,bold:true});text(s,r[1],9.45,y,3.15,.34,14.5,r[2]===C.red?C.red:C.ink,{bold:r[2]===C.red});});
  const chain:[string,boolean][]=[['1043 en la ruta',false],['parámetro numero',false],['sesión → Ana',false],['¿1043 es de Ana?',true],['respuesta',false]];
  chain.forEach((r,i)=>{const x=.72+i*2.42;round(s,x,4.42,2.08,.78,r[1]?C.paleRed:C.white,{line:r[1]?C.red:C.border,dash:r[1]?'dash':undefined,lw:r[1]?1.5:1});text(s,r[0],x+.1,4.5,1.88,.62,15,r[1]?C.red:C.navy,{bold:true,align:'center'});if(i<4)arrow(s,x+2.1,4.81,x+2.4,4.81,C.navy);});
  text(s,'El paso marcado es el que decide si Ana recibe el pedido.',.72,5.36,11.9,.36,15,C.red,{bold:true});
  takeaway(s,'Antes de responder, el servidor tiene que preguntar si ese pedido es de Ana.');
  end(s,'SESION_DE_ANA es un marcador didáctico, no una credencial. Forma simplificada de la petición.',[ref('MDN · mensajes HTTP',R.messages),ref('MDN · Cookie',R.cookie)]);
 }
 // 40 · Códigos de respuesta del laboratorio.
 {
  const s=slide('Cómo se lee el resultado','Cuatro respuestas del servidor en este bloque');
  const rows:[number,string,string][]=[[200,'Operación exitosa','Ana consulta su pedido 1042.'],[401,'Falta una sesión válida','La petición no trae sesión, o la sesión ya no vale.'],[403,'Operación rechazada','La cancelación llega sin token, o con uno incorrecto.'],[404,'No encontrado','Ana pide 1043: para ella, ese pedido no existe.']];
  rows.forEach((r,i)=>{const y=2.0+i*.9;status(s,.72,y,r[0],undefined,1.25);text(s,r[1],2.05,y,3.4,.5,19,C.navy,{bold:true});text(s,r[2],5.4,y,3.3,.5,15);});
  round(s,9.0,2.0,3.6,3.55,C.softBlue,{r:.06});
  text(s,'¿Por qué 404 y no 403?',9.22,2.15,3.2,.7,16,C.navy,{bold:true});
  text(s,'404 no confirma que el pedido exista ni revela datos de Bruno.',9.22,2.92,3.2,.9,14.5);
  line(s,9.22,3.95,12.38,3.95,C.border);
  text(s,'Un 404 solo no prueba el control: también hay que ver que el pedido 1042 siga accesible para Ana.',9.22,4.05,3.2,1.35,14.5,C.navy);
  takeaway(s,'El código orienta; la prueba también revisa qué datos salieron y qué quedó guardado.');
  end(s,'Las funciones devuelven un objeto con codigo para representar la respuesta HTTP; no son capturas.',[ref('MDN · códigos de respuesta',R.status)]);
 }
 const cIns=['function consultarInseguro(idSesion, numero) {','  const sesion = resolverSesion(idSesion);','  if (!sesion) return { codigo: 401 };','  const pedido = db.prepare(',"    'SELECT * FROM pedido WHERE numero = ?'",'  ).get(numero);','  if (!pedido) return { codigo: 404 };','  return { codigo: 200, pedido };','}'].join('\n');
 const cSeg=['function consultarSeguro(idSesion, numero) {','  const sesion = resolverSesion(idSesion);','  if (!sesion) return { codigo: 401 };','  const pedido = db.prepare(',"    'SELECT * FROM pedido WHERE numero = ? AND cliente_id = ?'",'  ).get(numero, sesion.usuarioId);','  if (!pedido) return { codigo: 404 };','  return { codigo: 200, pedido };','}'].join('\n');
 // 41 · Código inseguro: tres preguntas, una sin respuesta en el código.
 {
  const s=slide('IDOR · código inseguro','Revisa la sesión y el número, pero no el dueño');
  codeBlock(s,{x:.72,y:1.98,w:8.75,code:cIns,lang:'javascript',title:'consultarInseguro · Node.js',size:16,focus:{5:C.red}});
  check(s,{x:9.72,y:1.98,w:2.88,icon:'ticket',title:'Sesión válida',where:'Línea 3',state:'pass'});
  check(s,{x:9.72,y:3.11,w:2.88,icon:'hash',title:'Pedido existe',where:'Línea 7',state:'pass'});
  check(s,{x:9.72,y:4.24,w:2.88,icon:'key-round',title:'Es de Ana',where:'En ninguna línea',state:'missing'});
  takeaway(s,'Parametrizada y con sesión, igual entrega el pedido de Bruno: la línea 5 solo filtra por número.');
  end(s,'resolverSesion busca el identificador en el registro del servidor y devuelve la sesión o null (sin sesión). get obtiene una fila o ninguna.',[ref('OWASP · IDOR',R.idor),ref('Node.js · SQLite',R.sqlite)]);
 }
 // 42 · Código corregido: cada ? recibe un valor y el segundo viene del servidor.
 {
  const s=slide('IDOR · código corregido','Buscar solo entre los pedidos de Ana');
  codeBlock(s,{x:.72,y:1.98,w:8.75,code:cSeg,lang:'javascript',title:'consultarSeguro · Node.js',size:16,focus:{5:C.success,6:C.success}});
  text(s,'CADA ? RECIBE UN VALOR',9.72,1.98,2.9,.3,11,C.slate,{bold:true,charSpacing:1});
  [['1.º ?','numero','1043, desde la dirección'],['2.º ?','sesion.usuarioId','1, desde el registro del servidor']].forEach((r,i)=>{const y=2.4+i*1.12;
   pill(s,r[0],9.72,y,.9,C.navy,C.white,13);text(s,r[1],10.72,y+.02,1.9,.38,13.5,C.navy,{fontFace:mono,bold:true});text(s,r[2],9.72,y+.5,2.9,.5,13.5);});
  check(s,{x:9.72,y:4.62,w:2.88,icon:'key-round',title:'Es de Ana',where:'Líneas 5 y 6',state:'pass'});
  takeaway(s,'1043 no está entre los pedidos de Ana: no se encuentra y la respuesta es 404.');
  end(s,'AND exige que se cumplan las dos condiciones. Un número difícil de adivinar ayuda, pero no reemplaza el permiso.',[ref('SQLite · expresiones',R.expr),ref('Node.js · parámetros',R.sqlite),ref('OWASP · IDOR',R.idor)]);
 }
 // 43 · CSRF: escenario con tres actores y la cookie viajando sola.
 {
  const s=slide('CSRF · el escenario','La sesión es válida, pero Ana no pidió la acción');
  text(s,'CSRF · Cross-Site Request Forgery · Falsificación de peticiones entre sitios',.72,1.94,11.9,.36,18,C.red,{bold:true});
  round(s,.72,2.6,3.5,2.15,C.paleRed,{line:C.red,r:.06});icon(s,'shield-alert',.95,2.8,.46,C.red);text(s,'otra-pagina.example',1.55,2.82,2.6,.4,14,C.red,{bold:true,fontFace:mono});
  text(s,'Ana la visita después. Un formulario oculto se envía solo.',.95,3.4,3.1,1.1,15,C.ink,{valign:'top'});
  round(s,4.92,2.6,3.5,2.15,C.white,{line:C.border,r:.06});icon(s,'globe',5.15,2.8,.46,C.navy);text(s,'Navegador de Ana',5.75,2.82,2.6,.4,16,C.navy,{bold:true});
  round(s,5.15,3.5,3.05,.95,C.warningSoft,{line:C.gold,r:.08});icon(s,'cookie',5.3,3.62,.3,C.navy);text(s,'sesion=SESION_DE_ANA',5.3,3.98,2.85,.34,13,C.navy,{fontFace:mono,bold:true});
  round(s,9.12,2.6,3.48,2.15,C.white,{line:C.border,r:.06});icon(s,'server',9.35,2.8,.46,C.navy);text(s,'ferreteria.example',9.95,2.82,2.6,.4,14,C.navy,{bold:true,fontFace:mono});
  text(s,'Recibe: cancelar el pedido 1042, con la sesión de Ana.',9.35,3.4,3.1,1.1,15,C.ink,{valign:'top'});
  arrow(s,4.25,3.68,4.88,3.68,C.red);text(s,'1',4.42,3.1,.3,.3,14,C.red,{bold:true,align:'center'});
  arrow(s,8.45,3.68,9.08,3.68,C.red);text(s,'2',8.62,3.1,.3,.3,14,C.red,{bold:true,align:'center'});
  text(s,'1  La página induce la petición.     2  El navegador la envía y adjunta la cookie de Ana.',.72,4.95,11.9,.34,15,C.navy,{bold:true});
  text(s,'No necesita la contraseña. Funciona si el navegador adjunta la cookie (según sus reglas) y la aplicación acepta la petición sin otra protección.',.72,5.3,11.9,.5,14);
  takeaway(s,'El pedido es de Ana y la sesión es suya: el permiso no distingue esta petición de una legítima.');
  end(s,'Escenario didáctico; no afirma que todo navegador adjunte siempre la cookie entre sitios.',[ref('MDN · CSRF',R.mdnCsrf),ref('OWASP · prevención de CSRF',R.csrf)]);
 }
 // 44 · Dos peticiones a la misma dirección: la diferencia está dentro.
 {
  const s=slide('CSRF · las dos peticiones','Misma dirección, distinta petición');
  const base=(o:string)=>['POST /pedidos/1042/cancelar HTTP/1.1','Host: ferreteria.example','Origin: '+o,'Cookie: sesion=SESION_DE_ANA','Content-Type: application/x-www-form-urlencoded',''];
  httpMessage(s,{x:.72,y:1.98,w:5.85,title:'Legítima · desde la ferretería',lines:[...base('https://ferreteria.example'),'csrfToken=TOKEN_DE_ANA'],size:12.5,marks:{2:C.navy,6:C.navy}});
  httpMessage(s,{x:6.75,y:1.98,w:5.85,title:'Inducida · desde otra página',lines:[...base('https://otra-pagina.example'),'§cuerpo vacío: no trae token'],size:12.5,marks:{2:C.red,6:C.red},accent:C.red});
  [['Origin','sitio desde donde sale la petición.'],['Content-Type','formato del cuerpo: campos de formulario.'],['Línea vacía','separa cabeceras y cuerpo.']].forEach((r,i)=>{const x=.72+i*4.02;text(s,r[0],x,4.8,1.45,.34,14,C.navy,{bold:true,fontFace:mono});text(s,r[1],x+1.5,4.76,2.3,.5,12.5);});
  text(s,'La barra de direcciones mostraría lo mismo en ambos casos: el cuerpo y las cookies no se ven ahí.',.72,5.42,11.9,.36,14.5,C.slate);
  takeaway(s,'La diferencia útil es el token: el servidor lo exige y la otra página no puede ponerlo.');
  end(s,'Formas propuestas con marcadores; no son peticiones capturadas. TOKEN_DE_ANA es distinto del identificador de sesión.',[ref('MDN · Origin',R.origin),ref('MDN · POST',R.post),ref('MDN · mensajes HTTP',R.messages)]);
 }
 const kIns=['function cancelarInseguro(idSesion, numero) {','  const consulta = consultarSeguro(idSesion, numero);','  if (consulta.codigo !== 200) return consulta;',"  db.prepare('UPDATE pedido SET estado = ? WHERE numero = ? AND cliente_id = ?')","    .run('cancelado', numero, consulta.pedido.cliente_id);","  return { codigo: 200, estado: 'cancelado' };",'}'].join('\n');
 const kSeg=['function cancelarSeguro(idSesion, numero, tokenRecibido) {','  const sesion = resolverSesion(idSesion);','  if (!sesion) return { codigo: 401 };',"  if (typeof tokenRecibido !== 'string' || tokenRecibido !== sesion.csrfToken) {",'    return { codigo: 403 };','  }','  return cancelarInseguro(idSesion, numero);','}'].join('\n');
 // 45 · Código inseguro de la cancelación: tiene permiso, le falta el token.
 {
  const s=slide('CSRF · código inseguro','Comprueba el permiso, pero no quién pidió la acción');
  const c=codeBlock(s,{x:.72,y:1.98,w:11.88,code:kIns,lang:'javascript',title:'cancelarInseguro · Node.js',size:15,focus:{2:C.success}});
  const y=c.bottom+.1;
  check(s,{x:.72,y,w:3.8,icon:'ticket',title:'Sesión válida',where:'Línea 2 · consultarSeguro',state:'pass'});
  check(s,{x:4.76,y,w:3.8,icon:'key-round',title:'El pedido es de Ana',where:'Línea 2 · consultarSeguro',state:'pass'});
  check(s,{x:8.8,y,w:3.8,icon:'shield-check',title:'La pidió Ana',where:'Sin token: en ninguna línea',state:'missing'});
  takeaway(s,'Con permiso y sin token, la petición inducida cancela el pedido de Ana.');
  end(s,'consultarSeguro es la función corregida de IDOR. UPDATE cambia la fila, SET asigna el estado y run ejecuta el cambio.',[ref('SQLite · UPDATE',R.update),ref('OWASP · prevención de CSRF',R.csrf)]);
 }
 // 46 · El token como recorrido de cuatro pasos.
 {
  const s=slide('CSRF · el token','Un secreto que solo tiene la página legítima');
  const st=[['server','El servidor lo genera','Valor aleatorio, guardado en la sesión de Ana.','TOKEN_DE_ANA'],['file-check','Lo pone en la página','Campo oculto de la página de la ferretería.','csrfToken'],['mouse-pointer-click','Vuelve al cancelar','Va de vuelta en el cuerpo.','csrfToken=…'],['shield-check','El servidor compara','Si falta o no coincide: 403 y nada cambia.','403']];
  st.forEach((r,i)=>{const x=.72+i*3.06;
   round(s,x,1.98,2.76,2.42,C.white,{line:C.border});
   s.addShape(e.SH.ellipse,{x:x+.2,y:2.16,w:.42,h:.42,fill:{color:C.navy},line:{color:C.navy}});text(s,String(i+1),x+.25,2.21,.32,.32,14,C.white,{bold:true,align:'center'});
   icon(s,r[0],x+2.08,2.14,.46,C.navy);
   text(s,r[1],x+.2,2.75,2.4,.42,16.5,C.navy,{bold:true});
   text(s,r[2],x+.2,3.2,2.4,.66,13.5,C.ink,{valign:'top'});
   pill(s,r[3],x+.2,3.86,2.36,C.softBlue,C.navy,12.5);
   if(i<3)arrow(s,x+2.78,3.19,x+3.04,3.19,C.navy);});
  round(s,.72,4.62,5.85,1.08,C.successSoft,{r:.06});icon(s,'check',.92,4.84,.38,C.success);
  text(s,'La ferretería tiene el token porque el servidor se lo entregó.',1.45,4.72,4.95,.88,15,C.navy,{bold:true});
  round(s,6.75,4.62,5.85,1.08,C.paleRed,{r:.06});icon(s,'ban',6.95,4.84,.38,C.red);
  text(s,'Otra página no puede leerlo: su petición llega sin él.',7.48,4.72,4.95,.88,15,C.red,{bold:true});
  takeaway(s,'Si el framework ya trae protección CSRF, se usa esa en vez de programarla desde cero.');
  end(s,'Patrón de token sincronizado: el valor se guarda en la sesión y se valida antes de cada cambio.',[ref('OWASP · token sincronizado',R.token)]);
 }
 // 47 · Código corregido de la cancelación.
 {
  const s=slide('CSRF · código corregido','Primero el token, después el permiso');
  const c=codeBlock(s,{x:.72,y:1.98,w:11.88,code:kSeg,lang:'javascript',title:'cancelarSeguro · Node.js',size:15.5,focus:{4:C.success,5:C.success,7:C.navy}});
  const y=c.bottom+.14;
  icon(s,'shield-check',.72,y+.04,.36,C.success);text(s,'Líneas 4–5: sin token, o distinto al de la sesión → 403.',1.2,y,5.4,.44,15,C.navy,{bold:true});
  icon(s,'key-round',6.75,y+.04,.36,C.navy);text(s,'Línea 7: cancelarInseguro sigue revisando que el pedido sea de Ana.',7.23,y,5.4,.44,15,C.navy,{bold:true});
  takeaway(s,'El token se suma al permiso: con su token correcto, Ana tampoco puede cancelar 1043.');
  end(s,'sesion.csrfToken es el token guardado; tokenRecibido, el que llega. typeof exige texto; || rechaza si se cumple cualquiera de las dos condiciones.',[ref('OWASP · token sincronizado',R.token),ref('OWASP · prevención de CSRF',R.csrf)]);
 }
 // 48 · Tres ideas que se confunden con la defensa.
 {
  const s=slide('CSRF · lo que no basta','Tres ideas que suelen confundirse',true);
  [['mouse-pointer-click','POST no basta','GET solo pide datos y nunca debe cancelar. POST puede cambiarlos, pero otra página también puede enviar un formulario POST.',C.navy],['cookie','SameSite complementa','Limita cuándo viaja la cookie entre sitios. Ayuda, pero no reemplaza al token.',C.navy],['bug','Un XSS rompe la defensa','Un script inyectado corre dentro de la ferretería y puede leer el token. Por eso sigue valiendo el bloque 2.',C.red]].forEach((r,i)=>{const x=.72+i*4.02;
   round(s,x,1.98,3.78,3.7,C.white,{line:C.border});rect(s,x,1.98,3.78,.09,r[3]===C.navy?C.softBlue:r[3]);
   s.addShape(e.SH.ellipse,{x:x+.28,y:2.32,w:.9,h:.9,fill:{color:r[3]===C.red?C.paleRed:C.softBlue},line:{color:r[3]===C.red?C.paleRed:C.softBlue}});icon(s,r[0],x+.5,2.54,.46,r[3]);
   text(s,r[1],x+.28,3.4,3.3,.46,20,r[3],{bold:true});
   text(s,r[2],x+.28,3.95,3.24,1.65,17,C.ink,{valign:'top'});});
  takeaway(s,'Cada capa cubre algo distinto: se combinan, no se reemplazan.',true);
  end(s,'Métodos HTTP: GET solicita una representación; POST envía datos para procesarlos.',[ref('MDN · GET',R.get),ref('MDN · POST',R.post),ref('OWASP · prevención de CSRF',R.csrf)],true);
 }
 // 49 · Salida del laboratorio, leída como bitácora: respuesta y estado.
 {
  const s=slide('Prueba ejecutada · Node.js 24.18.0','La prueba mira la respuesta y el estado guardado');
  text(s,'node ejemplos/bloque-03-permisos.cjs',.72,1.88,11.9,.3,15,C.slate,{fontFace:mono});
  const cols:[string,[string,number,string,boolean][]][]=[
   ['CONSULTAS Y SESIÓN',[['Pedido ajeno · inseguro',200,'entrega 1043 (Bruno)',true],['Pedido ajeno · protegido',404,'sin datos',false],['Pedido propio · protegido',200,'entrega 1042 (Ana)',false],['Sin sesión válida',401,'sin datos',false],['Tras invalidar la sesión',401,'sin datos',false]]],
   ['CANCELACIONES',[['Insegura · sin token',200,'cancelado',true],['Protegida · sin token',403,'pendiente',false],['Protegida · token incorrecto',403,'pendiente',false],['Token válido · pedido ajeno',404,'pendiente',false],['Legítima · protegida',200,'cancelado',false]]],
  ];
  cols.forEach(([h,rows],ci)=>{const x=.72+ci*6.03;text(s,h,x,2.3,5.8,.28,11.5,C.slate,{bold:true,charSpacing:1.4});
   rows.forEach((r,i)=>{const y=2.66+i*.6;round(s,x,y,5.82,.52,r[3]?C.paleRed:C.white,{line:r[3]?C.red:C.border,r:.04});
    text(s,r[0],x+.16,y+.08,2.85,.36,14,r[3]?C.red:C.navy,{bold:true});status(s,x+3.05,y+.09,r[1],undefined,.85);
    text(s,r[2],x+3.95,y+.08,1.8,.36,13,r[3]?C.red:C.ink,{bold:r[3]});});});
  takeaway(s,'Un rechazo correcto deja el pedido pendiente, y el uso legítimo sigue funcionando.');
  end(s,'Llamadas locales a funciones con SQLite en memoria; no publica rutas ni prueba cookies entre sitios.',[ref('OWASP · IDOR',R.idor),ref('OWASP · CSRF',R.csrf)]);
  s.addNotes('Salida literal:\nConsulta ajena insegura: {"codigo":200,"pedido":{"numero":1043,"cliente_id":2,"estado":"pendiente"}}\nConsulta ajena protegida: {"codigo":404}\nConsulta propia protegida: {"codigo":200,"pedido":{"numero":1042,"cliente_id":1,"estado":"pendiente"}}\nConsulta sin sesion valida: {"codigo":401}\nCancelacion insegura sin token: {"codigo":200,"estado":"cancelado"}\nCancelacion protegida sin token: {"codigo":403,"estado":"pendiente"}\nCancelacion protegida con token incorrecto: {"codigo":403,"estado":"pendiente"}\nToken valido sobre pedido ajeno: {"codigo":404,"estado":"pendiente"}\nCancelacion legitima protegida: {"codigo":200,"estado":"cancelado"}\nConsulta tras invalidar sesion: {"codigo":401}');
 }
 // 50/51 · Comprobación con tarjetas de igual geometría.
 const qs=[
  {label:'Identidad y permiso',ic:'key-round',q:'¿Por qué la primera consulta entrega el pedido de Bruno si la sesión de Ana es válida y la consulta está parametrizada?',hint:'Mira las condiciones del WHERE y compáralas con la regla del caso.',a:'Comprueba la sesión y el número, pero no que el pedido sea de Ana.',reveal:'Autenticar y parametrizar no deciden a qué pedido se accede.'},
  {label:'Petición inducida',ic:'shield-alert',q:'¿Por qué saber que 1042 es de Ana no basta para frenar un CSRF?',hint:'¿Con qué sesión llega la petición inducida y qué falta validar?',a:'La petición inducida llega con la sesión de Ana y sobre su pedido: falta validar el token.',reveal:'Identidad y permiso válidos no prueban que Ana pidió la acción.'},
  {label:'Controles combinados',ic:'shield-check',q:'¿Qué debe pasar si Ana envía su token válido para cancelar el pedido 1043?',hint:'Compara el token con la condición cliente_id y revisa la prueba.',a:'Se rechaza sin cambios: la prueba responde 404 y 1043 sigue pendiente.',reveal:'El token no concede permisos sobre pedidos ajenos.'},
 ];
 for(const answer of [false,true]){
  const s=slide('Bloque 3 · Comprobación',answer?'Lo que tenía que aparecer en tu respuesta':'Tres preguntas para comprobar el bloque');
  // Misma geometría que las comprobaciones de los bloques 1 y 2.
  if(answer)e.components.setBackground(s,C.white);
  qs.forEach((r,i)=>{const y=1.86+i*1.42;const color=[C.red,C.navy,C.titleFill][i];e.num(s,i+1,.76,y+.02,color);icon(s,r.ic,11.65,y+.28,.74,color);text(s,r.label,1.38,y,9.85,.27,15,color,{bold:true});text(s,answer?r.a:r.q,1.38,y+.3,9.85,.7,20,C.navy,{bold:answer});text(s,(answer?'LO QUE REVELA · ':'PISTA · ')+(answer?r.reveal:r.hint),1.38,y+1.06,10.99,.23,14,C.slate);if(i<2)line(s,1.38,y+1.36,12.37,y+1.36,C.border);});
  end(s,answer?'Después de la pausa: archivos, secretos y dependencias.':'Se responden con el código y la prueba del bloque.',[ref('OWASP · IDOR',R.idor),ref('OWASP · CSRF',R.csrf)]);
 }
};
