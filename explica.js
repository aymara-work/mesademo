/* Animación explicativa y gráficos interactivos de la pestaña Protocolo.
   Usa TARJETAS, EJES, FAMILIAS y ORDEN_EJES de cards.js. */
{
const $=s=>document.querySelector(s);
const dark=()=>document.documentElement.dataset.theme==="dark"||document.documentElement.dataset.theme!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches;
const col=t=>FAMILIAS[EJES[t.eje].familia].claro;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ═════════ 1. ANIMACIÓN DEL CIRCUITO ═════════ */
const ESC=[
  ["Banco institucional","Cada asignatura cuenta con un banco de tarjetas integradoras elaborado y validado por sus docentes. En Física I: 53 tarjetas en ocho ejes y un grupo transversal."],
  ["Asignación aleatoria","El estudiante ingresa con sus credenciales de Moodle, 72 horas antes del examen, y el sistema le asigna una tarjeta al azar."],
  ["Segunda selección","Puede aceptarla o pedir, como máximo, una segunda tarjeta distinta, de otro eje del programa."],
  ["Elección definitiva","Confirma una sola como tema definitivo. La elección es irrevocable y cada operación queda registrada con fecha y hora."],
  ["Preparación autónoma","Durante el plazo de preparación estudia su desafío con bibliografía, simuladores e inteligencia artificial generativa."],
  ["Defensa oral","Expone ante un tribunal de al menos dos profesores y responde preguntas conceptuales y de integración o modificación de condiciones."],
  ["Calificación con rúbrica común","Cada profesor califica con la misma rúbrica ponderada. El sistema consolida; la aprobación la decide el tribunal."],
  ["Registro en acta","El resultado queda asentado en la ficha individual y en el acta de la mesa, con trazabilidad completa del proceso."]];
const DUR=5200;
const st=$("#stage");
if(st){
  const c1=TARJETAS.find(t=>t.id==="T-03"),c2=TARJETAS.find(t=>t.id==="T-29");
  const fam=k=>FAMILIAS[k].claro;
  st.innerHTML=`
  <div class="sc sc-deck">${TARJETAS.map((t,i)=>`<i style="background:${col(t)};--d:${(i%11)*25+Math.floor(i/11)*40}ms"></i>`).join("")}</div>
  <div class="sc sc-label">53 tarjetas · 8 ejes · 13 transversales</div>
  <div class="bigc c1" style="--c:${col(c1)}"><b>${c1.id}</b><span>Eje ${c1.eje}</span><em>${c1.titulo}</em></div>
  <div class="bigc c2" style="--c:${col(c2)}"><b>${c2.id}</b><span>Eje ${c2.eje}</span><em>${c2.titulo}</em><s>Tema definitivo</s></div>
  <div class="sc sc-log"><p>07/01 08:05 · Asignación: T-03</p><p>07/01 08:09 · Segunda tarjeta: T-29</p><p>07/01 08:12 · Confirmación: T-29</p></div>
  <div class="sc sc-clock"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" class="trk"/><circle cx="50" cy="50" r="42" class="prg"/></svg><div class="clk"><b>72 h</b><span>de preparación</span></div>
    <div class="chips"><span>Bibliografía</span><span>Simuladores</span><span>IA generativa</span><span>Grabación de ensayo</span></div></div>
  <div class="sc sc-mesa">
    <div class="who est"><i></i><span>Estudiante</span></div>
    <div class="trib">${["Presidente","Vocal","Vocal"].map(x=>`<div class="who"><i></i><span>${x}</span></div>`).join("")}</div>
    <div class="tlx"><div style="flex:5"><i></i><span>Exposición · 5 min</span></div><div style="flex:5"><i></i><span>Coloquio · 5 min</span></div><div style="flex:2"><i></i><span>Registro · 2</span></div></div></div>
  <div class="sc sc-rub">${[["Comprensión conceptual",30,8],["Integración de contenidos",25,7],["Aplicación de principios",25,7],["Argumentación y defensa",20,6]].map(([n,p,v])=>`<div class="rb"><span>${n} · ${p} %</span><div><i style="--w:${v*10}%"></i></div><b>${v}</b></div>`).join("")}<div class="nota"><span>Promedio ponderado</span><b>7,1</b><em>Nota 7 · Aprobado</em></div></div>
  <div class="sc sc-acta"><div class="sheet2"><b>Acta de examen final · Física I</b>${["1001 · T-07","1002 · T-48","2042 · T-29"].map((x,k)=>`<p><span>${x}</span><span>${k===2?"7 (siete) · Aprobado":"…"}</span></p>`).join("")}<div class="firm"><i></i><i></i><i></i></div></div><div class="stamp">Registrado</div></div>`;
  let s=0,timer=null,playing=false;
  const dots=$("#st-dots"),cap=$("#st-cap"),btn=$("#st-play");
  dots.innerHTML=ESC.map((e,k)=>`<button type="button" data-k="${k}" aria-label="Escena ${k+1}: ${e[0]}"></button>`).join("");
  function show(k){
    s=(k+ESC.length)%ESC.length;
    st.dataset.s=s;st.classList.remove("go");void st.offsetWidth;st.classList.add("go");
    cap.innerHTML=`<span>${s+1} / ${ESC.length}</span><b>${ESC[s][0]}</b><p>${ESC[s][1]}</p>`;
    dots.querySelectorAll("button").forEach((b,i)=>b.setAttribute("aria-current",i===s));
  }
  function play(on){playing=on;btn.textContent=on?"Pausa":"Reproducir";clearInterval(timer);if(on)timer=setInterval(()=>show(s+1),DUR)}
  btn.addEventListener("click",()=>play(!playing));
  $("#st-prev").addEventListener("click",()=>{show(s-1);play(false)});
  $("#st-next").addEventListener("click",()=>{show(s+1);play(false)});
  dots.addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(b){show(+b.dataset.k);play(false)}});
  show(0);
  if(!reduce){const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting&&!playing&&!st.dataset.seen){st.dataset.seen=1;play(true)}})},{threshold:.5});io.observe(st)}
}

/* ═════════ 2. PILARES DESPLEGABLES ═════════ */
const PIL=[
  ["Equivalencia de exigencias","Una matriz común de contenidos, complejidad y criterios hace comparables los exámenes entre mesas, tribunales y Facultades Regionales.","Todas las tarjetas del banco tienen la misma estructura: desafío, conocimientos, resultados, cinco preguntas probables y la misma rúbrica.","#banco","Ver el banco"],
  ["Evaluación auténtica","Cada tarjeta plantea un desafío propio de la ingeniería. Se evalúa la capacidad de comprender, modelizar y resolver, no la reproducción de un tema.","Ejemplos del banco: radar de tramo en ruta, vehículo autónomo, caudalímetro Venturi, pasarela en resonancia.","#banco","Ver desafíos"],
  ["Alineamiento constructivo","Resultados de aprendizaje, desafío, preguntas y rúbrica se construyen juntos: se evalúa exactamente lo que se declaró que el estudiante debe saber hacer.","Cada pregunta probable está rotulada con el criterio de la rúbrica que verifica.","f-tarjeta","Ver la anatomía de la tarjeta"],
  ["Autoría y comprensión","La preparación admite todos los recursos, incluida la IA generativa; la defensa oral personal, con preguntas complementarias, verifica que el razonamiento sea propio.","El estudiante recibe prompts que piden a la IA repreguntar y señalar errores, no resolver por él.","#estudiante","Ver la preparación"],
  ["Transparencia y trazabilidad","Banco, rúbrica y procedimiento son públicos antes del sorteo. Cada asignación queda registrada y la aprobación la decide el tribunal.","El tribunal consulta el registro de operaciones de cada estudiante antes de la mesa.","#tribunal","Ver el registro"]];
const pil=$("#pilares");
if(pil){
  pil.innerHTML=PIL.map(([t,x,d,l,lt],k)=>`<div class="pcard"><button type="button" aria-expanded="false" data-p="${k}"><span class="pn">${k+1}</span><h3>${t}</h3><p>${x}</p><span class="more">Cómo se aplica</span></button><div class="pdet" hidden><p>${d}</p><a href="${l.startsWith("#")?l:"#"}" ${l.startsWith("#")?"":`data-go="${l}"`}>${lt}</a></div></div>`).join("");
  pil.addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(b){const o=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",o);b.nextElementSibling.hidden=!o}
    const a=e.target.closest("a[data-go]");if(a){e.preventDefault();document.getElementById(a.dataset.go).scrollIntoView({behavior:"smooth"})}});
}

/* ═════════ 3. TARJETA INTERACTIVA ═════════ */
const an=$("#anat2");
if(an){
  const t=TARJETAS.find(x=>x.id==="T-03");
  const P=[
    ["desafio","Desafío contextualizado en ingeniería","Situación real que exige aplicar varios contenidos. Es lo que el estudiante prepara y defiende.","est"],
    ["conoc","Conocimientos fundamentales","Temas del programa necesarios para abordarlo. Ubican la tarjeta en la matriz de contenidos.","est"],
    ["res","Resultados de aprendizaje","Qué debe poder hacer el estudiante. Orientan la preparación y la calificación.","est"],
    ["preg","Preguntas previamente definidas","Cinco preguntas probables, cada una rotulada con el criterio que verifica. Orientan sin limitar el coloquio.","est"],
    ["integ","Pregunta integradora","Vincula la tarjeta con otro eje del programa. Material reservado al tribunal.","trib"],
    ["rub","Rúbrica común","Mismos criterios y pesos para todas las tarjetas. Pública antes del sorteo.","pub"]];
  const QL={conceptual:"Conceptual",modelizacion:"Modelización",integracion:"Integración",comunicacion:"Comunicación"};
  an.innerHTML=`<div class="an-card" style="--f:${col(t)}">
    <div class="band"><span class="cod">${t.id}</span><span class="eje">Eje ${t.eje} · ${EJES[t.eje].nombre}</span></div>
    <div class="an-b">
      <h3>${t.titulo}</h3>
      <div class="zone" data-z="desafio"><span class="lab">Desafío de ingeniería</span><p>${t.situacion}</p></div>
      <div class="zone" data-z="conoc"><span class="lab">Conocimientos fundamentales</span><div class="temas">${t.temas.map(x=>`<span>${x}</span>`).join("")}</div></div>
      <div class="zone" data-z="res"><span class="lab">Resultados de aprendizaje</span><ul>${t.resultados.map(r=>`<li>${r}</li>`).join("")}</ul></div>
      <div class="zone" data-z="preg"><span class="lab">Preguntas probables</span><ol>${t.preguntas.map(p=>`<li><em>${QL[p.c]}</em> ${p.t}</li>`).join("")}</ol></div>
      <div class="zone trib" data-z="integ"><span class="lab">Pregunta integradora · solo tribunal</span><p>${t.integradora.t}</p></div>
      <div class="zone" data-z="rub"><span class="lab">Rúbrica común</span><div class="rmini"><i style="flex:30">30</i><i style="flex:25">25</i><i style="flex:25">25</i><i style="flex:20">20</i></div></div>
    </div></div>
    <div class="an-side">
      <div class="seg2" role="group" aria-label="Vista"><button type="button" data-v="est" aria-pressed="false">Lo que recibe el estudiante</button><button type="button" data-v="trib" aria-pressed="true">Lo que tiene el tribunal</button></div>
      <div class="an-list">${P.map(([z,n,x,w])=>`<button type="button" data-z="${z}"><b>${n}</b><span>${x}</span><em class="pill ${w==="trib"?"acc":""}">${w==="trib"?"Solo el tribunal":w==="pub"?"Pública antes del sorteo":"La recibe el estudiante"}</em></button>`).join("")}</div>
    </div>`;
  const setZ=z=>{an.querySelectorAll("[data-z]").forEach(e=>e.classList.toggle("hi",e.dataset.z===z))};
  an.addEventListener("click",e=>{
    const b=e.target.closest(".an-list [data-z]");if(b)setZ(b.dataset.z);
    const v=e.target.closest("[data-v]");if(v){an.querySelectorAll("[data-v]").forEach(x=>x.setAttribute("aria-pressed",x===v));an.classList.toggle("vest",v.dataset.v==="est")}
  });
  an.addEventListener("mouseover",e=>{const b=e.target.closest(".an-list [data-z]");if(b)setZ(b.dataset.z)});
  setZ("desafio");
}

/* ═════════ 4. SIMULADOR DEL MECANISMO DE SELECCIÓN ═════════ */
const sim=$("#ss-bars");
if(sim){
  const TH=ORDEN_EJES.filter(k=>k!=="T");
  const combos=(arr,k)=>{const r=[];const f=(i,acc)=>{if(acc.length===k){r.push(acc.slice());return}for(let j=i;j<arr.length;j++){acc.push(arr[j]);f(j+1,acc);acc.pop()}};f(0,[]);return r};
  const prepared=(t,S)=>t.eje==="T"?(t.integra||[]).every(x=>S.has(x)):S.has(t.eje);
  function riesgo(k){
    const cs=combos(TH,k);let one=0,two=0;const N=TARJETAS.length;
    cs.forEach(c=>{const S=new Set(c);const U=TARJETAS.filter(t=>!prepared(t,S));
      one+=U.length/N;
      let p=0;U.forEach(a=>{const pool=TARJETAS.filter(d=>d.eje!==a.eje);p+=pool.filter(d=>!prepared(d,S)).length/pool.length});two+=p/N});
    return{libre:k>0?0:1,una:one/cs.length,dos:two/cs.length};
  }
  const R=Array.from({length:9},(_,k)=>riesgo(k));
  const pct=x=>Math.round(x*100)+" %";
  function draw(k){
    const r=R[k];
    $("#ss-k").textContent=k;
    $("#ss-bars").innerHTML=[["Libre elección",r.libre,"Elige siempre lo que preparó: no acredita el programa."],["Una tarjeta al azar",r.una,"Depende de una sola asignación."],["Azar con segunda selección",r.dos,"La propuesta."]].map(([n,v,x],i)=>`<div class="sbar ${i===2?"me":""}"><div class="sl"><b>${n}</b><span>${x}</span></div><div class="bt"><i style="width:${v*100}%"></i></div><b class="bv">${pct(v)}</b></div>`).join("");
    $("#ss-txt").textContent=k===0?"Sin preparar ningún eje, cualquier mecanismo con azar le asigna un tema que no estudió.":
      k===8?"Con los ocho ejes preparados, el riesgo es nulo en todos los mecanismos: es lo que el examen pretende acreditar.":
      `Con ${k} de 8 ejes preparados, la segunda selección reduce el riesgo de ${pct(R[k].una)} a ${pct(R[k].dos)}, pero no lo elimina: sigue siendo necesario estudiar todo el programa.`;
  }
  $("#ss-range").addEventListener("input",e=>draw(+e.target.value));
  draw(4);
  /* mini prueba del mecanismo */
  const box=$("#ss-try");let a=null,b=null,el=null;const log=[];
  const rnd=n=>{const u=new Uint32Array(1);crypto.getRandomValues(u);return u[0]%n};
  const hh=()=>new Date().toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false});
  function tr(){
    const card=(t,ch)=>`<div class="tcard ${el?(el===t.id?"on":"off"):""}" style="--c:${col(t)}"><b>${t.id}</b><span>Eje ${t.eje}</span><em>${t.titulo}</em>${!el&&ch?`<button type="button" class="btn sm" data-ch="${t.id}">${ch}</button>`:""}</div>`;
    box.innerHTML=`<div class="trow">${a?card(a,b?"Elegir":"Aceptar"):`<div class="tcard empty">Sin asignar</div>`}${b?card(b,"Elegir"):""}</div>
      <div class="row" style="margin-top:12px">${!a?`<button type="button" class="btn acc" data-act="s1">Asignar tarjeta</button>`:""}${a&&!b&&!el?`<button type="button" class="btn ghost" data-act="s2">Pedir segunda tarjeta</button>`:""}${el?`<button type="button" class="btn ghost" data-act="rs">Reiniciar</button>`:""}</div>
      <ol class="tlog">${log.map(l=>`<li>${l}</li>`).join("")}</ol>`;
  }
  box.addEventListener("click",e=>{
    const x=e.target.closest("[data-act],[data-ch]");if(!x)return;
    if(x.dataset.act==="s1"){a=TARJETAS[rnd(TARJETAS.length)];log.push(`${hh()} · Asignación aleatoria: ${a.id}`)}
    if(x.dataset.act==="s2"){const pool=TARJETAS.filter(t=>t.eje!==a.eje);b=pool[rnd(pool.length)];log.push(`${hh()} · Segunda tarjeta, distinta y de otro eje: ${b.id}`)}
    if(x.dataset.ch){el=x.dataset.ch;log.push(`${hh()} · Confirmación irrevocable: ${el}`)}
    if(x.dataset.act==="rs"){a=b=el=null;log.length=0}
    tr();
  });
  tr();
}

/* ═════════ 5. CALCULADORA DE LA RÚBRICA ═════════ */
const rc=$("#rubcalc");
if(rc){
  const C=[["Comprensión conceptual",30],["Integración de contenidos",25],["Aplicación de principios",25],["Argumentación y defensa",20]];
  const v=[7,7,7,7];
  rc.innerHTML=`<div class="rc-in">${C.map(([n,p],i)=>`<label class="rcl"><span><b>${n}</b> · ${p} %</span><input type="range" min="1" max="10" value="7" data-i="${i}" aria-label="${n}"><output>7</output></label>`).join("")}</div>
    <div class="rc-out"><div class="stackbar" id="rc-sb"></div><div class="rc-n"><span>Promedio ponderado</span><b id="rc-t"></b><em id="rc-r"></em></div></div>`;
  function up(){
    const tot=C.reduce((s,[n,p],i)=>s+v[i]*p/100,0);
    $("#rc-sb").innerHTML=C.map(([n,p],i)=>`<i style="width:${v[i]*p/10}%" title="${n}: ${(v[i]*p/100).toLocaleString("es-AR")}"></i>`).join("")+`<s style="left:60%"><span>Aprobación 6</span></s>`;
    $("#rc-t").textContent=(Math.round(tot*100)/100).toLocaleString("es-AR");
    const n=Math.max(1,Math.floor(tot+1e-9));
    $("#rc-r").textContent=`Nota propuesta ${n} · ${n>=6?"Aprobado":"Desaprobado"}`;$("#rc-r").className=n>=6?"ok":"bad";
  }
  rc.addEventListener("input",e=>{const i=e.target.dataset.i;if(i==null)return;v[i]=+e.target.value;e.target.nextElementSibling.textContent=v[i];up()});
  up();
}

/* ═════════ 6. ORGANIZACIÓN DE LA MESA ═════════ */
const og=$("#orgsim");
if(og){
  og.innerHTML=`<div class="row"><label for="og-n" style="margin:0">Estudiantes en la mesa: <b id="og-v">20</b></label><input id="og-n" type="range" min="5" max="40" value="20" style="flex:1;min-width:180px"></div><div id="og-bar" class="ogbar"></div><p id="og-txt" class="note"></p>`;
  function up(){
    const n=+$("#og-n").value;$("#og-v").textContent=n;
    const segs=[];let k=0,t=0;
    while(k<n){const m=Math.min(5,n-k);segs.push({tipo:"b",m,min:m*12,from:k+1});k+=m;t+=m*12;if(k<n&&k%10===0){segs.push({tipo:"d",min:15});t+=15}}
    const fin=8*60+t,hh=x=>Math.floor(x/60)+":"+String(x%60).padStart(2,"0");
    $("#og-bar").innerHTML=segs.map(s=>s.tipo==="b"?`<div class="ob" style="flex:${s.min}"><b>${s.m}</b><span>${s.min} min</span></div>`:`<div class="od" style="flex:15"><span>15</span></div>`).join("");
    const exc=t>255;
    $("#og-txt").innerHTML=`${segs.filter(s=>s.tipo==="b").length} bloques · ${t} minutos · de 8:00 a ${hh(fin)}.`+(exc?` <b class="err">Supera la jornada de referencia de 4 h 15 min: corresponde habilitar otro turno o un segundo tribunal reglamentariamente constituido, en vez de reducir el tiempo del coloquio.</b>`:"");
  }
  $("#og-n").addEventListener("input",up);up();
}

/* ═════════ 7. HOJA DE RUTA ═════════ */
const rd=$("#road2");
if(rd){
  const R=[["Comisión académica interregional","Revisa la normativa vigente y coordina el trabajo entre Facultades Regionales."],
    ["Aprendizajes mínimos comunes","Se acuerdan por asignatura para Álgebra y Geometría Analítica, Análisis Matemático I y Física I."],
    ["Validación del banco y las rúbricas","Equipos docentes de cada asignatura revisan contenidos, complejidad y criterios de cada tarjeta."],
    ["Validación técnica en Moodle","Se verifica la asignación de tarjetas distintas entre intentos y la trazabilidad del proceso."],
    ["Experiencia piloto","Física I y/o Análisis Matemático I: tiempos reales, desempeño, equidad de las tarjetas, incidencias y valoración de estudiantes y tribunales."],
    ["Informe y extensión","Con el informe de evaluación, los órganos competentes consideran la extensión institucional."]];
  let cur=0;
  const draw=()=>{rd.innerHTML=`<div class="rd-steps">${R.map(([t],k)=>`<button type="button" data-r="${k}" aria-pressed="${k===cur}" ><span>${k+1}</span><b>${t}</b></button>`).join("")}</div><div class="rd-det"><b>${R[cur][0]}</b><p>${R[cur][1]}</p>${cur===4?`<p class="note">Esta demostración es el insumo para validar el flujo en esta etapa.</p>`:""}</div>`};
  rd.addEventListener("click",e=>{const b=e.target.closest("[data-r]");if(b){cur=+b.dataset.r;draw()}});
  draw();
}
}
