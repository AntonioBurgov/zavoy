import {steps} from './steps.js?v=2';
const $=id=>document.getElementById(id),$$=(s,r=document)=>[...r.querySelectorAll(s)],one=s=>document.querySelector(s);
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const store={get(k){try{return JSON.parse(localStorage.getItem('zavoy-'+k))}catch{return null}},set(k,v){try{localStorage.setItem('zavoy-'+k,JSON.stringify(v))}catch{}}};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IC=p=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`,ARR=IC('M5 12h14m-6-6 6 6-6 6');
const COLF={titan:'linear-gradient(135deg,#e3e5e8,#83878e)',grafit:'linear-gradient(135deg,#5b606a,#24272c)',zlato:'linear-gradient(135deg,#f0c695,#9a6233)',cheren:'#0b0b0d'},COLL={izgrev:['#ff5a2a','#ffb43c'],ezero:['#1c56d8','#5fc2ff'],bor:['#0f5a44','#7fc79a'],opusheno:['#565c66','#aab0b8']};
{const u=new URL(location.href),w=u.searchParams.get('lang');if(w==='en'||w==='bg'){store.set('lang',w);u.searchParams.delete('lang');history.replaceState(null,'',u)}}   // ?lang=en отваря направо английския
let lang=store.get('lang')==='en'?'en':'bg',t=TXT[lang],E=null,S=-1,cur={id:'serpentina',f:'titan',l:'ezero',e:''},worn='serpentina',tint='izgrev',apart=false,view='bag',code=store.get('code')===CODE?CODE:'',msg='';
let bag=(store.get('bag')||[]).filter(b=>ITEMS[b.id]&&COLF[b.f]&&COLL[b.l]&&b.q>0);
const eur=n=>{n=n%1?n.toFixed(2):String(n);return lang==='en'?'€'+n:n.replace('.',',')+'\u00a0€'},nm=id=>NAMES[id][lang==='en'?1:0],two=(el,a)=>el.innerHTML=a.map(s=>`<span class="ln">${s}</span>`).join(' ');
const radio=(el,keys,on,html,label)=>{el.innerHTML=keys.map(k=>`<button type="button" role="radio" aria-checked="${k===on}" tabindex="${k===on?0:-1}" data-k="${k}" ${html(k)}</button>`).join('');if(label)el.setAttribute('aria-label',label)};
const check=b=>$$('[role=radio]',b.parentNode).forEach(x=>{x.setAttribute('aria-checked',x===b);x.tabIndex=x===b?0:-1});

/* ---- текстове ---- */
function render(){
  t=TXT[lang];document.documentElement.lang=lang;document.title=t.title;$$('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);$$('[data-l]').forEach(e=>e.setAttribute('aria-label',t[e.dataset.l]));
  const hs=['#studio','#kolekciya','#stakla','#myarka'];$('nav').innerHTML=$('menuN').innerHTML=t.nav.map((n,i)=>`<a href="${hs[i]}">${n}</a>`).join('');$('lang').textContent=lang==='bg'?'EN':'БГ';$('lang').setAttribute('aria-label',t.other);$('lang2').textContent=t.other;
  two($('h1'),t.h1);radio($('pick'),WEAR,worn,k=>`class="pk"><span><img src="img/pick-${k}.webp" alt="" width="240" height="146"></span>${nm(k)}`,t.pick);see();
  radio($('swF'),Object.keys(COLF),cur.f,k=>`class="s" style="--c:${COLF[k]}" aria-label="${t.fr[k]}"><i></i>`,t.frame);radio($('swL'),Object.keys(COLL),cur.l,k=>`class="s" style="--c:linear-gradient(${COLL[k]})" aria-label="${t.ln[k]}"><i></i>`,t.lens);panel();
  $('shelves').innerHTML=[0,3].map(o=>`<div class="shelf">${Object.keys(ITEMS).slice(o,o+3).map((k,i)=>`<article class="item ${(o+i)%2?'ev':'od'}" data-id="${k}"><button class="ph" data-see aria-label="${nm(k)}: ${t.view}"><img src="img/shelf-${k}.webp" alt="" loading="lazy" width="1200" height="600"></button><span class="bd"></span><div class="tx2"><h3>${nm(k)}<em>${eur(ITEMS[k].p)}</em></h3><p>${ITEMS[k].m[lang==='en'?1:0]}</p><button class="plus" data-add aria-label="${t.quick}: ${nm(k)}">${IC('M12 5v14M5 12h14')}</button></div></article>`).join('')}</div>`).join('');
  two($('ltT'),t.lt);radio($('lsel'),Object.keys(COLL),tint,k=>`><i style="--c:linear-gradient(${COLL[k]})"></i>${t.ln[k]}`,t.lens);tintTo(tint);$('lz').setAttribute('aria-label',t.lens);
  two($('ftT'),t.ft);$('fits').innerHTML=Object.keys(ITEMS).map(k=>`<li data-id="${k}"><svg viewBox="-82 -26 164 56" aria-hidden="true"><path class="le" d="${OUT[k][1]}"/><path class="fr" fill-rule="evenodd" d="${OUT[k][0]}"/><path class="fc a" d="M0 -25V29"/><path class="fc b" d="M0 -25V29"/></svg><h3>${nm(k)}<span></span></h3><p>${ITEMS[k].w} ${t.mm}, ${ITEMS[k].g} ${t.fg}</p></li>`).join('');fit();
  two($('qT'),t.q);$('faq').innerHTML=t.faq.map((f,i)=>`<button class="q" aria-expanded="${!i}" aria-controls="a${i}">${f[0]}${IC('M12 5v14M5 12h14')}</button><div class="an${i?'':' on'}" id="a${i}"><div><p>${f[1]}</p></div></div>`).join('');
  two($('footT'),t.foot);$('mailI').placeholder=t.mail;$('mailI').setAttribute('aria-label',t.mail);$('mailB').textContent=t.mailB;$('mailM').textContent='';$('spin').setAttribute('aria-label',`${t.spin}: ${nm(cur.id)}`);$('no3d').textContent=t.no3d;count();if($('bagD').open)side();
}
document.addEventListener('keydown',e=>{const b=e.target.closest?.('[role=radio]'),d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!b||!d)return;e.preventDefault();const a=$$('[role=radio]',b.parentNode),n=a[(a.indexOf(b)+d+a.length)%a.length];n.focus();n.click()},true);

/* ---- начало ---- */
const see=()=>$('heroSee').innerHTML=`<b>${nm(worn)}</b><em>${eur(ITEMS[worn].p)}</em>${ARR}<span hidden>${t.see}</span>`;
$('pick').onclick=e=>{const b=e.target.closest('.pk');if(!b)return;check(b);worn=b.dataset.k;see();E?.wear(worn,ITEMS[worn].l);choose(worn)};
$('heroSee').onclick=()=>{choose(worn);jump()};
/* ---- студио ---- */
const price=()=>ITEMS[cur.id].p+(cur.e?ENGRAVE:0);
function panel(){$('mName').textContent=nm(cur.id);$('mNote').textContent=`${ITEMS[cur.id].m[lang==='en'?1:0]}, ${ITEMS[cur.id].w} ${t.mm}`;$('fN').textContent=t.fr[cur.f];$('lN').textContent=t.ln[cur.l];$('eN').textContent=cur.e?t.engN(eur(ENGRAVE)):t.engP;$('addB').innerHTML=`<span>${t.add}</span><em>${eur(price())}</em>`;$('apart').lastElementChild.textContent=apart?t.joinB:t.apart;$('apart').setAttribute('aria-pressed',apart);$('apart').setAttribute('aria-label',apart?t.joinB:t.apart)}
function choose(id,x){const i=ITEMS[id];cur.id=id;cur.f=x?.f||i.f;cur.l=x?.l||i.l;E?.setF(cur.f);E?.setL(cur.l);E?.model(id);E?.engrave(cur.e);apart=false;E?.explode(0);for(const[w,k]of[['swF',cur.f],['swL',cur.l]]){const b=one(`#${w} [data-k=${k}]`);b&&check(b)}panel()}
$('swF').onclick=e=>{const b=e.target.closest('.s');if(b){check(b);cur.f=b.dataset.k;E?.setF(cur.f);E?.engrave(cur.e);panel()}};
$('swL').onclick=e=>{const b=e.target.closest('.s');if(b){check(b);cur.l=b.dataset.k;E?.setL(cur.l);panel()}};
const step=d=>{const k=Object.keys(ITEMS);choose(k[(k.indexOf(cur.id)+d+k.length)%k.length])};$('prevM').onclick=()=>step(-1);$('nextM').onclick=()=>step(1);
$('apart').onclick=()=>{apart=!apart;E?.focus(0);E?.explode(apart);panel()};
$('eng').oninput=()=>{const v=[...$('eng').value.toUpperCase()].filter(c=>/[\p{L}\d]/u.test(c)).slice(0,3).join('');$('eng').value=v;cur.e=v;E?.engrave(v);panel()};
$('eng').onfocus=()=>{apart=false;panel();E?.focus(1)};$('eng').onblur=()=>E?.focus(0);
$('panel').onsubmit=e=>{e.preventDefault();$('eng').blur();add({id:cur.id,f:cur.f,l:cur.l,e:cur.e});openBag()};
{let on=false,x=0,y=0,far=0;const s=$('spin');s.onpointerdown=e=>{on=true;x=e.clientX;y=e.clientY;far=0;try{s.setPointerCapture(e.pointerId)}catch{}if(E){E.st.drag=true;E.st.vy=E.st.vp=0}};s.onpointermove=e=>{if(!on)return;const dx=e.clientX-x,dy=e.clientY-y;x=e.clientX;y=e.clientY;far+=Math.abs(dx);E?.drag(dx,e.pointerType==='mouse'?dy:0)};s.onpointerup=s.onpointercancel=()=>{on=false;if(E)E.st.drag=false};
 // плъзгане настрани върти очилата и не мести страницата
 let tx=0,ty=0,side=null;s.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;side=null},{passive:true});s.addEventListener('touchmove',e=>{const dx=Math.abs(e.touches[0].clientX-tx),dy=Math.abs(e.touches[0].clientY-ty);if(side===null&&dx+dy>6)side=dx>dy;if(side!==false){e.stopPropagation();if(side&&e.cancelable)e.preventDefault()}},{passive:false});
 s.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();E?.turn(d*1.6)}}}

/* ---- един скрол: s върви от 0 (портрет) до 1 (в стъклото), прескача на 2 и излиза в студиото при 3 ---- */
// span: в тази част от скрола гледката стои на цял екран
let hold=0;const span=()=>worn==='serpentina'&&E?.V.hold?[.514,.794]:[.42,.80];
const stageEl=$('stage'),root=document.documentElement;let lean=0;
function show(el,o){el.style.opacity=o;el.style.visibility=o<.01?'hidden':'visible'}
function stage(){const r=stageEl.getBoundingClientRect(),w=clamp(-r.top/(r.height-innerHeight)),[a,b]=span(),h0=clamp((w-a)/(b-a)),s=w<=b?Math.min(1,w/a):2+(w-b)/(1-b);if(Math.abs(s-S)+Math.abs(h0-hold)<.0003)return;S=s;hold=h0;E?.progress(s,h0);
  const h=1-sm(0,.22,s);show($('hero'),h);show($('pickW'),h);one('.pin').style.setProperty('--h',h);$('hero').style.transform=`translateX(${-(1-h)*40}px)`;show($('studio'),sm(2.72,.0+2.97,s));}
steps(stageEl,{stops:[0,1],ms:i=>i&&worn==='serpentina'&&E?.V.hold?5800:4300});
const jump=(i=1)=>{const y=stageEl.getBoundingClientRect().top+scrollY+(stageEl.offsetHeight-innerHeight)*i;go(y)};
function go(y){const far=Math.abs(y-scrollY)>innerHeight*1.6;if(!far&&!calm.matches)return scrollTo({top:y,behavior:'smooth'});if(calm.matches)return scrollTo({top:y,behavior:'instant'});const m=[$('main'),$('foot')];Promise.all(m.map(x=>x.animate({opacity:[1,0]},{duration:200,fill:'forwards'}).finished)).then(()=>{scrollTo({top:y,behavior:'instant'});frame();m.forEach(x=>{x.getAnimations().forEach(a=>{if(!(a instanceof CSSTransition))a.cancel()});x.animate({opacity:[0,1]},{duration:450,easing:'ease-out'})})})}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();$('menu').close();const h=a.hash;if(h==='#studio'){if(S<.05&&!calm.matches){dispatchEvent(new WheelEvent('wheel',{deltaY:120,bubbles:true,cancelable:true}));return}return jump()}const el=one(h);go(el.getBoundingClientRect().top+scrollY);if(a.classList.contains('skip')){const f=el.querySelector('h2');f.tabIndex=-1;f.focus({preventScroll:true})}});
let ly=0,q=false;function frame(){q=false;const y=scrollY,end=stageEl.offsetHeight-innerHeight;stage();$('top').classList.toggle('solid',y>end+60);const ride=S>.3&&S<2.7;$('top').classList.toggle('hide',ride||y>end+60&&y>ly+2||y>end+60&&$('top').classList.contains('hide')&&y>ly-6);const v=y>end?clamp((y-ly)/40,-1,1):0;if(y>end+20){lean+=(-Math.abs(v)*12-lean)*.25;root.style.setProperty('--lean',lean.toFixed(1));clearTimeout(frame.t);frame.t=setTimeout(function b(){lean*=.7;root.style.setProperty('--lean',lean.toFixed(1));if(lean<-.2)frame.t=setTimeout(b,30)},60)}ly=y}
addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(frame)}},{passive:true});
let rw=innerWidth;addEventListener('resize',()=>{S=-1;frame();E?.fit();lens()});
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{if(S<1)E?.pointer(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1)},{passive:true});
new IntersectionObserver(([e])=>{if(!E||$('bagD').open)return;e.isIntersecting?E.go():E.halt()}).observe(stageEl);

/* ---- колекция ---- */
$('shelves').onclick=e=>{const a=e.target.closest('.item');if(!a)return;const id=a.dataset.id;if(e.target.closest('[data-add]')){add({id,f:ITEMS[id].f,l:ITEMS[id].l,e:''});openBag()}else if(e.target.closest('[data-see]')){choose(id);jump()}};

/* ---- стъкла ---- */
{const d=OUT.serpentina[1].split('Z')[0],P=[...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(m=>[+m[1],+m[2]]),X=P.map(p=>p[0]),Y=P.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y);const mk=(a,b)=>'M'+P.map(p=>`${((p[0]-x0)/(x1-x0)*a).toFixed(3)} ${((p[1]-y0)/(y1-y0)*b).toFixed(3)}`).join('L')+'Z';$('lensClipP').setAttribute('d',mk(1,1));$('lzP').setAttribute('d',mk(100,50))}
const pos={x:.5,y:.42};function lens(){const v=$('view'),W=v.clientWidth,H=v.clientHeight,l=$('lz'),w=l.offsetWidth,h=l.offsetHeight,i=l.querySelector('img'),x=pos.x*W,y=pos.y*H;l.style.setProperty('--x',x+'px');l.style.setProperty('--y',y+'px');const z=1.05;i.style.cssText=`width:${W*z}px;height:${H*z}px;left:${w/2-x*z}px;top:${h/2-y*z}px`;l.setAttribute('aria-valuenow',Math.round(pos.x*100))}
{const v=$('view');let on=false;const mv=e=>{const r=v.getBoundingClientRect();pos.x=clamp((e.clientX-r.x)/r.width,.08,.92);pos.y=clamp((e.clientY-r.y)/r.height,.1,.9);lens()};v.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||on)mv(e)});v.addEventListener('pointerdown',e=>{on=true;mv(e)});for(const n of['pointerup','pointercancel'])v.addEventListener(n,()=>on=false);$('lz').onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();pos.x=clamp(pos.x+d[0]*.05,.08,.92);pos.y=clamp(pos.y+d[1]*.06,.1,.9);lens()}}}
function tintTo(k){tint=k;const l=$('lz').style;l.setProperty('--a',COLL[k][0]);l.setProperty('--b',COLL[k][1]);const d=t.ld[k];$('ld').innerHTML=`${d[1]}<b>${d[2]}</b>`}
$('lsel').onclick=e=>{const b=e.target.closest('button');if(b){check(b);tintTo(b.dataset.k)}};

/* ---- мярка ---- */
function fit(){const v=+$('fw').value;$('fwO').innerHTML=`${v}<small>${t.mm}</small>`;$('fw').style.setProperty('--k',(v-126)/32*100+'%');let best=null,bd=99;$$('#fits li').forEach(l=>{const d=ITEMS[l.dataset.id].w-v,s=d<-5?0:d>6?2:1;l.dataset.s=s;l.querySelector('h3 span').textContent=t.fit[s];l.querySelector('.a').style.transform=`translateX(${-v/2}px)`;l.querySelector('.b').style.transform=`translateX(${v/2}px)`;if(Math.abs(d-1)<bd){bd=Math.abs(d-1);best=l.dataset.id}});$('best').textContent=t.best(nm(best))}
$('fw').oninput=fit;
$('faq').onclick=e=>{const b=e.target.closest('.q');if(!b)return;const on=b.getAttribute('aria-expanded')!=='true';$$('.q').forEach(x=>{const o=x===b&&on;x.setAttribute('aria-expanded',o);x.nextElementSibling.classList.toggle('on',o)})};
const MAIL=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;$('mail').onsubmit=e=>{e.preventDefault();const i=$('mailI'),ok=MAIL.test(i.value.trim());i.setAttribute('aria-invalid',!ok);$('mailM').textContent=ok?t.mailOk:t.mailE;ok?i.value='':i.focus()};

/* ---- торба и калъф ---- */
const toast=m=>{$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.remove('on'),2200)};
const count=()=>{const n=bag.reduce((a,b)=>a+b.q,0);$('bagN').textContent=n;$('bagBtn').setAttribute('aria-label',`${t.bag}: ${n}`)},save=()=>{store.set('bag',bag);store.set('code',code);count()};
function add(x){const l=bag.find(b=>b.id===x.id&&b.f===x.f&&b.l===x.l&&b.e===x.e);l?l.q=Math.min(9,l.q+1):bag.push({...x,q:1});if(l){bag.splice(bag.indexOf(l),1);bag.push(l)}save();$('bagN').classList.remove('bump');void $('bagN').offsetWidth;$('bagN').classList.add('bump')}
const cost=b=>(ITEMS[b.id].p+(b.e?ENGRAVE:0))*b.q,sum=()=>{const s=bag.reduce((a,b)=>a+cost(b),0),d=code?Math.round(s*10)/100:0;return{s,d,t:Math.round((s-d)*100)/100}};
let kept=null;const GL=$('gl');
function openBag(){if($('bagD').open)return;view='bag';msg='';side();$('bagD').showModal();const b=bag.at(-1);if(E&&b){kept={...cur};E.setF(b.f);E.setL(b.l);E.engrave(b.e);E.explode(0);E.focus(0);$('caseV').replaceChildren();Promise.all([E.model(b.id)]).then(()=>$('bagD').open&&E.pack($('caseV')))}else $('caseV').innerHTML=b?`<img src="img/shelf-${b.id}.webp" alt="">`:`<img src="img/shelf-serpentina.webp" alt="" style="opacity:.35">`}
$('bagBtn').onclick=openBag;
function unbag(){if($('bagD').open)return;if(E&&GL.parentNode!==$('cv')){E.unpack($('cv'));if(kept)choose(kept.id,kept);S=-1;stage();if(stageEl.getBoundingClientRect().bottom<0)E.halt()}}$('bagD').addEventListener('close',unbag);
const sums=()=>{const c=sum();return`<div class="sum">${c.d?`<div><span>${t.disc}</span><span>-${eur(c.d)}</span></div>`:''}<div><span>${t.ship}</span><span>${t.free}</span></div><div class="t"><span>${t.total}</span><span id="tot">${eur(c.t)}</span></div></div>`};
function side(){const s=$('side');
  if(view==='done')s.innerHTML=`<div class="mt"><h2 tabindex="-1">${t.dn[0]}</h2><p>${t.dn[1]}</p><button class="cta" data-x><span>${t.again}</span></button></div>`;
  else if(!bag.length)s.innerHTML=`<div class="mt"><h2 tabindex="-1">${t.empty[0]}</h2><p>${t.empty[1]}</p><button class="cta" data-col><span>${t.toCol}</span>${ARR}</button></div>`;
  else if(view==='form')s.innerHTML=`<button class="bk" data-back>${IC('M19 12H5m6-6-6 6 6 6')}${t.back}</button><h2 tabindex="-1">${t.ot}</h2><form id="of" novalidate style="display:contents">${t.fields.map(f=>`<div class="f"><label for="o-${f[0]}">${f[1]}</label><input id="o-${f[0]}" name="${f[0]}" type="${f[3]}" autocomplete="${f[2]}" aria-describedby="e-${f[0]}"><small id="e-${f[0]}"></small></div>`).join('')}${sums()}<button class="cta"><span>${t.send}</span></button></form>`;
  else s.innerHTML=`<h2 tabindex="-1">${t.bag}</h2><div>${bag.map((b,i)=>`<div class="li" data-i="${i}"><img src="img/shelf-${b.id}.webp" alt="" width="1200" height="600"><div><b>${nm(b.id)}</b><small>${t.fr[b.f]}, ${t.ln[b.l].toLowerCase()}${b.e?`<br>${t.engL(esc(b.e))}`:''}</small></div><em>${eur(cost(b))}</em><div class="qt"><button data-q="-1" aria-label="${t.less}">−</button><span>${b.q}</span><button data-q="1" aria-label="${t.more}">+</button></div><button class="rm" data-rm>${t.rem}</button></div>`).join('')}</div><form class="code" id="cf"><input id="cI" value="${code}" placeholder="${t.code}" aria-label="${t.code}" autocapitalize="characters" autocomplete="off"><button>${t.apply}</button><small role="status">${msg||(code?t.codeOk:t.try)}</small></form>${sums()}<button class="cta" data-form><span>${t.order}</span>${ARR}</button>`;if(E)$$('.li',s).forEach(l=>{const b=bag[l.dataset.i];E.shoot(b).then(u=>{if(u&&l.isConnected)l.querySelector('img').src=u}).catch(()=>{})})}
$('side').addEventListener('click',e=>{const c=s=>e.target.closest(s);if(c('[data-col]')){$('bagD').close();unbag();return go($('kolekciya').getBoundingClientRect().top+scrollY)}if(c('[data-form]')){view='form';side();$('side').scrollTop=0;return $('o-name').focus()}if(c('[data-back]')){view='bag';return side()}const l=c('.li');if(!l)return;const i=+l.dataset.i,q=c('[data-q]');if(q){bag[i].q=Math.min(9,bag[i].q+ +q.dataset.q);if(bag[i].q<1)bag.splice(i,1)}else if(c('[data-rm]'))bag.splice(i,1);else return;save();side();$('side').querySelector('h2')?.focus({preventScroll:true})});
$('side').addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='cf'){const v=$('cI').value.trim().toUpperCase();code=v===CODE?CODE:'';msg=code?t.codeOk:v?t.codeE:'';save();return side()}
  let bad=null;for(const f of t.fields){const i=$('o-'+f[0]),v=i.value.trim();let m=!v?t.need:f[0]==='mail'&&!MAIL.test(v)?t.badM:f[0]==='phone'&&v.replace(/\D/g,'').length<8?t.badP:'';$('e-'+f[0]).textContent=m;i.setAttribute('aria-invalid',!!m);if(m)bad||=i}if(bad)return bad.focus();bag=[];code='';view='done';save();side();$('side').querySelector('h2').focus()});
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]')){d.close();if(d.id==='bagD')unbag()}}));
$('menuBtn').onclick=()=>$('menu').showModal();$('lang').onclick=$('lang2').onclick=()=>{lang=lang==='bg'?'en':'bg';store.set('lang',lang);render();$('menu').close()};
// Safari понякога не праща click след плъзгане
{let x,y,el,tm,done=0;addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;el=e.target.closest('button,a');tm=performance.now()},{passive:true,capture:true});addEventListener('click',()=>done=performance.now(),true);addEventListener('touchend',e=>{const c=e.changedTouches[0],b=el;if(!b||Math.hypot(c.clientX-x,c.clientY-y)>9||performance.now()-tm>500)return;const t0=performance.now();setTimeout(()=>{if(done<t0&&b.isConnected)b.click()},380)},{passive:true,capture:true})}

render();frame();lens();new ResizeObserver(lens).observe($('view'));
import('./engine.js?v=8').then(m=>m.engine($('gl'),{base:''})).then(e=>{E=e;E.st.calm=calm.matches;document.body.classList.add('live');S=-1;stage();if(worn!=='serpentina')E.wear(worn,ITEMS[worn].l);if(cur.id!=='serpentina')choose(cur.id,cur);(window.requestIdleCallback||setTimeout)(()=>{E.warm();calm.matches||navigator.connection?.saveData||E.clips();WEAR.slice(1).forEach(k=>{for(const p of['on','view'])new Image().src=`img/${p}-${k}.webp`})});window.__E=E}).catch(e=>{console.error(e);$('no3d').hidden=false});
