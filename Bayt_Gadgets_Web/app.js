(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], D=window.DATA;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- sound ---------- */
const music=$('#music'), sound=$('#sound'); let ac, wanted=true, ramp;
function fadeTo(v){clearInterval(ramp);ramp=setInterval(()=>{const d=v-music.volume;if(Math.abs(d)<.02){music.volume=v;clearInterval(ramp);if(!v)music.pause()}else music.volume+=Math.sign(d)*.015},60)}
function play(){music.volume=0;music.play().then(()=>fadeTo(.12)).catch(()=>{})}
function blip(freqs){if(!wanted)return;ac=ac||new (window.AudioContext||window.webkitAudioContext)();freqs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.07;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.55)})}
sound.onclick=()=>{wanted=!wanted;sound.setAttribute('aria-pressed',wanted);wanted?play():fadeTo(0)};
/* ---------- intro ---------- */
$('h1').innerHTML=[...'BAYT GADGETS'].map((c,i)=>`<span style="--k:${i}" aria-hidden="true">${c===' '?'&nbsp;':c}</span>`).join('');
const xy=(lo,la)=>[(lo-34.3)*20,(32.4-la)*22];
const CITY=[[39.17,21.54],[50.10,26.43],[50.21,26.22],[39.83,21.39],[39.61,24.47],[43.97,26.33],[36.57,28.38],[40.42,21.27],[49.59,25.36],[42.51,18.22],[41.72,27.52],[42.55,16.89],[42.73,18.30]];
const hub=xy(46.68,24.71);
$('#ksa').innerHTML=`<path class="land" d="${window.KSA}"/>`+CITY.map((c,i)=>{const [x,y]=xy(...c),mx=(x+hub[0])/2,my=Math.min(y,hub[1])-45,d=`M${hub} Q${mx},${my} ${x},${y}`;return `<path class="arc" d="${d}" style="animation-delay:${1.6+i*.14}s"/><circle class="city" cx="${x}" cy="${y}" r="3.2" style="animation-delay:${2.8+i*.14}s"/>${calm?'':`<circle r="2" fill="#fff"><animateMotion dur="${3+i%4*.6}s" begin="${3+i*.2}s" repeatCount="indefinite" path="${d}"/></circle>`}`}).join('')+`<circle class="ring" cx="${hub[0]}" cy="${hub[1]}"/><circle cx="${hub[0]}" cy="${hub[1]}" r="6" fill="#F2D492"/>`;
function count(el,to,ms=1800){const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/ms);el.textContent=Math.round(to*(1-(1-k)**3)).toLocaleString('en');if(k<1)requestAnimationFrame(f)})(t0)}
function playIntro(){const m=$('#intro');m.classList.remove('play');void m.offsetWidth;m.classList.add('play');setTimeout(()=>$$('.facts b').forEach(b=>count(b,+b.dataset.n)),2200)}
let started=false;
$('#begin').onclick=()=>{started=true;$('#gate').classList.add('off');sound.hidden=false;play();blip([523,784]);if(!location.hash||location.hash==='#intro')playIntro()};
addEventListener('pointermove',e=>{if(calm)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$$('.dev').forEach(d=>d.style.transform=`translate(${x*d.dataset.d}px,${y*d.dataset.d}px)`)});
/* dust */
const cv=$('#dust'),cx=cv.getContext('2d');const dots=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.8+.4,s:Math.random()*.0004+.0001,p:Math.random()*6}));
function dust(t){if(cv.width!==innerWidth||cv.height!==innerHeight){cv.width=innerWidth;cv.height=innerHeight}cx.clearRect(0,0,cv.width,cv.height);if(!$('#app').classList.contains('on')&&!$('#studio').classList.contains('on'))for(const d of dots){d.y-=d.s;if(d.y<0)d.y=1;cx.fillStyle=`rgba(242,212,146,${.25+.35*Math.sin(t/900+d.p)})`;cx.beginPath();cx.arc(d.x*cv.width,d.y*cv.height,d.r,0,7);cx.fill()}if(!calm)requestAnimationFrame(dust)}requestAnimationFrame(dust);
/* ---------- navigation ---------- */
function press(btn,e){const r=btn.getBoundingClientRect(),s=Math.max(r.width,r.height),i=document.createElement('i');i.className='ripple';i.style.cssText=`width:${s}px;height:${s}px;left:${(e.clientX||r.x+r.width/2)-r.x-s/2}px;top:${(e.clientY||r.y+r.height/2)-r.y-s/2}px`;btn.style.position='relative';btn.style.overflow='hidden';btn.append(i);setTimeout(()=>i.remove(),750)}
function travel(hash,btn,e){press(btn,e);blip([392,587,784]);const w=$('#wipe'),r=btn.getBoundingClientRect();w.style.left=r.x+r.width/2+'px';w.style.top=r.y+r.height/2+'px';w.classList.remove('go');void w.offsetWidth;w.classList.add('go');setTimeout(()=>location.hash=hash,calm?0:650)}
$('#enter').onclick=e=>travel('hub',e.currentTarget,e);
$$('.tool').forEach(b=>{b.onclick=e=>travel(b.dataset.go,b,e);b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.transform=`perspective(900px) rotateY(${((e.clientX-r.x)/r.width-.5)*14}deg) rotateX(${-((e.clientY-r.y)/r.height-.5)*14}deg)`};b.onpointerleave=()=>b.style.transform=''});
const player=$('#player'),story=$('#story');
$('#watch').onclick=()=>{blip([523,784]);fadeTo(0);player.showModal();story.currentTime=0;story.play().catch(()=>{})};
$('#close').onclick=()=>player.close();
player.addEventListener('close',()=>{story.pause();if(wanted&&started)play()});
function route(){if(player.open)player.close();window.Studio.stop();const h=location.hash.slice(1)||'intro',studio=['excel','tableau','ml'].includes(h),id=studio?'studio':h==='powerbi'?'app':h==='hub'?'hub':'intro';$$('.screen').forEach(s=>s.classList.toggle('on',s.id===id));scrollTo(0,0);if(studio)window.Studio.open(h);else if(h==='powerbi')openTool(h);else if(h!=='hub'&&started)playIntro()}
addEventListener('hashchange',route);
/* ---------- dashboards ---------- */
const PAGES=[['Overview','الملخص التنفيذي'],['Logistics & Cities','التوصيل والمدن'],['Returns & COD Risk','المرتجعات والمخاطر'],['Customer Loyalty','ولاء العملاء']];
const F={year:'',city:'',pay:''};let page=0;
const NAMES={powerbi:'Power BI',excel:'Excel',tableau:'Tableau'};
function openTool(k){
 const t=window.TOOLS[k],dl=$('#download');
 dl.textContent=t.file?`⤓ Download ${NAMES[k]} file`:`${NAMES[k]} file coming soon`;
 if(t.file){dl.href=t.file;dl.removeAttribute('aria-disabled')}else{dl.removeAttribute('href');dl.setAttribute('aria-disabled','true')}
 $('#nav').innerHTML='';$('#filters').innerHTML='';$('#title').textContent=`${NAMES[k]} Dashboard`;$('#subtitle').textContent='Bayt Gadgets · Saudi Arabia';
 if(k!=='powerbi'){$('#view').innerHTML=t.embed?`<iframe src="${t.embed}" title="${NAMES[k]} dashboard" allowfullscreen></iframe>`:`<div class="grid"><div class="card empty"><h3>${NAMES[k]} dashboard is on the way</h3><p lang="ar" dir="rtl">الملف هيتضاف هنا، وزرار التحميل هيشتغل أول ما تحطه.</p></div></div>`;return}
 $('#nav').innerHTML=PAGES.map((p,i)=>`<button type="button" data-p="${i}">${p[0]}<span lang="ar" dir="rtl">${p[1]}</span></button>`).join('');
 $$('#nav button').forEach(b=>b.onclick=()=>{page=+b.dataset.p;blip([660]);render()});
 const sel=(id,label,opts)=>`<label>${label}<select id="f-${id}"><option value="">All</option>${opts.map(([v,n])=>`<option value="${v}" ${F[id]===String(v)?'selected':''}>${n}</option>`).join('')}</select></label>`;
 const years=[...new Set(D.months.map(m=>m.slice(0,4)))];
 $('#filters').innerHTML=sel('year','Year · السنة',years.map(y=>[y,y]))+sel('city','City · المدينة',D.cities.map((c,i)=>[i,c]))+sel('pay','Payment · الدفع',D.pays.map((c,i)=>[i,c]));
 ['year','city','pay'].forEach(id=>$('#f-'+id).onchange=e=>{F[id]=e.target.value;render()});
 render();
}
/* same definitions as the Power BI measures */
function calc(){
 const ok=o=>(!F.year||D.months[o[0]].startsWith(F.year))&&(F.city===''||o[1]===+F.city)&&(F.pay===''||o[2]===+F.pay);
 const orders=D.O.filter(ok);const items=D.I.filter(i=>ok(D.O[i[0]]));
 const del=orders.filter(o=>o[3]===0), di=items.filter(i=>D.O[i[0]][3]===0);
 return{orders,items,del,di};
}
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0), div=(a,b)=>b?a/b:null;
const group=(a,key)=>{const m=new Map();for(const x of a){const k=key(x);(m.get(k)||m.set(k,[]).get(k)).push(x)}return m};
const money=v=>v==null?'–':v>=1e6?(v/1e6).toFixed(2)+'M':v>=1e3?(v/1e3).toFixed(1)+'K':Math.round(v).toLocaleString('en');
const num=v=>v==null?'–':Math.round(v).toLocaleString('en'), pct=v=>v==null?'–':(v*100).toFixed(1)+'%', two=v=>v==null?'–':v.toFixed(2);
const retRate=a=>div(a.filter(i=>i[4]>=0).length,a.length);
let idx=0;
const card=(cls,title,ar,body)=>`<section class="card ${cls}" style="--i:${idx++}"><h3>${title}<span lang="ar" dir="rtl">${ar}</span></h3>${body}</section>`;
const kpis=list=>`<div class="kpis">${list.map(([l,v,f,cls=''])=>`<section class="card kpi ${cls}" style="--i:${idx++}"><small>${l}</small><b data-v="${v??''}" data-f="${f}">–</b></section>`).join('')}</div>`;
function bars(map,value,fmt=money,sort=true){let r=[...map].map(([k,v])=>[k,value(v)]).filter(x=>x[1]!=null);if(sort)r.sort((a,b)=>b[1]-a[1]);if(!r.length)return'<p>No data for this selection.</p>';const mx=Math.max(...r.map(x=>x[1]))||1;return r.map(([k,v])=>`<div class="bar"><span>${k}</span><div><i style="--w:${v/mx*100}%"></i></div><em>${fmt(v)}</em></div>`).join('')}
function line(points,fmt){const v=points.filter(p=>p[1]!=null);if(!v.length)return'<p>No data for this selection.</p>';const mx=Math.max(...v.map(p=>p[1]))*1.1||1,X=i=>46+i*(730/Math.max(1,v.length-1)),Y=y=>220-y/mx*200;
 return`<svg class="chart" viewBox="0 0 800 250" role="img">${[0,.5,1].map(k=>`<line x1="46" x2="776" y1="${Y(mx*k)}" y2="${Y(mx*k)}" stroke="#EDE6D8"/><text x="0" y="${Y(mx*k)+4}">${fmt(mx*k)}</text>`).join('')}<path class="l" d="M${v.map((p,i)=>X(i)+' '+Y(p[1])).join('L')}"/>${v.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p[1])}" r="3.5"><title>${p[0]}: ${fmt(p[1])}</title></circle>`+(i%Math.ceil(v.length/6)===0?`<text x="${X(i)-16}" y="244">${p[0]}</text>`:'')).join('')}</svg>`}
const table=(head,rows)=>`<div class="scroll"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function render(){
 idx=0;const {orders,items,del,di}=calc();
 $$('#nav button').forEach((b,i)=>b.setAttribute('aria-current',i===page));
 $('#title').textContent=PAGES[page][0];$('#subtitle').textContent='Power BI view · Nov 2024 – Oct 2026 · SAR';
 const rev=sum(di,i=>i[2]),costed=di.filter(i=>i[3]>=0),crev=sum(costed,i=>i[2]),aov=div(rev,del.length),late=div(del.filter(o=>o[4]).length,del.length),ret=retRate(di);
 const monthName=m=>new Date(+m.slice(0,4),+m.slice(5)-1).toLocaleString('en',{month:'short',year:'2-digit'});
 const byMonth=(a,key,val)=>{const g=group(a,key);return D.months.map((m,i)=>g.has(i)?[monthName(m),val(g.get(i))]:null).filter(Boolean)};
 const byPay=group(orders,o=>D.pays[o[2]]);
 let h='';
 if(page===0){
  h=kpis([['NET REVENUE',del.length?rev:null,'money','dark'],['ALL ORDERS',orders.length,'num'],['AVG ORDER VALUE',aov,'num'],['GROSS MARGIN',div(crev-sum(costed,i=>i[3]),crev),'pct'],['RETURN RATE',ret,'pct','bad'],['LATE DELIVERY',late,'pct','bad']])
  +card('w4','Monthly net revenue','الإيرادات شهرياً',line(byMonth(di,i=>D.O[i[0]][0],a=>sum(a,i=>i[2])),money))
  +card('w2 dark','Regions','المناطق',bars(group(di,i=>D.regions[D.O[i[0]][1]].replace(' Region','')),a=>sum(a,i=>i[2])))
  +card('','Revenue by category','الفئات',bars(group(di,i=>D.cats[D.P[i[1]][1]]),a=>sum(a,i=>i[2])))
  +card('','Payment methods','طرق الدفع',table(['Method','Orders','Cancelled','Refused'],[...byPay].map(([k,a])=>[k,num(a.length),num(a.filter(o=>o[3]===1).length),num(a.filter(o=>o[3]===2).length)])));
 }else if(page===1){
  h=kpis([['DELIVERED',del.length,'num'],['CANCELLED',orders.filter(o=>o[3]===1).length,'num'],['REFUSED',orders.filter(o=>o[3]===2).length,'num','bad'],['AVG DELIVERY DAYS',div(sum(orders.filter(o=>o[6]>=0),o=>o[6]),orders.filter(o=>o[6]>=0).length),'two'],['LATE DELIVERY',late,'pct','bad']])
  +card('w4','Monthly late rate','التأخير شهرياً',line(byMonth(del,o=>o[0],a=>div(a.filter(o=>o[4]).length,a.length)),pct))
  +card('w2 dark','Late rate by city','المدن',bars(group(del,o=>D.cities[o[1]]),a=>div(a.filter(o=>o[4]).length,a.length),pct))
  +card('red','Return rate: late vs on time','أثر التأخير',bars(new Map([['Arrived late',di.filter(i=>D.O[i[0]][4])],['On time',di.filter(i=>!D.O[i[0]][4])]]),retRate,pct,false))
  +card('','Orders by status','حالة الطلبات',bars(group(orders,o=>D.stat[o[3]]),a=>a.length,num));
 }else if(page===2){
  const back=items.filter(i=>i[4]>=0);
  h=kpis([['GROSS SALES',sum(di,i=>i[6]),'money'],['DISCOUNTS',sum(di,i=>i[7]),'money'],['RETURNED ITEMS',back.length,'num'],['RETURN RATE',ret,'pct','bad'],['REFUNDS',sum(back,i=>i[5]),'money','bad']])
  +card('w4 red','Return rate by subcategory','الفئات الفرعية',`<div class="scroll">${bars(group(di,i=>D.subs[D.P[i[1]][0]]),retRate,pct)}</div>`)
  +card('w2 dark','Return reasons','أسباب الإرجاع',bars(group(back,i=>D.reasons[i[4]]),a=>a.length,num))
  +card('w4','Product performance','المنتجات',table(['Product','Net revenue','Return rate'],[...group(di,i=>i[1])].map(([k,a])=>[k,sum(a,i=>i[2]),a]).sort((a,b)=>b[1]-a[1]).map(([k,v,a])=>[D.P[k][3],num(v),pct(retRate(a))])))
  +card('w2','Refused orders by payment','مخاطر الدفع',bars(byPay,a=>a.filter(o=>o[3]===2).length,num));
 }else{
  const cust=group(orders,o=>o[5]),rep=[...cust.values()].filter(a=>a.length>1).length;
  const C=i=>D.C[D.O[i[0]][5]];
  h=kpis([['CUSTOMERS',cust.size,'num'],['REPEAT CUSTOMERS',rep,'num'],['REPEAT RATE',div(rep,cust.size),'pct'],['ORDERS / CUSTOMER',div(orders.length,cust.size),'two'],['AVG ORDER VALUE',aov,'num']])
  +card('w4','Customers by channel','قنوات الاكتساب',bars(group([...cust.keys()],c=>D.ch[D.C[c][0]]),a=>a.length,num))
  +card('w2 dark','Revenue by age','العمر',bars(group(di,i=>D.ages[C(i)[1]]),a=>sum(a,i=>i[2])))
  +card('','Revenue by gender','النوع',bars(group(di,i=>({F:'Female',M:'Male'}[D.gen[C(i)[2]]]||'Unknown')),a=>sum(a,i=>i[2])))
  +card('','Channel quality','جودة القنوات',table(['Channel','Net revenue','Repeat rate'],D.ch.map((n,k)=>{const cs=[...cust].filter(([c])=>D.C[c][0]===k);return[n,num(sum(di.filter(i=>C(i)[0]===k),i=>i[2])),pct(div(cs.filter(([,a])=>a.length>1).length,cs.length))]})));
 }
 $('#view').innerHTML=`<div class="grid">${h}</div>`;
 const F_={money,num,pct,two};
 $$('.kpi b').forEach(b=>{if(b.dataset.v==='')return;const to=+b.dataset.v,f=F_[b.dataset.f],t0=performance.now();(function step(t){const k=calm?1:Math.min(1,(t-t0)/900);b.textContent=f(to*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)})(t0)});
}
window.__check=()=>{const{orders,del,di}=calc();return{orders:orders.length,rev:sum(di,i=>i[2]),ret:retRate(di),late:del.filter(o=>o[4]).length/del.length}};
route();
})();
