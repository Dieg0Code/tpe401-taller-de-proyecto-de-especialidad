/** Clase 17. Audiencia técnica. Intro + bloque 1; ampliación por bloques.
 * Regenerar: tools/slides-system/node_modules/.bin/tsx <este archivo>
 * Diagramas editables propios; no representan una prueba ejecutada.
 * La geometría de contención y las superposiciones de marca son intencionales.
 */
const fs = require('node:fs');
const path = require('node:path');
const PptxGenJS = require('../../../../../tools/slides-system/node_modules/pptxgenjs');
const { theme, components, utils } = require('../../../../../tools/slides-system/dist');
const { imageSizingCrop, imageSizingContain } = require('../../../../../tools/slides-system/vendor/pptxgenjs_helpers/image');
const { TOKENS:C, TYPOGRAPHY:F, applyAiepTheme } = theme;
const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE';
applyAiepTheme(pptx, {author:'Diego Obando', company:'AIEP Osorno', title:'Seguridad en aplicaciones web', subject:'Clase 17 · Seguridad en aplicaciones web'});
pptx.lang = 'es-CL';
const SH = pptx.ShapeType;
const A = path.join(__dirname,'assets');
const S = {
 php:'https://www.php.net/archive/2026.php#2026-10-21-5',
 node:'https://nodejs.org/en/blog/vulnerability/october-2026-security-releases#nodejs-brotli-decoder-out-of-bounds-write-permits-remote-code-execution-cve-2026-111497---high',
 phpIntro:'https://www.php.net/intro', nodeIntro:'https://nodejs.org/en/about',
 apache:'https://www.php.net/manual/en/install.unix.apache2.php',
 cve:'https://www.cve.org/About/Overview', owasp:'https://owasp.org/about',
 top:'https://top10.owasp.org/2025/es/', http:'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview',
 auth:'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
 input:'https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html',
 idor:'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html',
};
const BLOCKS=[
 {c:C.red,fg:C.white,ic:'search',t:'Localizar la confianza'},
 {c:C.gold,fg:C.navy,ic:'code-xml',t:'Datos e instrucciones'},
 {c:C.success,fg:C.white,ic:'key-round',t:'Identidad y permisos'},
 {c:C.titleFill,fg:C.white,ic:'shield-check',t:'Proteger y comprobar'},
];
/** Bloque activo según la lámina: -1 portada y encuadre, -2 pausa, 9 cierre. */
function activeBlock(n:number){return n<4?-1:n<15?0:n<31?1:n<52?2:n===52?-2:n<69?3:9;}
/** Riel de progreso al pie: el bloque actual en su color, los anteriores atenuados. */
function rail(s:any,n:number,dark:boolean){
 const act=activeBlock(n),w=1.98,gap=.08,y=6.42,h=.27;
 BLOCKS.forEach((b,i)=>{const x=.72+i*(w+gap);
  const on=act===i||act===9||act===-1;const done=(act>=0&&act<9&&i<act)||(act===-2&&i<3);
  const fill=on?b.c:done?(dark?C.titleFill:C.softBlue):(dark?C.navy:C.white);
  const edge=on?(dark&&b.c===C.titleFill?C.softBlue:b.c):done?fill:(dark?C.titleFill:C.border);
  rect(s,x,y,w,h,fill,edge);
  const fg=on?b.fg:dark?C.softBlue:C.navy;
  icon(s,b.ic,x+.08,y+.05,.17,fg);
  text(s,(i+1)+' · '+b.t,x+.32,y+.02,w-.4,h-.04,9.5,fg,{bold:on});});
}
function rect(s:any,x:number,y:number,w:number,h:number,fill=C.white,line=fill){s.addShape(SH.rect,{x,y,w,h,fill:{color:fill},line:{color:line,width:0.7}});}
function text(s:any,t:any,x:number,y:number,w:number,h:number,size=20,color=C.ink,opts:any={}){
 s.addText(t,{x,y,w,h,fontFace:F.body,fontSize:size,color,margin:0,breakLine:false,vertAnchor:'mid',paraSpaceAfterPt:0,...opts});
}
function icon(s:any,name:string,x:number,y:number,size=.42,color=C.navy){
 const svg=fs.readFileSync(path.join(A,'icons',name+'.svg'),'utf8').replace(/currentColor/g,'#'+color);
 s.addImage({data:'data:image/svg+xml;base64,'+Buffer.from(svg).toString('base64'),x,y,w:size,h:size});
}
function photo(s:any,name:string,x:number,y:number,w:number,h:number){const p=path.join(A,'fotos',name+'.jpg');s.addImage({path:p,...imageSizingCrop(p,x,y,w,h)});}
function line(s:any,x1:number,y1:number,x2:number,y2:number,color=C.guide,arrow=false){const reversed=x2<x1 || (x2===x1 && y2<y1);s.addShape(SH.line,{x:Math.min(x1,x2),y:Math.min(y1,y2),w:Math.abs(x2-x1),h:Math.abs(y2-y1),line:{color,width:1.6,...(arrow?(reversed?{beginArrowType:'triangle'}:{endArrowType:'triangle'}):{})}});}
function num(s:any,n:number,x:number,y:number,color=C.red){s.addShape(SH.ellipse,{x,y,w:.4,h:.4,fill:{color},line:{color}});text(s,String(n),x,y,.4,.4,16,C.white,{align:'center',bold:true});}
function end(s:any,label:string,refs:{label:string,url:string}[]=[],dark=false){
 const color=dark?C.softBlue:C.slate;
 if(label) text(s,label,.72,6.78,10.9,.35,10.5,color);
 // Full URLs stay in notes and linked visible citations, not in tiny printed strings.
 if(refs.length){
   let x=.72;
   for(const r of refs){const w=Math.min(5,r.label.length*.064+.3);text(s,r.label,x,7.13,w,.18,9.5,color,{hyperlink:{url:r.url}});x+=w+.18;}
 }
 if(pptx._slides.length>1&&pptx._slides.length!==52)rail(s,pptx._slides.length,dark);
 components.addSlideNumber(s,pptx,{x:11.8,y:6.95,w:.8,h:.35,fontSize:14,color});
 const p=path.join(A,dark?'logo-aiep-dark.png':'logo-aiep.svg');
 s.addImage({path:p,...imageSizingContain(p,10.82,.34,1.78,.56)});
 s.addNotes(['Audiencia: estudiantes de Programación y Análisis de Sistemas.','Fuente conceptual: README de la clase 17.',...refs.map(r=>r.label+': '+r.url),'Fotografías y licencias: source/SOURCES.md. Se distingue el escenario ficticio de las pruebas ejecutadas en cada lámina.']);
}
function slide(label:string,title:string,dark=false,block=0){const s=pptx.addSlide();components.setBackground(s,dark?C.navy:C.paper);components.addTopRule(s,SH,C.red);text(s,label.toUpperCase(),.72,.44,9.8,.24,11,block?C.gold:dark?C.softBlue:C.red,{bold:true,charSpacing:1.8});
 if(block){const b=BLOCKS[block-1];s.addShape(SH.ellipse,{x:.72,y:.9,w:.9,h:.9,fill:{color:b.c},line:{color:b.c===C.titleFill?C.softBlue:b.c,width:2}});text(s,String(block),.72,.9,.9,.9,30,b.fg,{fontFace:F.display,bold:true,align:'center'});}
 text(s,title,block?1.86:.72,.96,block?10.7:11.85,.78,31,dark?C.white:C.navy,{fontFace:F.display,bold:true});return s;}
function takeaway(s:any,t:string,dark=false){rect(s,.72,5.9,.08,.42,C.red);text(s,t,.98,5.92,11.62,.38,16.5,dark?C.white:C.navy,{bold:true});}

// 01 · Portada: fotografía de programación + declaración del recorrido.
{
 const s=pptx.addSlide();components.setBackground(s,C.navy);
 photo(s,'codigo-portatil',6.95,0,6.383,7.5);
 rect(s,0,0,7.05,7.5,C.navy);components.addTopRule(s,SH,C.red);
 text(s,'CLASE 17 · MIÉRCOLES 11 DE NOVIEMBRE DE 2026',.72,.65,6,.35,11,C.softBlue,{bold:true,charSpacing:1});
 text(s,'Seguridad en\naplicaciones\nweb',.72,1.43,6.2,2.65,47,C.white,{fontFace:F.display,bold:true});
 text(s,'Cómo aparece un fallo, por qué ocurre\ny cómo comprobar su protección.',.76,4.37,5.95,.82,22,C.white);
 icon(s,'search',.76,5.53,.36,C.white);text(s,'Observar',1.25,5.54,1.6,.32,16,C.white);
 icon(s,'shield-check',3.06,5.53,.36,C.white);text(s,'Proteger',3.55,5.54,1.6,.32,16,C.white);
 text(s,'Diego Obando · AIEP Osorno\n08:30–10:50 · Incluye pausa de 10 minutos',.76,6.2,5.9,.64,14,C.softBlue);
 // Marca sobre un campo navy; el rectángulo es parte de la composición, no una placa blanca.
 rect(s,10.56,.25,2.35,1.03,C.navy);
 end(s,'',[],true);
}
// 02 · Mapa completo y objetivo verificable.
{
 const s=slide('El recorrido de hoy','De detectar el fallo a comprobar la protección');
 const rows=[['08:30–08:50','search','Localizar\nla confianza','Entradas y componentes.'],['08:50–09:25','code-xml','Separar datos\ne instrucciones','Búsquedas y comentarios.'],['09:25–10:00','key-round','Identidad\ny permisos','Usuarios, pedidos y acciones.'],['10:10–10:45','shield-check','Proteger\ny comprobar','Archivos, secretos y pruebas.']];
 rows.forEach((r,i)=>{const x=.76+i*3.08;text(s,r[0],x,2.03,2.7,.3,16,C.slate,{bold:true});const b=BLOCKS[i];s.addShape(SH.ellipse,{x:x+.45,y:2.55,w:1.4,h:1.4,fill:{color:b.c},line:{color:b.c}});icon(s,r[1],x+.8,2.9,.7,b.fg);if(i<3)line(s,x+1.93,3.28,x+2.91,3.28,C.slate,true);s.addShape(SH.ellipse,{x,y:4.15,w:.4,h:.4,fill:{color:b.c},line:{color:b.c}});text(s,String(i+1),x,4.15,.4,.4,16,b.fg,{align:'center',bold:true});text(s,r[2],x+.55,4.04,2.22,.8,21,C.navy,{bold:true});text(s,r[3],x,5.03,2.85,.29,14);});
 icon(s,'coffee',.76,5.44,.32,C.slate);text(s,'Pausa 10:00–10:10',1.18,5.44,3,.32,14.5,C.slate,{bold:true});
 icon(s,'clipboard-check',4.0,5.44,.32,C.slate);text(s,'Cierre 10:45–10:50',4.42,5.44,3,.32,14.5,C.slate,{bold:true});
 takeaway(s,'Meta: explicar un abuso, aplicar un control y probar el abuso y el uso legítimo.');
 end(s,'Organización de la sesión y objetivos de aprendizaje de la clase 17.');
}
// 03 · Contexto conductor y datos literales definidos antes de usarlos.
{
 const s=slide('Un mismo caso para seguir los datos','Una ferretería de Osorno pasa del cuaderno a la web');
 photo(s,'ferreteria',.72,1.98,4.15,3.66);
 text(s,'Caso ficticio: pedidos por WhatsApp\ny registro en un cuaderno.',.82,5.05,3.9,.59,16,C.white,{fill:{color:C.navy},margin:.06});
 const items=[['search','Buscar productos'],['users','Consultar pedidos'],['code-xml','Registrar comentarios'],['file-up','Adjuntar comprobantes']];
 items.forEach((r,i)=>{const x=5.25+(i%2)*3.7,y=2.03+Math.floor(i/2)*.78;icon(s,r[0],x,y);text(s,r[1],x+.56,y,3.05,.46,18,C.navy,{bold:true});});
 rect(s,5.25,3.93,7.37,1.66,C.white);
 text(s,'REGLA DE ACCESO DEL EJEMPLO',5.48,4.12,6.9,.24,12,C.red,{bold:true});
 text(s,'Cada cliente puede consultar sus propios pedidos.',5.48,4.5,6.8,.4,21,C.navy,{bold:true});
 text(s,'Ana → pedido 1042      Bruno → pedido 1043',5.48,5.06,6.8,.3,17);
 takeaway(s,'Que la aplicación funcione para Ana también exige proteger los datos de Bruno.');
 end(s,'Nombres, números y reglas ficticios: escenario didáctico, no evidencia de un incidente.');
}
// 04 · Apertura de bloque, el contraste entorno / decisiones propias.
{
 const s=slide('Bloque 1 · 08:30–08:50','Cómo se vuelve vulnerable una aplicación',true,1);
 photo(s,'servidores',8.11,1.96,4.51,3.65);
 text(s,'¿Qué acepta la aplicación\ny dónde comprueba\nque puede aceptarlo?',.76,2.14,6.95,1.92,32,C.white,{bold:true,fontFace:F.display});
 text(s,'El recorrido comienza en los componentes\ny continúa en las decisiones del servidor.',.76,4.48,6.8,.83,21,C.softBlue);
 takeaway(s,'Dos frentes de revisión: mantener el entorno y comprobar cada petición.',true);
 end(s,'Fundamento: avisos de PHP y Node.js; verificación de permisos en cada petición.',[{label:'PHP · aviso de seguridad',url:S.php},{label:'Node.js · aviso de seguridad',url:S.node},{label:'OWASP · autorización',url:S.auth}],true);
}
// 05 · Entorno: contención explica qué ejecuta a qué.
{
 const s=slide('Antes de leer las noticias','El código del equipo necesita otros componentes');
 photo(s,'revision-equipo',.76,2.02,5.8,3.62);
 rect(s,1.04,3.88,5.23,1.48,C.navy);icon(s,'code-xml',1.3,4.1,.8,C.white);text(s,'Código del equipo',2.37,4.1,3.65,.42,23,C.white,{bold:true});text(s,'Se ejecuta en PHP o Node.js.',2.37,4.7,3.65,.35,17,C.white);
 text(s,'PHP',7.12,2.03,5.4,.43,25,C.red,{bold:true});text(s,'Lenguaje de programación para web.',7.12,2.61,5.45,.55,20);
 text(s,'PHP: Hypertext Preprocessor\n«PHP: preprocesador de hipertexto».\nEs recursivo: el nombre incluye la propia sigla.',7.12,3.2,5.45,1.03,16);
 text(s,'Node.js',7.12,4.48,5.4,.43,25,C.navy,{bold:true});text(s,'Entorno que ejecuta JavaScript\ny permite construir aplicaciones de red.',7.12,5,5.45,.64,19);
 takeaway(s,'Un fallo en el componente que ejecuta la aplicación también puede afectarla.');
 end(s,'Esquema simplificado: PHP y Node.js se presentan como alternativas para el ejemplo.',[{label:'PHP · introducción',url:S.phpIntro},{label:'Node.js · acerca del proyecto',url:S.nodeIntro}]);
}
// 06 · Siglas, diferenciando efecto de identificador.
{
 const s=slide('Cómo leer un aviso de seguridad','El efecto del fallo y el identificador que permite buscarlo');
 text(s,'RCE',.76,2.01,3.4,1.07,62,C.red,{fontFace:F.display,bold:true});
 text(s,'Remote Code Execution',.76,3.14,5.6,.39,22,C.navy,{bold:true});
 text(s,'Ejecución remota de código',.76,3.68,5.6,.4,22,C.navy,{bold:true});
 icon(s,'globe',.93,4.31,.8,C.red);line(s,1.98,4.72,3.42,4.72,C.red,true);icon(s,'terminal',3.69,4.31,.8,C.navy);
 text(s,'Atacante remoto',.76,5.23,2.35,.32,16,C.red,{bold:true});text(s,'Código en el sistema',3.27,5.23,2.95,.32,16,C.navy,{bold:true});
 line(s,6.46,2.08,6.46,5.58,C.border);
 text(s,'CVE',7.02,2.01,4.9,1.07,62,C.navy,{fontFace:F.display,bold:true});
 text(s,'Common Vulnerabilities and Exposures',7.02,3.14,5.6,.39,19,C.navy,{bold:true});
 text(s,'Vulnerabilidades y exposiciones comunes',7.02,3.68,5.6,.4,19,C.navy,{bold:true});
 text(s,'Programa que identifica y cataloga fallos públicos.',7.02,4.08,5.6,.22,13,C.slate);
 icon(s,'search',7.02,4.4,.78);rect(s,8.12,4.31,4.5,.65,C.white);text(s,'CVE-2026-111497',8.31,4.43,4.1,.4,22,C.navy,{bold:true,fontFace:F.mono});
 text(s,'Identificador → registro de un fallo público.',7.02,5.19,5.6,.35,17,C.navy);
 takeaway(s,'Un aviso describe un fallo y su posible impacto; no demuestra un compromiso de cada instalación.');
 end(s,'Definiciones y alcance de los avisos; traducción del original en inglés.',[{label:'CVE · descripción del programa',url:S.cve},{label:'PHP · aviso',url:S.php},{label:'Node.js · aviso',url:S.node}]);
}
// 07 · Aviso PHP; paráfrasis en español y cadena causal propia.
{
 const s=slide('Aviso oficial · 21 de octubre de 2026','PHP2Shell: antes del código de la aplicación');
 text(s,'Dos registros: CVE-2026-109618 y CVE-2026-109619',.76,1.94,11.85,.38,20,C.red,{bold:true});
 const steps=[['globe','Petición del atacante','Sin iniciar sesión.'],['bug','PHP vulnerable','Apache con mod_php.'],['code-xml','Código propio','El fallo puede activarse antes.']];
 steps.forEach((r,i)=>{const x=.76+i*4.17;const color=i===1?C.red:C.navy;icon(s,r[0],x+.79,2.78,1.35,color);text(s,r[1],x,4.38,3.8,.43,23,color,{bold:true,align:'center'});text(s,r[2],x,4.98,3.8,.4,17,C.ink,{align:'center'});if(i<2)line(s,x+2.45,3.46,x+4.46,3.46,i===0?C.red:C.slate,true);});
 text(s,'Apache = servidor web  ·  mod_php = módulo que integra PHP en Apache',.76,5.5,11.8,.27,15,C.slate,{align:'center'});
 takeaway(s,'Revisar la versión y el paquete de PHP que reciben las peticiones; aplicar la actualización del proveedor.');
 end(s,'En mod_php, el aviso documenta una explotación anterior al código de la aplicación. Traducción del original en inglés.',[{label:'PHP · aviso del 21/10/2026',url:S.php},{label:'PHP · módulo de Apache',url:S.apache}]);
 s.addNotes('No se afirma explotación en una aplicación real de los estudiantes. PHP2Shell es la etiqueta del caso; los identificadores y condiciones proceden del aviso oficial.');
}
// 08 · Node; la condición de exposición forma parte de la explicación.
{
 const s=slide('Aviso oficial · 21 de octubre de 2026','Node2Shell: el riesgo al descomprimir datos');
 text(s,'CVE-2026-111497 · Fallo en el decodificador Brotli incluido en Node.js',.76,1.96,11.85,.38,20,C.red,{bold:true});
 icon(s,'package',.99,2.8,1.15);text(s,'Datos Brotli\nmalformados',2.45,2.89,3.1,.87,24,C.navy,{bold:true});line(s,5.7,3.36,6.49,3.36,C.red,true);
 text(s,'MEMORIA RESERVADA',6.83,2.78,2.6,.28,12,C.navy,{bold:true,charSpacing:1});
 text(s,'MÁS ALLÁ',9.5,2.78,1.4,.28,12,C.red,{bold:true,charSpacing:1});
 for(let j=0;j<4;j++)rect(s,6.83+j*.64,3.2,.54,.72,C.navy);
 line(s,9.38,3.06,9.38,4.06,C.red);
 for(let j=0;j<2;j++)rect(s,9.5+j*.64,3.2,.54,.72,C.red);
 icon(s,'bug',10.98,3.24,.64,C.red);
 text(s,'Escritura fuera del límite',6.83,4.22,5.6,.38,21,C.red,{bold:true});
 text(s,'El programa aparta un espacio de memoria para\nlos datos recuperados; el fallo escribe más allá.',6.83,4.62,5.75,.56,14,C.slate);
 text(s,'Brotli es un formato de compresión.\nSu decodificador recupera los datos.',.76,4.21,5.55,.82,18);
 [['circle-x','Se detiene la aplicación'],['eye','Se leen datos de memoria'],['terminal','Se ejecuta código ajeno']].forEach((r,i)=>{const x=.76+i*4.17;icon(s,r[0],x,5.26,.37,C.red);text(s,r[1],x+.55,5.27,3.25,.31,17,C.navy,{bold:true});});
 takeaway(s,'Revisar versión y exposición: ¿la aplicación descomprime datos controlados por terceros?');
 end(s,'Condición del aviso: descompresión mediante node:zlib, módulo integrado de Node.js. Traducción del original en inglés.',[{label:'Node.js · aviso del 21/10/2026, Brotli',url:S.node}]);
}
// 09 · Marco OWASP y categorías seleccionadas (no ranking propio).
{
 const s=slide('Un marco para ordenar la revisión','OWASP Top 10:2025: un mapa de riesgos');
 text(s,'OWASP',.76,1.97,3.7,.7,42,C.red,{bold:true,fontFace:F.display});
 text(s,'Open Worldwide\nApplication Security Project',.76,2.91,3.65,.75,20,C.navy,{bold:true});
 text(s,'Proyecto abierto mundial\nde seguridad de aplicaciones.',.76,3.86,3.65,.76,19);
 icon(s,'shield-check',.76,4.92,.65,C.red);text(s,'Fundación sin fines de lucro.\nPublica recursos de seguridad.',1.65,4.96,2.9,.61,15);
 text(s,'CATEGORÍAS QUE APARECEN HOY',5.1,2.0,5,.28,12,C.slate,{bold:true,charSpacing:1.2});
 text(s,'BLOQUE',11.2,2.0,1.4,.28,12,C.slate,{bold:true,charSpacing:1.2,align:'center'});
 const cats=[['package','Cadena de suministro','Qué componentes incorpora.','Bloques 1 y 4'],['code-xml','Inyección','Un dato se vuelve instrucción.','Bloque 2'],['user-round','Autenticación','Cómo se verifica quién es.','Bloque 3'],['lock-keyhole','Control de acceso','Quién ve o modifica qué.','Bloques 3 y 4'],['server','Configuración','Cómo se expone el sistema.','Bloque 4']];
 cats.forEach((r,i)=>{const y=2.42+i*.68;
  if(i>0)line(s,5.1,y-.08,12.6,y-.08,C.border);
  icon(s,r[0],5.1,y+.08,.42,C.navy);
  text(s,r[1],5.72,y+.06,2.6,.4,17,C.navy,{bold:true});
  text(s,r[2],8.35,y+.08,2.75,.36,14,C.ink);
  const ns=(r[3].match(/\d/g)||[]).map(Number);
  ns.forEach((n,k)=>{const b=BLOCKS[n-1];const cx=11.9-(ns.length-1)*.23+k*.46;
   s.addShape(SH.ellipse,{x:cx-.19,y:y+.07,w:.38,h:.38,fill:{color:b.c},line:{color:b.c}});
   text(s,String(n),cx-.19,y+.07,.38,.38,13,b.fg,{bold:true,align:'center'});});});
 takeaway(s,'Estas categorías orientan la revisión; una lista completada no certifica la seguridad.');
 end(s,'Selección de categorías presentes en el Top 10: no es una clasificación de ataques observados en esta clase.',[{label:'OWASP · acerca de la fundación',url:S.owasp},{label:'OWASP Top 10:2025 · español',url:S.top}]);
}
// 10 · Flujo con petición y respuesta en carriles externos al contenido.
{
 const s=slide('Sigue el dato','Del navegador al pedido: quién comprueba el permiso');
 text(s,'HTTP · Hypertext Transfer Protocol · Protocolo de transferencia de hipertexto',.76,1.94,11.8,.36,19,C.navy,{bold:true});
 text(s,'El cliente envía una petición. El servidor devuelve una respuesta.\nHTTP establece las reglas de ese intercambio.',.76,2.44,11.8,.61,18);
 const xs=[.76,4.93,9.1],ws=[3.45,3.45,3.45];
 [['globe','Navegador de Ana','Cliente: inicia la petición.'],['server','Servidor','Comprueba identidad\ny permiso sobre el pedido.'],['database','Base de datos','Guarda los pedidos\ny devuelve datos al servidor.']].forEach((r,i)=>{rect(s,xs[i],3.38,ws[i],1.74,i===1?C.navy:C.white);icon(s,r[0],xs[i]+.2,3.57,.4,i===1?C.white:C.navy);text(s,r[1],xs[i]+.76,3.56,2.5,.36,21,i===1?C.white:C.navy,{bold:true});text(s,r[2],xs[i]+.2,4.2,3.05,.65,17,i===1?C.white:C.ink);});
 line(s,4.27,3.77,4.84,3.77,C.red,true);line(s,8.46,3.77,9.02,3.77,C.red,true);
 text(s,'Solicita el pedido 1042',.76,3.1,3.45,.25,13,C.red,{bold:true});text(s,'Consulta autorizada',9.1,3.1,3.45,.25,13,C.red,{bold:true});
 line(s,9.02,4.78,8.46,4.78,C.navy,true);line(s,4.84,4.78,4.27,4.78,C.navy,true);
 text(s,'De vuelta: la base entrega datos al servidor; el servidor construye la respuesta para Ana.',.76,5.4,11.8,.31,17,C.navy,{align:'center'});
 takeaway(s,'El navegador solicita un recurso; el servidor decide si esa persona puede recibirlo.');
 end(s,'Arquitectura propuesta para el caso ficticio; no representa una captura ni una petición ejecutada.',[{label:'Documentación web · intercambio HTTP',url:S.http},{label:'OWASP · autorización en cada petición',url:S.auth}]);
}
// 11 · El cambio visible en la ruta no equivale a un permiso.
{
 const s=slide('Un cambio pequeño en la petición','Un número válido no concede acceso al pedido',true);
 text(s,'Ana mantiene su identidad; cambia únicamente el número que solicita.',.76,1.96,11.85,.42,22,C.white);
 icon(s,'user-round',.96,3.05,1.1,C.white);text(s,'Ana',.76,4.4,1.5,.4,22,C.white,{bold:true,align:'center'});line(s,2.13,3.63,2.36,3.63,C.softBlue);line(s,2.36,3.23,2.36,4.84,C.softBlue);
 text(s,'MISMA PERSONA',.76,5.02,1.6,.25,11,C.softBlue,{bold:true,align:'center'});
 // Fuera de las fichas blancas, 1042 va en verde (su pedido) y 1043 en rojo (ajeno).
 const data=[{y:2.75,id:'1042',owner:'Ana',label:'SU PEDIDO',ink:C.navy,color:C.success,mark:'check'},{y:4.36,id:'1043',owner:'Bruno',label:'OTRO CLIENTE',ink:C.red,color:C.red,mark:'lock-keyhole'}];
 data.forEach(d=>{line(s,2.45,d.y+.48,3.18,d.y+.48,d.color,true);rect(s,3.35,d.y,4.38,.94,C.white);text(s,'/pedidos/'+d.id,3.58,d.y+.19,3.9,.53,27,d.ink,{fontFace:F.mono,bold:true});line(s,7.91,d.y+.48,8.43,d.y+.48,d.color,true);icon(s,d.mark,8.68,d.y+.09,.7,d.color);icon(s,'folder-lock',9.85,d.y+.08,.71,d.color);text(s,d.owner,10.82,d.y+.14,1.77,.4,22,d.color,{bold:true});text(s,d.label,9.85,d.y+.99,2.7,.26,12,d.color,{bold:true});});
 text(s,'El servidor comprueba el permiso sobre cada pedido.',3.35,3.89,6.31,.3,16,C.white,{bold:true});
 takeaway(s,'Validar: ¿el dato cumple las reglas?   Autorizar: ¿Ana puede consultar este recurso?',true);
 end(s,'Ejemplo de diseño: /pedidos/ identifica la colección y 1042 o 1043 identifica un pedido. No son resultados medidos.',[{label:'OWASP · referencias directas a objetos',url:S.idor},{label:'OWASP · autorización',url:S.auth}],true);
}
// 12 · Campos manipulados conectados a los controles del servidor.
{
 const s=slide('El cliente puede enviar otra entrada','El formulario ayuda; el servidor aplica las reglas');
 icon(s,'globe',.76,1.99,.55);text(s,'ENTRADAS QUE EL CLIENTE PUEDE CAMBIAR',1.5,2.1,4.9,.25,12,C.slate,{bold:true});
 icon(s,'shield-check',7.07,1.99,.55);text(s,'CONTROLES EN EL SERVIDOR',7.85,2.1,4.7,.25,12,C.navy,{bold:true});
 line(s,6.55,2.65,6.55,5.2,C.red);
 const rows=[['Pedido','1043','lock-keyhole','Permiso','Ana no puede consultar el pedido de Bruno.'],['Cantidad','−2','check','Tipo y rango','En este caso: unidades enteras mayores que cero.'],['Precio','1','database','Fuente autorizada','El precio se obtiene desde el catálogo.']];
 rows.forEach((r,i)=>{const y=2.78+i*.84;text(s,r[0],.76,y+.15,1.65,.35,20,C.navy,{bold:true});rect(s,2.58,y,2.56,.65,C.white,C.border);text(s,r[1],2.82,y+.09,2.07,.46,26,C.red,{fontFace:F.mono,bold:true});line(s,5.36,y+.33,6.95,y+.33,C.red,true);icon(s,r[2],7.17,y+.08,.49,C.navy);text(s,r[3],7.93,y+.02,4.63,.34,20,C.navy,{bold:true});text(s,r[4],7.93,y+.42,4.63,.44,15);});
 text(s,'La validación del navegador puede eludirse; ocultar un campo tampoco protege su valor.',.76,5.34,4.6,.48,15);
 takeaway(s,'Los controles del servidor deben cubrir el formato, las reglas del negocio y los permisos.');
 end(s,'Reglas didácticas: cantidad en unidades enteras mayores que cero; precio 1 es un valor manipulado, en unidades monetarias.',[{label:'OWASP · validación de entradas',url:S.input},{label:'OWASP · autorización',url:S.auth}]);
}
// 13 · Tres preguntas y pistas; par con geometría equivalente en 14.
const qRows=[
 {label:'Componentes',q:'¿Por qué revisar solo el código del equipo no basta ante el aviso de PHP?',hint:'Observa en qué momento puede activarse el fallo descrito para mod_php.',a:'El fallo puede estar en PHP y activarse antes del código propio; hay que revisar el componente y su actualización.',reveal:'Revisar el código y mantener el entorno atiende problemas distintos.'},
 {label:'Permisos',q:'Si el pedido 1043 existe, ¿qué falta comprobar antes de mostrárselo a Ana?',hint:'Distingue localizar el pedido de decidir quién puede verlo.',a:'Comprobar si Ana está autorizada para consultar ese pedido; en la regla del caso, no lo está.',reveal:'Un identificador válido no concede acceso.'},
 {label:'Cliente y servidor',q:'¿Por qué bloquear cantidades negativas en el formulario no basta?',hint:'Identifica dónde se ejecuta la validación y si el servidor puede recibir otra entrada.',a:'La validación del cliente puede eludirse; el servidor debe aplicar la regla a la cantidad recibida.',reveal:'La comodidad del formulario no demuestra que la petición sea aceptable.'},
];
for(const answer of [false,true]){
 const s=slide('Bloque 1 · Comprobación',answer?'Lo que tenía que aparecer en tu respuesta':'Tres preguntas para comprobar el bloque');
 if(answer)components.setBackground(s,C.white);
 qRows.forEach((r,i)=>{const y=1.86+i*1.42;const color=[C.red,C.navy,C.titleFill][i];num(s,i+1,.76,y+.02,color);icon(s,['bug','folder-lock','shield-check'][i],11.65,y+.28,.74,color);text(s,r.label,1.38,y,9.85,.27,15,color,{bold:true});text(s,answer?r.a:r.q,1.38,y+.3,9.85,.7,20,C.navy,{bold:answer});text(s,(answer?'LO QUE REVELA · ':'PISTA · ')+(answer?r.reveal:r.hint),1.38,y+1.06,10.99,.23,14,C.slate);if(i<2)line(s,1.38,y+1.36,12.37,y+1.36,C.border);});
 end(s,answer?'Siguiente: seguir una entrada hasta la instrucción que la utiliza.':'Las tres preguntas se responden con las explicaciones del bloque.',[{label:'PHP · aviso',url:S.php},{label:'OWASP · autorización',url:S.auth},{label:'OWASP · validación de entradas',url:S.input}]);
}

require('./bloque-02')({pptx,SH,C,F,A,S,components,utils,slide,text,rect,icon,photo,line,num,end,takeaway});
require('./bloque-03')({pptx,SH,C,F,A,S,components,utils,slide,text,rect,icon,photo,line,num,end,takeaway});
require('./bloque-04')({pptx,SH,C,F,A,S,components,utils,slide,text,rect,icon,photo,line,num,end,takeaway});

// Se comprueban todos los límites. Para solapes se excluyen únicamente las figuras
// de los círculos numerados (su texto debe compartir caja por norma AIEP) y las
// tres capas de fondo de portada. Sus textos y todos los demás objetos se comprueban.
const { warnIfSlideElementsOutOfBounds }=require('../../../../../tools/slides-system/vendor/pptxgenjs_helpers/layout');
for(const [i,s] of pptx._slides.entries()){
 warnIfSlideElementsOutOfBounds(s,pptx);
 const checked=Object.create(s);
 checked._slideObjects=s._slideObjects.filter((o:any,j:number)=>{
   if(i===0 && [0,1,2].includes(j))return false;
   const p=o.options||{};
   return !(o.shape===SH.ellipse && Math.abs(p.w-.4)<.001 && Math.abs(p.h-.4)<.001);
 });
 utils.validateSlide(checked,pptx);
}
const out=path.join(__dirname,'..','Clase-17-Seguridad-en-Aplicaciones-Web.pptx');
// pptxgenjs 4.0.1 repite <a:pPr> antes de cada tramo de un párrafo con varios tramos
// (texto con colores mezclados). El esquema admite uno solo: se conserva el primero.
const JSZip=require('../../../../../tools/slides-system/node_modules/jszip');
pptx.write({outputType:'nodebuffer'}).then(async(buf:any)=>{
 const zip=await JSZip.loadAsync(buf);
 for(const name of Object.keys(zip.files).filter(n=>/^ppt\/slides\/slide\d+\.xml$/.test(n))){
  const xml=(await zip.file(name).async('string')).replace(/<a:p>([\s\S]*?)<\/a:p>/g,(_:string,inner:string)=>{
   let seen=false;
   return '<a:p>'+inner.replace(/<a:pPr(?=[ >/])[^>]*?(?:\/>|>[\s\S]*?<\/a:pPr>)/g,(pp:string)=>{if(seen)return '';seen=true;return pp;})+'</a:p>';
  });
  zip.file(name,xml);
 }
 fs.writeFileSync(out,await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE'}));
 console.log('Generado: '+out+' · '+pptx._slides.length+' diapositivas.');
});
