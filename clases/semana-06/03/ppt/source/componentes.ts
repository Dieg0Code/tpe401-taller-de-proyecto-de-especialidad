/** Componentes de la Clase 17 (bloque 3 en adelante).
 * Diseñados para que la forma explique: el código es texto editable con líneas
 * enfocadas; las peticiones HTTP muestran qué cambia; los controles aparecen como
 * puntos de paso con su resultado. Si se repiten en otros decks, migrar a slides-system.
 */
module.exports = function componentes(e:any){
 const {SH,C,F,utils,text,rect,icon,line}=e;
 const mono=F.mono;

 /** Rectángulo redondeado con transparencia opcional (0–100). */
 function round(s:any,x:number,y:number,w:number,h:number,fill:string,opts:any={}){
  s.addShape(SH.roundRect,{x,y,w,h,rectRadius:opts.r??.08,fill:{color:fill,transparency:opts.t??0},line:opts.line?{color:opts.line,width:opts.lw??1,dashType:opts.dash}:{color:fill,transparency:opts.t??0,width:.5}});
 }

 /** Panel de código como texto editable. focus: {línea(1-based): color}. Devuelve geometría. */
 function codeBlock(s:any,o:{x:number,y:number,w:number,code:string,lang:string,title:string,size?:number,focus?:Record<number,string>}){
  const size=o.size||16;const pitch=size/72*1.34;const lines=o.code.split('\n');
  const top=o.y+.6;const h=.6+lines.length*pitch+.24;
  round(s,o.x,o.y,o.w,h,C.editorBg,{r:.05});
  // Barra superior: título a la izquierda, lenguaje como etiqueta a la derecha.
  s.addShape(SH.ellipse,{x:o.x+.24,y:o.y+.2,w:.12,h:.12,fill:{color:C.red},line:{color:C.red}});
  text(s,o.title,o.x+.48,o.y+.13,o.w-2.4,.26,12,C.softBlue,{bold:true});
  text(s,o.lang.toUpperCase(),o.x+o.w-1.75,o.y+.13,1.5,.26,10.5,C.terminalMuted,{bold:true,align:'right',charSpacing:1.5});
  line(s,o.x+.2,o.y+.46,o.x+o.w-.2,o.y+.46,C.titleFill);
  const runs=utils.makeCodeLineRuns(o.code,o.lang,size);
  const focus=o.focus||{};
  lines.forEach((_,i)=>{
   const y=top+i*pitch;const f=focus[i+1];
   if(f){round(s,o.x+.1,y-.02,o.w-.2,pitch+.04,f,{r:.03,t:72});rect(s,o.x+.1,y-.02,.06,pitch+.04,f);}
   text(s,String(i+1),o.x+.22,y,.42,pitch,size*.82,f?C.white:C.terminalMuted,{fontFace:mono,align:'right',bold:!!f});
   s.addText(runs[i].map((r:any)=>({...r,options:{...r.options,fontFace:mono,bold:!!f}})),{x:o.x+.8,y,w:o.w-1,h:pitch,margin:0,valign:'middle',fontFace:mono,fontSize:size});
  });
  s.addNotes('Código mostrado en esta lámina:\n'+o.code);
  return {h,bottom:o.y+h,lineY:(n:number)=>top+(n-1)*pitch+pitch/2};
 }

 /** Mensaje HTTP: primera línea, cabeceras, línea vacía y cuerpo. marks: {índice: color}. */
 function httpMessage(s:any,o:{x:number,y:number,w:number,title:string,lines:string[],size?:number,marks?:Record<number,string>,accent?:string}){
  const size=o.size||14;const pitch=size/72*1.55;const accent=o.accent||C.navy;
  const h=.56+o.lines.length*pitch+.2;
  round(s,o.x,o.y,o.w,h,C.white,{line:C.border,r:.05});
  rect(s,o.x,o.y+.05,.08,h-.1,accent);
  text(s,o.title.toUpperCase(),o.x+.3,o.y+.15,o.w-.5,.24,11,accent,{bold:true,charSpacing:1.4});
  o.lines.forEach((l,i)=>{
   const y=o.y+.52+i*pitch;const m=o.marks?.[i];
   if(m)round(s,o.x+.18,y-.01,o.w-.32,pitch+.02,m===C.red?C.paleRed:C.softBlue,{r:.03});
   if(m)rect(s,o.x+.18,y-.01,.05,pitch+.02,m);
   if(!l){text(s,'(línea vacía)',o.x+.36,y,o.w-.6,pitch,size*.78,C.slate,{italic:true});return;}
   // '§' marca una anotación didáctica, no contenido literal del mensaje.
   if(l.startsWith('§')){text(s,l.slice(1),o.x+.36,y,o.w-.6,pitch,size*.92,m||C.slate,{italic:true,bold:!!m});return;}
   const k=l.indexOf(': ');
   const runs=i===0?[{text:l,options:{bold:true,color:accent}}]
    :k>0&&/^[A-Za-z-]+$/.test(l.slice(0,k))?[{text:l.slice(0,k+1),options:{bold:true,color:C.navy}},{text:l.slice(k+1),options:{color:C.ink}}]
    :[{text:l,options:{color:C.ink}}];
   text(s,runs,o.x+.36,y,o.w-.6,pitch,size,C.ink,{fontFace:mono});
  });
  return {h,bottom:o.y+h,rowY:(i:number)=>o.y+.52+i*pitch+pitch/2};
 }

 /** Ventana de navegador con barra de direcciones; url admite tramos marcados. */
 function browser(s:any,o:{x:number,y:number,w:number,h:number,url:{text:string,mark?:boolean}[],size?:number}){
  round(s,o.x,o.y,o.w,o.h,C.white,{line:C.border,r:.06});
  round(s,o.x,o.y,o.w,.56,C.softNeutral,{r:.06});rect(s,o.x,o.y+.4,o.w,.16,C.softNeutral);
  [C.red,C.gold,C.success].forEach((c,i)=>s.addShape(SH.ellipse,{x:o.x+.2+i*.2,y:o.y+.22,w:.12,h:.12,fill:{color:c},line:{color:c}}));
  round(s,o.x+.92,o.y+.11,o.w-1.08,.34,C.white,{r:.17});
  icon(s,'lock-keyhole',o.x+1.04,o.y+.18,.2,C.slate);
  text(s,o.url.map(u=>({text:u.text,options:u.mark?{color:C.red,bold:true}:{color:C.ink}})),o.x+1.32,o.y+.13,o.w-1.5,.3,o.size||14,C.ink,{fontFace:mono});
  return {x:o.x+.22,y:o.y+.72,w:o.w-.44,h:o.h-.9};
 }

 /** Punto de control: ícono, nombre, pregunta y resultado (pasa, falla o no se revisa). */
 function gate(s:any,o:{x:number,y:number,w:number,icon:string,title:string,q:string,state:'pass'|'fail'|'missing',note?:string,dark?:boolean}){
  const st={pass:{c:C.success,bg:C.successSoft,i:'check',t:'SE COMPRUEBA'},fail:{c:C.red,bg:C.paleRed,i:'ban',t:'SE RECHAZA'},missing:{c:C.red,bg:C.paleRed,i:'circle-x',t:'NO SE COMPRUEBA'}}[o.state];
  const fg=o.dark?C.white:C.navy;
  round(s,o.x,o.y,o.w,1.62,o.dark?C.titleFill:C.white,{line:o.state==='missing'?C.red:(o.dark?C.titleFill:C.border),dash:o.state==='missing'?'dash':undefined,lw:o.state==='missing'?1.5:1});
  icon(s,o.icon,o.x+.2,o.y+.2,.44,o.state==='missing'?C.red:fg);
  text(s,o.title,o.x+.78,o.y+.2,o.w-.92,.44,17,fg,{bold:true});
  text(s,o.q,o.x+.2,o.y+.72,o.w-.36,.42,13.5,o.dark?C.softBlue:C.ink);
  round(s,o.x+.2,o.y+1.2,o.w-.4,.28,st.bg,{r:.14});
  icon(s,st.i,o.x+.3,o.y+1.24,.2,st.c);
  text(s,o.note||st.t,o.x+.58,o.y+1.21,o.w-.86,.26,10.5,st.c,{bold:true,charSpacing:.6});
 }

 /** Verificación compacta: qué se comprueba, dónde, y si ocurre. */
 function check(s:any,o:{x:number,y:number,w:number,icon:string,title:string,where:string,state:'pass'|'missing'}){
  const miss=o.state==='missing';const c=miss?C.red:C.success;
  round(s,o.x,o.y,o.w,.95,miss?C.paleRed:C.white,{line:miss?C.red:C.border,dash:miss?'dash':undefined,lw:miss?1.4:1,r:.06});
  icon(s,o.icon,o.x+.18,o.y+.16,.38,miss?C.red:C.navy);
  text(s,o.title,o.x+.7,o.y+.12,o.w-1.25,.36,15.5,C.navy,{bold:true});
  text(s,o.where,o.x+.7,o.y+.52,o.w-1.25,.3,12.5,miss?C.red:C.slate,{bold:miss});
  s.addShape(SH.ellipse,{x:o.x+o.w-.52,y:o.y+.29,w:.38,h:.38,fill:{color:c},line:{color:c}});
  icon(s,miss?'circle-x':'check',o.x+o.w-.46,o.y+.35,.26,C.white);
 }

 /** Terminal: comandos con prompt y salidas; 'bad' y 'good' tiñen la línea según su efecto. */
 function terminal(s:any,o:{x:number,y:number,w:number,title:string,lines:{t:string,k:'cmd'|'out'|'bad'|'good'|'note'}[],size?:number}){
  const size=o.size||14;const pitch=size/72*1.5;const h=.58+o.lines.length*pitch+.2;
  round(s,o.x,o.y,o.w,h,C.terminalBg,{r:.05});
  icon(s,'terminal',o.x+.2,o.y+.14,.24,C.terminalMuted);
  text(s,o.title,o.x+.52,o.y+.13,o.w-.8,.26,11.5,C.terminalMuted,{bold:true});
  o.lines.forEach((l,i)=>{const y=o.y+.52+i*pitch;
   if(l.k==='cmd')text(s,[{text:'$ ',options:{color:C.terminalPrompt,bold:true}},{text:l.t,options:{color:C.white,bold:true}}],o.x+.25,y,o.w-.45,pitch,size,C.white,{fontFace:mono});
   else{const c={out:C.terminalOutput,bad:C.paleRed,good:C.successSoft,note:C.terminalMuted}[l.k];
    if(l.k==='bad'||l.k==='good')round(s,o.x+.12,y,.05,pitch,l.k==='bad'?C.red:C.success,{r:0});
    text(s,l.t,o.x+.25,y,o.w-.45,pitch,size,c,{fontFace:mono,italic:l.k==='note'});}
  });
  return {h,bottom:o.y+h};
 }

 /** Código de respuesta HTTP como pastilla con su significado. */
 const statusColor=(code:number)=>code<300?C.success:code===404?C.titleFill:C.red;
 function status(s:any,x:number,y:number,code:number,label?:string,size=1){
  round(s,x,y,.86*size,.4*size,statusColor(code),{r:.2});
  text(s,String(code),x+.06,y+.02*size,.74*size,.36*size,16*size,C.white,{fontFace:mono,bold:true,align:'center'});
  if(label)text(s,label,x+.86*size+.14,y,4,.4*size,15*size,C.navy,{bold:true});
 }

 /** Registro guardado en el servidor: tabla compacta con encabezado. */
 function registry(s:any,o:{x:number,y:number,title:string,cols:{h:string,w:number}[],rows:string[][],mark?:number,size?:number}){
  const size=o.size||14;const rh=.42;const W=o.cols.reduce((a,c)=>a+c.w,0);
  icon(s,'server',o.x,o.y,.34,C.navy);text(s,o.title,o.x+.46,o.y,W-.46,.34,14,C.navy,{bold:true});
  const ty=o.y+.48;rect(s,o.x,ty,W,rh,C.navy);
  let cx=o.x;o.cols.forEach(c=>{text(s,c.h,cx+.14,ty+.06,c.w-.2,rh-.12,12,C.white,{bold:true});cx+=c.w;});
  o.rows.forEach((r,i)=>{const y=ty+rh*(i+1);const m=o.mark===i;rect(s,o.x,y,W,rh,m?C.paleRed:(i%2?C.softBlue:C.white),C.border);
   let x=o.x;r.forEach((v,j)=>{text(s,v,x+.14,y+.07,o.cols[j].w-.2,rh-.14,size,m?C.red:C.ink,{fontFace:mono,bold:m});x+=o.cols[j].w;});});
  return {bottom:ty+rh*(o.rows.length+1),w:W};
 }

 /** Tarjetas de comprobación: tres columnas de igual geometría para pregunta y respuesta. */
 function checkCards(s:any,items:{label:string,ic:string,main:string,foot:string}[],answer:boolean){
  items.forEach((r,i)=>{
   const x=.72+i*4.02;const w=3.78;const accent=[C.red,C.navy,C.titleFill][i];
   round(s,x,1.95,w,3.78,answer?C.paper:C.white,{line:C.border,r:.06});
   rect(s,x,1.95,w,.09,accent);
   text(s,String(i+1),x+.24,2.2,.7,.82,46,accent,{fontFace:F.display,bold:true});
   icon(s,r.ic,x+w-.78,2.34,.5,accent);
   text(s,r.label.toUpperCase(),x+.26,3.08,w-.5,.28,12,accent,{bold:true,charSpacing:1.4});
   text(s,r.main,x+.26,3.42,w-.5,1.42,17,C.navy,{bold:answer,valign:'top',vertAnchor:'top'});
   line(s,x+.26,4.98,x+w-.26,4.98,C.border);
   text(s,(answer?'LO QUE REVELA · ':'PISTA · ')+r.foot,x+.26,5.06,w-.5,.58,12.5,C.slate,{valign:'top',vertAnchor:'top'});
  });
 }

 /** Flecha con rótulo opcional sobre ella. */
 function arrow(s:any,x1:number,y1:number,x2:number,y2:number,color=C.navy,label?:string,lsize=12){
  line(s,x1,y1,x2,y2,color,true);
  if(label)text(s,label,Math.min(x1,x2),Math.min(y1,y2)-.32,Math.abs(x2-x1),.26,lsize,color,{bold:true,align:'center'});
 }

 return {round,codeBlock,httpMessage,browser,gate,check,terminal,status,statusColor,registry,checkCards,arrow};
};
