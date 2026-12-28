/* Portfólio, Danilo Cerqueira
   1) idioma, entradas suaves, ampliar imagens, e-mail
   2) relógio de sol: os obeliscos fazem sombra pela posição real do sol no Rio;
      cada seção mora num dia e numa hora do ano, e a rolagem leva o sol até lá. */
{
const root=document.documentElement;
const $=id=>document.getElementById(id);

/* ---------- textos usados só pelo relógio (o resto está no HTML) ---------- */
const TXT={
  pt:{rio:'no Rio',sim:'simulado',alt:a=>`sol a ${a}° do horizonte`,night:'noite, sol abaixo do horizonte',
      idle:'role a página: o sol vai até a hora de cada seção',on:t=>`clique para ir a ${t}`,
      months:['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],eq:'20 mar, 22 set',
      menu:{topo:'Início',pipeline:'Projetos',experiencia:'Experiência',sobre:'Sobre',contato:'Contato'},
      live:t=>`Seção: ${t}`,zoom:'Ampliar imagem: '},
  en:{rio:'in Rio',sim:'simulated',alt:a=>`sun ${a}° above the horizon`,night:'night, sun below the horizon',
      idle:'scroll the page: the sun travels to each section’s hour',on:t=>`click to go to ${t}`,
      months:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],eq:'Mar 20, Sep 22',
      menu:{topo:'Home',pipeline:'Projects',experiencia:'Experience',sobre:'About',contato:'Contact'},
      live:t=>`Section: ${t}`,zoom:'Enlarge image: '}
};
let lang=root.getAttribute('data-lang')==='en'?'en':'pt';
let dirty=true,staticKey=''; // dirty pede um redesenho do relógio; staticKey guarda a camada fixa

/* ---------- idioma ---------- */
function setLang(l){
  lang=l;root.setAttribute('data-lang',l);root.lang=l==='en'?'en':'pt-BR';
  document.querySelectorAll('.langs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.l===l)));
  document.querySelectorAll('[data-label-pt]').forEach(b=>b.setAttribute('aria-label',b.dataset['label'+(l==='en'?'En':'Pt')]));
  try{localStorage.setItem('lang',l)}catch(e){}
  staticKey='';dirty=true;
}
document.querySelectorAll('.langs button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));
setLang(lang);

/* ---------- entradas suaves ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));

/* ---------- ampliar imagens ---------- */
const zoom=$('zoom'),zimg=zoom.querySelector('img');let lastShot=null;
const behind=()=>[...document.body.children].filter(e=>e!==zoom&&e.tagName!=='SCRIPT');
function closeZoom(){zoom.classList.remove('on');behind().forEach(e=>e.inert=false);if(lastShot)lastShot.focus();}
document.querySelectorAll('[data-zoom]').forEach(b=>b.addEventListener('click',()=>{lastShot=b;zimg.src=b.dataset.zoom;zoom.classList.add('on');behind().forEach(e=>e.inert=true);$('zclose').focus();}));
zoom.addEventListener('click',e=>{if(e.target!==zimg||true)closeZoom();});
addEventListener('keydown',e=>{if(e.key==='Tab'&&zoom.classList.contains('on')){e.preventDefault();$('zclose').focus();}if(e.key==='Escape'&&zoom.classList.contains('on'))closeZoom();});

/* ---------- e-mail montado no clique (fora do alcance de robôs) ---------- */
$('mailBtn').addEventListener('click',()=>{const m=['danilocsantos2005','gmail.com'].join('@');$('mail').innerHTML=`<a href="mailto:${m}">${m}</a>`;});

/* ---------- relógio de sol ---------- */
const c=$('gn'),x=c.getContext('2d'),DPR=Math.min(devicePixelRatio||1,2);
const LAT=-22.9068,LON=-43.1729,TZ=-3,rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function sun(date){
  const d=date.getTime()/864e5+2440587.5-2451545.0,g=rad((357.529+0.98560028*d)%360),q=(280.459+0.98564736*d)%360;
  const Lm=rad(q+1.915*Math.sin(g)+0.02*Math.sin(2*g)),e=rad(23.439-0.00000036*d);
  const RA=Math.atan2(Math.cos(e)*Math.sin(Lm),Math.cos(Lm)),dec=Math.asin(Math.sin(e)*Math.sin(Lm));
  const gm=((18.697374558+24.06570982441908*d)%24+24)%24,Ha=rad(gm*15+LON)-RA,ph=rad(LAT);
  return {alt:Math.asin(Math.sin(ph)*Math.sin(dec)+Math.cos(ph)*Math.cos(dec)*Math.cos(Ha)),
          az:Math.atan2(-Math.sin(Ha),Math.tan(dec)*Math.cos(ph)-Math.sin(ph)*Math.cos(Ha))};
}
const Y0=Date.UTC(2026,0,1),D=(m,d)=>(Date.UTC(2026,m-1,d)-Y0)/864e5;
const at=(doy,h)=>new Date(Y0+Math.round(doy)*864e5+(h-TZ)*3600e3);
const loc=new Date(Date.now()+TZ*3600e3);
const NOW={doy:Math.floor((Date.UTC(loc.getUTCFullYear(),loc.getUTCMonth(),loc.getUTCDate())-Y0)/864e5),h:loc.getUTCHours()+loc.getUTCMinutes()/60};
/* cada seção mora num dia e numa hora; o topo é "agora" e o rodapé é o pôr do sol */
const SECT=[
  {id:'topo',doy:NOW.doy,h:NOW.h},
  {id:'pipeline',r:'IX',doy:D(6,21),h:9},
  {id:'experiencia',r:'VII',doy:D(12,21),h:7},
  {id:'sobre',r:'XV',doy:D(6,21),h:15},
  {id:'contato',r:'XVII',doy:D(12,21),h:17},
  {id:'rodape',doy:D(12,21),h:19.6}];
SECT.forEach(s=>s.el=$(s.id));
const MENU=SECT.slice(1,5);
const LINES=[{doy:D(12,21)},{doy:D(3,20),eq:1},{doy:D(6,21)}];
const ROMAN={7:'VII',8:'VIII',9:'IX',10:'X',11:'XI',12:'XII',13:'XIII',14:'XIV',15:'XV',16:'XVI',17:'XVII'};
const fmtDay=doy=>{const d=new Date(Y0+Math.round(doy)*864e5),m=TXT[lang].months[d.getUTCMonth()];return lang==='en'?`${m} ${d.getUTCDate()}`:`${d.getUTCDate()} ${m}`};
const fmtH=h=>{h=((h%24)+24)%24;const a=Math.floor(h),b=Math.floor((h-a)*60);return `${String(a).padStart(2,'0')}:${String(b).padStart(2,'0')}`};

let W=0,H=0,cx,cy,R,s,T={...NOW},mouse=null,hover=null,u=1;
const sq=0.42; // achatamento da perspectiva do chão
const UNIT=0.34/382; // comprimento da sombra por unidade de altura do obelisco, em frações de R, por cotangente
/* no celular o mostrador sai do fundo fixo e entra no fluxo do topo (#dialslot), com composição própria */
const MQ=matchMedia('(max-width:900px)'),skyEl=$('sky'),skyHome=skyEl.parentNode,skyNext=skyEl.nextSibling,slot=$('dialslot');let mob=MQ.matches;
function place(){mob=MQ.matches;if(mob&&skyEl.parentNode!==slot)slot.appendChild(skyEl);else if(!mob&&skyEl.parentNode!==skyHome)skyHome.insertBefore(skyEl,skyNext);}
MQ.addEventListener('change',()=>{place();layout();});place();
function layout(){
  const r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=Math.round(W*DPR);c.height=Math.round(H*DPR);
  if(mob){cx=W/2;cy=H*0.62;R=Math.min(W*0.43,H*0.62);}else{cx=W/2;cy=H*0.6;R=Math.min(W*0.38,H*0.5);}
  u=parseFloat(getComputedStyle(root).fontSize)/16||1;s=R/760;staticKey='';dirty=true;
}
const G=(X,Z)=>[cx+X,cy-Z*sq];
function tip(doy,h){const {alt,az}=sun(at(doy,h));if(alt<rad(5))return null;const len=R*0.34/Math.tan(alt);if(len>R*1.1)return null;const a=az+Math.PI;return {X:30*s+Math.sin(a)*len,Z:Math.cos(a)*len};}

/* ---- camada fixa (linhas de data, linhas das horas, legendas): só muda com tamanho ou idioma ---- */
const layer=document.createElement('canvas'),lx=layer.getContext('2d');let labelBoxes=[];
function label(ctx,t,x0,y0){ctx.save();ctx.lineJoin='round';ctx.lineWidth=3;ctx.strokeStyle='rgba(10,10,10,.7)';ctx.strokeText(t,x0,y0);ctx.restore();ctx.fillText(t,x0,y0);}
function overlaps(b){return labelBoxes.some(o=>b.x<o.x+o.w&&b.x+b.w>o.x&&b.y<o.y+o.h&&b.y+b.h>o.y);}
function menuBoxes(){ // espaço reservado para as legendas do menu, para nada ficar por cima delas
  x.font=`500 ${12*u}px "Space Grotesk",sans-serif`;
  return MENU.map(m=>{const p=tip(m.doy,m.h);if(!p)return null;const q=G(p.X,p.Z);m.q=q;
    if(mob)return {x:q[0]-20,y:q[1]-30,w:40,h:36};
    const w=Math.max(x.measureText(TXT[lang].menu[m.id]).width+30*u,96*u);return {x:q[0]-w/2,y:q[1]-46*u,w,h:52*u};}).filter(Boolean);
}
function buildStatic(){
  layer.width=c.width;layer.height=c.height;lx.setTransform(DPR,0,0,DPR,0,0);lx.clearRect(0,0,W,H);
  labelBoxes=menuBoxes();
  // linhas de data (solstícios e equinócio)
  lx.strokeStyle='rgba(244,242,236,.34)';lx.lineWidth=1;lx.setLineDash([1,5]);
  for(const Ln of LINES){lx.beginPath();let f=true;Ln.pts=[];
    for(let h=5;h<=19.5;h+=1/12){const p=tip(Ln.doy,h);if(!p){f=true;continue;}const q=G(p.X,p.Z);Ln.pts.push(q);f?lx.moveTo(q[0],q[1]):lx.lineTo(q[0],q[1]);f=false;}
    lx.stroke();}
  lx.setLineDash([]);
  // linhas das horas, cruzando as três datas
  const hourPts={};
  for(const h in ROMAN){const pts=LINES.map(Ln=>tip(Ln.doy,+h)).filter(Boolean).map(p=>G(p.X,p.Z));if(pts.length<2)continue;hourPts[h]=pts;
    lx.strokeStyle='rgba(244,242,236,.13)';lx.beginPath();pts.forEach((q,i)=>i?lx.lineTo(q[0],q[1]):lx.moveTo(q[0],q[1]));lx.stroke();}
  if(mob){staticKey=`${W}x${H}:${lang}:m`;return;} // no celular as datas e as horas ficam na legenda em HTML
  // legendas das datas: uma coluna alinhada pela direita, logo antes do começo de cada linha
  lx.font=`400 ${10*u}px "Space Grotesk",monospace`;lx.fillStyle='#b3b1ab';lx.textBaseline='middle';lx.textAlign='right';
  const starts=LINES.filter(Ln=>Ln.pts.length);const xr=Math.min(...starts.map(Ln=>Ln.pts[0][0]))-10;
  const xl=Math.max(...starts.map(Ln=>Ln.pts[Ln.pts.length-1][0]))+10; // coluna de reserva, alinhada pela esquerda, depois do fim das linhas
  for(const Ln of starts){const t=Ln.eq?TXT[lang].eq:fmtDay(Ln.doy),w=lx.measureText(t).width,y0=Ln.pts[0][1],y1=Ln.pts[Ln.pts.length-1][1];let done=false;
    for(const dy of [0,-12*u,12*u]){const box={x:xr-w-3,y:y0+dy-8*u,w:w+6,h:16*u};if(xr-w<4||overlaps(box))continue;lx.textAlign='right';label(lx,t,xr,y0+dy);labelBoxes.push(box);done=true;break;}
    if(!done){const sx=Ln.pts[0][0]+2,sy=y0-12*u,box={x:sx-3,y:sy-8*u,w:w+6,h:16*u};if(sx+w<W-4&&!overlaps(box)){lx.textAlign='left';label(lx,t,sx,sy);labelBoxes.push(box);done=true;}} // logo acima do começo da linha
    if(!done)for(const dy of [0,-12*u,12*u]){const box={x:xl-3,y:y1+dy-8*u,w:w+6,h:16*u};if(xl+w>W-4||overlaps(box))continue;lx.textAlign='left';label(lx,t,xl,y1+dy);labelBoxes.push(box);break;}}
  // algarismos das horas, na ponta da linha de junho (a de baixo), se houver espaço
  lx.font=`500 ${10*u}px "Space Grotesk",sans-serif`;lx.fillStyle='#a9a7a1';lx.textAlign='center';
  for(const h in hourPts){const q=hourPts[h][hourPts[h].length-1],w=lx.measureText(ROMAN[h]).width,box={x:q[0]-w/2-2,y:q[1]+6*u,w:w+4,h:14*u};
    if(overlaps(box))continue;lx.textBaseline='top';label(lx,ROMAN[h],q[0],q[1]+8*u);labelBoxes.push(box);}
  staticKey=`${W}x${H}:${lang}`;
}

/* ---- obeliscos: luz de Lambert nas duas faces visíveis, pela direção real do sol ---- */
// normais das faces (leste, norte, cima): de frente para quem olha, a face esquerda está virada para oeste e a direita para leste,
// com um leve giro para o sul e a inclinação do fuste para cima (o obelisco afina)
const NL=[-0.9,-0.3,0.31],NR=[0.9,-0.3,0.31];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function faceTone(n,S,day,k){
  // luz ambiente do céu: a face esquerda recebe um pouco mais, para os obeliscos não ficarem chapados contra a luz
  const amb=n===NL?.30:.22;
  if(!day)return amb*.95;
  const sv=[Math.sin(S.az)*Math.cos(S.alt),Math.cos(S.az)*Math.cos(S.alt),Math.sin(S.alt)];
  const lam=Math.max(0,dot(n,sv));return amb+(.94-amb)*Math.min(1,lam*1.25)*(.6+.4*k); // tons dentro da faixa do logo
}
const tone=(v,b=1)=>{const q=Math.round(Math.min(1,v)*255*b);return `rgb(${q},${q},${Math.round(q*.985)})`};
function obelisk(X,h,tl,tr){
  const [bx,by]=G(X,0),wb=86*s,wt=60*s,top=by-h*s,tp=top-62*s;
  x.fillStyle=tone(tl);x.beginPath();x.moveTo(bx-wb/2,by);x.lineTo(bx,by);x.lineTo(bx,tp);x.lineTo(bx-wt/2,top);x.fill();
  x.fillStyle=tone(tr);x.beginPath();x.moveTo(bx,by);x.lineTo(bx+wb/2,by);x.lineTo(bx+wt/2,top);x.lineTo(bx,tp);x.fill();
}
/* ---- sombra com o desenho do próprio obelisco: fuste afinando e a ponta da pirâmide ---- */
function shadowPoly(X,h,S,clampK){
  const a=S.az+Math.PI,ex=Math.sin(a),ez=Math.cos(a),nx=ez,nz=-ex,cot=1/Math.tan(S.alt),u=R*UNIT*cot*clampK;
  const wb=43*s,wt=30*s,L1=h*u,L2=(h+62)*u;
  return [G(X+nx*wb,nz*wb),G(X+ex*L1+nx*wt,ez*L1+nz*wt),G(X+ex*L2,ez*L2),G(X+ex*L1-nx*wt,ez*L1-nz*wt),G(X-nx*wb,-nz*wb)];
}
function fillPoly(P){x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fill();}
function shadows(S){
  const cot=1/Math.tan(S.alt),full=R*UNIT*cot*382,clampK=Math.min(1,R*1.35/full);
  const polys=[shadowPoly(-45*s,245,S,clampK),shadowPoly(45*s,320,S,clampK)];
  // penumbra: a borda se abre com a distância (o sol não é um ponto); desenho uma versão difusa e depois o núcleo
  const pen=Math.min(6,1+full*clampK/R*4);
  x.save();x.filter=`blur(${pen.toFixed(1)}px)`;x.fillStyle='rgba(0,0,0,.45)';polys.forEach(fillPoly);x.restore();
  x.save();x.filter='blur(0.6px)';polys.forEach(P=>{const b0=P[0],tp=P[2],g=x.createLinearGradient(b0[0],b0[1],tp[0],tp[1]);
    g.addColorStop(0,'rgba(0,0,0,.92)');g.addColorStop(1,'rgba(0,0,0,.62)');x.fillStyle=g;fillPoly(P);});x.restore();
}
function sky(alt,az,Rs){const ce=Math.cos(alt);return [cx+Math.sin(az)*ce*Rs,cy-Math.cos(az)*ce*Rs*sq-Math.sin(alt)*Rs*0.78];}

/* ---- rolagem → (dia, hora): o sol fica na hora da seção e viaja no fim dela ---- */
function goal(){
  const y=scrollY+innerHeight*0.45;let i=0;
  for(let k=0;k<SECT.length;k++){if(SECT[k].el&&SECT[k].el.offsetTop<=y)i=k;}
  const a=SECT[i],b=SECT[Math.min(i+1,SECT.length-1)];
  if(a===b)return {doy:a.doy,h:a.h,i};
  let t=(y-a.el.offsetTop)/Math.max(1,b.el.offsetTop-a.el.offsetTop);t=Math.min(1,Math.max(0,(t-0.55)/0.45));
  t=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  return {doy:a.doy+(b.doy-a.doy)*t,h:a.h+(b.h-a.h)*t,i};
}

/* ---- seção atual: menu (aria-current) e um único aviso por troca de seção ---- */
const navLinks=[...document.querySelectorAll('.secnav a,.dialkey a')];let curSec=-1,liveTimer=0;
function setSection(i){
  if(i===curSec)return;curSec=i;
  const id=SECT[Math.min(i,4)].id;
  navLinks.forEach(a=>a.setAttribute('aria-current',String(a.getAttribute('href')==='#'+id)));
  clearTimeout(liveTimer);
  liveTimer=setTimeout(()=>{$('live').textContent=TXT[lang].live(TXT[lang].menu[id]);},900);
  dirty=true;
}

const hud={t:$('hT'),a:$('hA'),h:$('hint')};let lastKey='';
let onScreen=true;new IntersectionObserver(es=>{onScreen=es[0].isIntersecting;dirty=true;}).observe(skyEl);
function frame(){
  requestAnimationFrame(frame);
  root.classList.toggle('scrolled',scrollY>8);
  if(!W||!onScreen)return;
  const g0=goal();setSection(Math.min(g0.i,4));
  const k0=reduce?1:0.12,dd=g0.doy-T.doy,dh=g0.h-T.h;
  if(Math.abs(dd)>1e-3||Math.abs(dh)>1e-4){T.doy+=dd*k0;T.h+=dh*k0;dirty=true;}
  const key=`${T.doy.toFixed(3)}|${T.h.toFixed(4)}|${hover?hover.id:''}|${lang}|${W}|${H}|${curSec}`;
  if(!dirty&&key===lastKey)return; // nada mudou: não redesenha
  lastKey=key;dirty=false;
  if(!staticKey)buildStatic();
  const S=sun(at(T.doy,T.h)),day=S.alt>rad(1),k=day?Math.min(1,Math.sin(S.alt)*1.5+.15):0,Tx=TXT[lang];
  x.setTransform(DPR,0,0,DPR,0,0);x.clearRect(0,0,W,H);
  // chão: recebe a luz do sol (mais forte do lado dele)
  {const sx=cx+(day?Math.sin(S.az)*R*.35:0),sy=cy-(day?Math.cos(S.az)*R*.35*sq:0),v=day?.07+.13*k:.045,gg=x.createRadialGradient(sx,sy,0,cx,cy,R*1.12);
   const col=a=>`rgba(${Math.round(244*v)},${Math.round(242*v)},${Math.round(236*v)},${a})`;gg.addColorStop(0,col(1));gg.addColorStop(.85,col(.7));gg.addColorStop(1,col(0));
   x.save();x.translate(cx,cy);x.scale(1,sq);x.translate(-cx,-cy);x.fillStyle=gg;x.beginPath();x.arc(cx,cy,R*1.12,0,7);x.fill();x.restore();}
  // trajetória do sol no céu, no dia atual
  x.setLineDash([1,6]);x.strokeStyle='rgba(244,242,236,.18)';x.lineWidth=1;x.beginPath();let f=true;
  for(let h=4;h<=20;h+=1/6){const p=sun(at(T.doy,h));if(p.alt<0){f=true;continue;}const q=sky(p.alt,p.az,R*1.15);f?x.moveTo(q[0],q[1]):x.lineTo(q[0],q[1]);f=false;}
  x.stroke();x.setLineDash([]);
  x.drawImage(layer,0,0,W,H);
  if(day)shadows(S);
  // menu do mostrador
  hover=null;
  MENU.forEach((m,i)=>{if(!m.q)return;const q=m.q;const near=mouse&&Math.hypot(mouse[0]-q[0],mouse[1]-q[1])<44*u;if(near)hover=m;
    const on=near||g0.i===i+1;
    x.fillStyle=on?'#f4f2ec':'#8f8d87';x.beginPath();x.arc(q[0],q[1],on?4.5:3,0,7);x.fill();
    x.textAlign='center';x.textBaseline='alphabetic';
    if(mob){x.font=`400 ${17*u}px "Instrument Serif",serif`;x.fillStyle=on?'#f4f2ec':'#c9c7c1';label(x,m.r,q[0],q[1]-11);return;} // celular: só o algarismo; o nome está na legenda logo abaixo
    x.font=`500 ${12*u}px "Space Grotesk",sans-serif`;x.letterSpacing=`${2.5*u}px`;x.fillStyle=on?'#f4f2ec':'#c9c7c1';
    label(x,Tx.menu[m.id],q[0],q[1]-16*u);
    x.font=`400 ${10*u}px "Space Grotesk",monospace`;x.letterSpacing='1px';x.fillStyle=on?'#d2d0ca':'#a9a7a1';label(x,`${m.r}, ${fmtDay(m.doy)}`,q[0],q[1]-31*u);x.letterSpacing='0px';});
  // sol: fica atrás dos obeliscos quando está ao norte (no fundo da cena)
  const drawSun=()=>{if(!day)return;const q=sky(S.alt,S.az,R*1.15),r=5+6*k,gr=x.createRadialGradient(q[0],q[1],0,q[0],q[1],r*5);
    gr.addColorStop(0,'rgba(255,252,240,1)');gr.addColorStop(.2,'rgba(244,242,236,.45)');gr.addColorStop(1,'rgba(244,242,236,0)');x.fillStyle=gr;x.beginPath();x.arc(q[0],q[1],r*5,0,7);x.fill();};
  const north=Math.cos(S.az)>0;if(north)drawSun();
  // contato com o chão: uma faixa escura fina sob a base (oclusão), mais marcada com o sol alto
  const bq=G(0,0);x.fillStyle=`rgba(0,0,0,${day?.35+.35*k:.3})`;x.beginPath();x.ellipse(bq[0],bq[1]+4*s,150*s,10*s,0,0,7);x.fill();
  const tl=faceTone(NL,S,day,k),tr=faceTone(NR,S,day,k);
  obelisk(-45*s,245,tl*.95,tr*.95);obelisk(45*s,320,tl,tr);
  x.fillStyle=tone(day?.36+.28*k:.30);x.fillRect(bq[0]-136*s,bq[1],272*s,8*s);
  if(!north)drawSun();
  // metadados
  const real=g0.i===0&&scrollY<innerHeight*0.3;
  hud.t.textContent=`${fmtDay(T.doy)}, ${fmtH(T.h)} ${Tx.rio}`+(real?'':', '+Tx.sim);
  hud.a.textContent=day?Tx.alt(Math.round(deg(S.alt))):Tx.night;
  hud.h.textContent=hover?Tx.on(Tx.menu[hover.id].toLowerCase()):Tx.idle;
  c.style.cursor=hover?'pointer':'default';
}
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();mouse=[e.clientX-r.left,e.clientY-r.top];dirty=true;});
c.addEventListener('pointerleave',()=>{mouse=null;dirty=true;});
c.addEventListener('click',e=>{
  if(!hover&&mob){const r=c.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;let best=null,bd=40;MENU.forEach(m=>{if(!m.q)return;const d=Math.hypot(px-m.q[0],py-m.q[1]);if(d<bd){bd=d;best=m;}});if(best)hover=best;}
  if(hover)hover.el.scrollIntoView({behavior:reduce?'auto':'smooth'});});
new ResizeObserver(layout).observe(c);
document.fonts&&document.fonts.ready.then(()=>{staticKey='';dirty=true;});
requestAnimationFrame(frame);
}
