(()=>{
const $=s=>document.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)], B=window.BI, M=window.ML;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=$('#studio'); let body;
const L=B.L, N=L[0].length, [mon,ord,sta,pay,cat,sub,ship,city,ch,gross,disc,cost,ref]=L;
const fmt={money:v=>Math.abs(v)>=1e6?(v/1e6).toFixed(2)+'M':Math.abs(v)>=1e4?(v/1e3).toFixed(1)+'K':Math.round(v).toLocaleString('en'),
 num:v=>Math.round(v).toLocaleString('en'),pct:v=>v.toFixed(1)+'%',r3:v=>v.toFixed(3)};
const PAL=['#35d0a5','#f2c14e','#5aa9ff','#ff7a6b','#b58cff','#7ee081','#ff9fce','#8fd3ff'];
const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const monName=m=>MN[+m.slice(5)-1]+' '+m.slice(2,4);
let timer=null;
const stop=()=>{clearInterval(timer);timer=null;$$('.play-btn').forEach(b=>b.textContent='▶ Auto play')};
/* animated number */
function tween(el,to,f){const from=+el.dataset.v||0;el.dataset.v=to;cancelAnimationFrame(el._r);const t0=performance.now();
 (function s(t){const k=still?1:Math.min(1,Math.max(0,(t-t0)/850));el.textContent=f(from+(to-from)*(1-(1-k)**3));if(k<1)el._r=requestAnimationFrame(s)})(t0)}
const tip=$('#tip');
root.addEventListener('pointermove',e=>{const t=e.target.closest('[data-tip]');tip.hidden=!t;if(t){tip.textContent=t.dataset.tip;tip.style.left=Math.min(e.clientX+14,innerWidth-tip.offsetWidth-8)+'px';tip.style.top=e.clientY-38+'px'}});
/* ---- charts: nodes are kept and updated, so every change animates ---- */
const node=(host,key,make)=>{host._n=host._n||new Map();let n=host._n.get(key);if(!n){n=make();host._n.set(key,n);host.append(n)}return n};
const el=(cls,html,tag='div')=>{const d=document.createElement(tag);d.className=cls;d.innerHTML=html;return d};
function hbars(host,data,f,pick,sel){ // ranked bars that slide to their new place
 const rows=[...data].sort((a,b)=>b[1]-a[1]),mx=Math.max(1,...rows.map(r=>r[1])),h=host.dataset.row?+host.dataset.row:26;
 host.classList.add('hb');host.style.height=rows.length*h+'px';
 rows.forEach(([k,v,id],i)=>{const n=node(host,k,()=>{const n=el('hr','<span></span><div><i></i></div><em>0</em>');n.firstChild.textContent=k;return n});
  n.style.transform=`translateY(${i*h}px)`;n.style.opacity=1;n.dataset.tip=`${k}: ${f(v)}`;n.onclick=pick?()=>pick(id):null;n.classList.toggle('sel',sel===id);
  requestAnimationFrame(()=>n.querySelector('i').style.width=v/mx*100+'%');tween(n.querySelector('em'),v,f)})}
function columns(host,data,f,pick,sel){
 const mx=Math.max(1,...data.map(r=>r[1]));host.classList.add('cols');
 data.forEach(([k,v,id],i)=>{const n=node(host,k,()=>{const n=el('col','<em>0</em><div><i></i></div><span></span>');n.querySelector('span').textContent=k;n.querySelector('i').style.background=PAL[i%PAL.length];return n});
  n.dataset.tip=`${k}: ${f(v)}`;n.onclick=pick?()=>pick(id):null;n.classList.toggle('sel',sel===id);
  requestAnimationFrame(()=>n.querySelector('i').style.height=(v?Math.max(2,v/mx*100):0)+'%');tween(n.querySelector('em'),v,f)})}
function ring(host,data,f,thick,pick,sel){
 if(!host._svg){host.classList.add('ring');host.innerHTML=`<svg viewBox="0 0 200 200"></svg><ul></ul>`;host._svg=host.firstChild;host._ul=host.lastChild;host._seg=new Map()}
 const tot=data.reduce((s,r)=>s+r[1],0)||1,r=thick>60?50:72,C=2*Math.PI*r;let acc=0;
 data.forEach(([k,v,id],i)=>{let s=host._seg.get(k);if(!s){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
   c.setAttribute('cx',100);c.setAttribute('cy',100);c.setAttribute('r',r);c.setAttribute('stroke',PAL[i%PAL.length]);c.setAttribute('stroke-width',thick);c.style.strokeDasharray=`0 ${C}`;host._svg.append(c);
   const li=el('',`<b style="background:${PAL[i%PAL.length]}"></b><span></span><em></em>`,'li');li.querySelector('span').textContent=k;host._ul.append(li);s={c,li};host._seg.set(k,s);s.c.getBoundingClientRect()}
  const len=v/tot*C;s.c.style.strokeDasharray=`${len} ${C-len}`;s.c.style.strokeDashoffset=-acc;acc+=len;
  const t=`${k}: ${f(v)} (${(v/tot*100).toFixed(1)}%)`;s.c.dataset.tip=t;s.li.dataset.tip=t;s.c.onclick=s.li.onclick=pick?()=>pick(id):null;
  s.li.classList.toggle('sel',sel===id);tween(s.li.querySelector('em'),v/tot*100,fmt.pct)})}
function area(host,labels,vals,hi){
 if(!host._s){host.innerHTML=`<svg viewBox="0 0 760 270"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa9ff" stop-opacity=".55"/><stop offset="1" stop-color="#5aa9ff" stop-opacity="0"/></linearGradient></defs><g class="ax"></g><path class="fill" fill="url(#ag)"/><path class="ln"/><g class="pts">${labels.map(()=>'<circle r="4"/>').join('')}</g><circle class="head" r="8"/></svg>`;host._s=host.firstChild;host._cur=vals.map(()=>0);
  $$('.pts circle',host).forEach((c,i)=>c.onclick=()=>host._pick(i))}
 const s=host._s,mx=Math.max(1,...vals)*1.12,X=i=>52+i*(690/(labels.length-1)),Y=v=>230-v/mx*210,from=host._cur.slice(),t0=performance.now();
 s.querySelector('.ax').innerHTML=[0,.25,.5,.75,1].map(k=>`<line x1="52" x2="742" y1="${Y(mx*k)}" y2="${Y(mx*k)}"/><text x="0" y="${Y(mx*k)+4}">${fmt.money(mx*k)}</text>`).join('')+labels.map((l,i)=>i%4===0?`<text x="${X(i)-18}" y="258">${l}</text>`:'').join('');
 cancelAnimationFrame(host._r);(function step(t){const k=still?1:Math.min(1,Math.max(0,(t-t0)/800)),e=1-(1-k)**3;host._cur=vals.map((v,i)=>from[i]+(v-from[i])*e);
  const d='M'+host._cur.map((v,i)=>X(i)+' '+Y(v)).join('L');s.querySelector('.ln').setAttribute('d',d);s.querySelector('.fill').setAttribute('d',d+`L${X(labels.length-1)} 230L52 230Z`);
  $$('.pts circle',s).forEach((c,i)=>{c.setAttribute('cx',X(i));c.setAttribute('cy',Y(host._cur[i]));c.dataset.tip=`${labels[i]}: ${fmt.money(vals[i])}`});
  const h=s.querySelector('.head');h.style.display=hi==null?'none':'';if(hi!=null){h.setAttribute('cx',X(hi));h.setAttribute('cy',Y(host._cur[hi]))}
  if(k<1)host._r=requestAnimationFrame(step)})(t0)}
function treemap(host,data,f,pick,sel){
 const rows=[...data].sort((a,b)=>b[1]-a[1]),boxes={};
 (function split(a,x,y,w,h){if(a.length===1){boxes[a[0][0]]=[x,y,w,h];return}const tot=a.reduce((s,r)=>s+r[1],0)||1;let i=0,acc=0;while(i<a.length-1&&acc<tot/2)acc+=a[i++][1];const p=acc/tot;
  if(w*1.7>h){split(a.slice(0,i),x,y,w*p,h);split(a.slice(i),x+w*p,y,w*(1-p),h)}else{split(a.slice(0,i),x,y,w,h*p);split(a.slice(i),x,y+h*p,w,h*(1-p))}})(rows,0,0,100,100);
 host.classList.add('tm');
 data.forEach(([k,v,id],i)=>{const n=node(host,k,()=>{const n=el('tile','<b></b><em>0</em>');n.firstChild.textContent=k;n.style.background=PAL[i%PAL.length];return n}),[x,y,w,h]=boxes[k];
  Object.assign(n.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});n.dataset.tip=`${k}: ${f(v)}`;n.onclick=()=>pick(id);n.classList.toggle('sel',sel===id);tween(n.querySelector('em'),v,f)})}
/* ---- shared bits ---- */
const card=(id,title,ar,cls='')=>`<section class="vc ${cls}"><h3>${title}<span lang="ar" dir="rtl">${ar}</span></h3><div id="${id}"></div></section>`;
const kpis=list=>`<div class="vk">${list.map(([id,l],i)=>`<section class="vc" style="--i:${i}"><small>${l}</small><b id="${id}">0</b></section>`).join('')}</div>`;
const chips=(f,key,label,names)=>`<div class="chips" data-k="${key}"><small>${label}</small><button type="button" data-v="">All</button>${names.map((n,i)=>`<button type="button" data-v="${i}">${n}</button>`).join('')}</div>`;
const select=(key,label,names)=>`<label class="sel">${label}<select data-k="${key}"><option value="">All</option>${names.map((n,i)=>`<option value="${i}">${n}</option>`).join('')}</select></label>`;
function wire(F,draw){
 $$('.chips',body).forEach(c=>$$('button',c).forEach(b=>b.onclick=()=>{F[c.dataset.k]=b.dataset.v===''?null:+b.dataset.v;stop();draw()}));
 $$('select[data-k]',body).forEach(s=>s.onchange=()=>{F[s.dataset.k]=s.value===''?null:+s.value;stop();draw()});
 $('#reset').onclick=()=>{for(const k in F)F[k]=null;stop();draw()};
 return (key,id)=>{F[key]=F[key]===id?null:id;stop();draw()}}
const mark=F=>{$$('.chips',body).forEach(c=>$$('button',c).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===''?F[c.dataset.k]==null:+b.dataset.v===F[c.dataset.k]))));$$('select[data-k]',body).forEach(s=>s.value=F[s.dataset.k]??'')};
/* rows passing the filters; "skip" lets a chart keep all its own options visible */
const rows=(F,cols,skip)=>{const keys=Object.keys(F).filter(k=>F[k]!=null&&k!==skip),out=[];outer:for(let i=0;i<N;i++){for(const k of keys)if(cols[k][i]!==F[k])continue outer;out.push(i)}return out};
const sumBy=(idx,col,n,val)=>{const a=Array(n).fill(0);for(const i of idx){const k=col[i];if(k>=0)a[k]+=val(i)}return a};
const total=(idx,val)=>idx.reduce((s,i)=>s+val(i),0), uniq=idx=>new Set(idx.map(i=>ord[i])).size;
const pairs=(names,vals)=>names.map((n,i)=>[n,vals[i],i]);
/* ---------- Excel ---------- */
function excel(){
 const F={city:null,cat:null,pay:null},cols={city,cat,pay};
 const net=i=>cat[i]<0?0:gross[i]-disc[i], grs=i=>cat[i]<0?0:gross[i], prof=i=>cost[i]<0?0:gross[i]-disc[i]-cost[i];
 body.innerHTML=`<div class="filters">${chips(F,'city','City · المدينة',B.city)}${chips(F,'cat','Category · الفئة',B.cat)}${chips(F,'pay','Payment · الدفع',B.pay)}</div>`
 +kpis([['x1','TOTAL ORDERS'],['x2','TOTAL NET SALES'],['x3','TOTAL NET PROFIT']])
 +`<div class="vg">${card('xsub','Gross sales by subcategory','المبيعات حسب الفئة الفرعية','tall s5')}${card('xcat','Net sales by category','صافي المبيعات حسب الفئة','s7')}${card('xstat','Order status','حالة الطلبات','s3')}${card('xpay','Payment methods (order lines)','طرق الدفع','s4')}${card('xcity','Net sales by city','المبيعات حسب المدينة','s12 wide')}</div>`;
 $('#xsub').dataset.row=24;
 let pick;const draw=()=>{const r=rows(F,cols);mark(F);
  tween($('#x1'),uniq(r),fmt.num);tween($('#x2'),total(r,net),fmt.money);tween($('#x3'),total(r,prof),fmt.money);
  hbars($('#xsub'),pairs(B.sub,sumBy(r,sub,B.sub.length,grs)),fmt.money);
  ring($('#xcat'),pairs(B.cat,sumBy(rows(F,cols,'cat'),cat,B.cat.length,net)),fmt.money,44,i=>pick('cat',i),F.cat);
  const seen=new Set(),st=Array(B.status.length).fill(0);for(const i of r)if(!seen.has(ord[i])){seen.add(ord[i]);st[sta[i]]++}
  columns($('#xstat'),pairs(B.status,st),fmt.num);
  const rp=rows(F,cols,'pay');ring($('#xpay'),pairs(B.pay,sumBy(rp.filter(i=>cat[i]>=0),pay,B.pay.length,()=>1)),fmt.num,26,i=>pick('pay',i),F.pay);
  columns($('#xcity'),pairs(B.city,sumBy(rows(F,cols,'city'),city,B.city.length,net)),fmt.money,i=>pick('city',i),F.city)};
 pick=wire(F,draw);draw();
 auto(()=>{F.city=F.city==null?0:F.city+1>=B.city.length?null:F.city+1;draw()},1800);
}
/* ---------- Tableau ---------- */
function tableau(){
 const F={status:null,pay:null,cat:null,mon:null,ship:null},cols={status:sta,pay,cat,mon,ship};
 const net=i=>gross[i]-disc[i], prof=i=>cost[i]<0?0:gross[i]-disc[i]-cost[i];
 const months=B.months.map(monName);
 body.innerHTML=`<div class="filters row">${select('status','Order status',B.status)}${select('pay','Payment',B.pay)}${select('cat','Category',B.cat)}${select('mon','Month',months)}${select('ship','City',B.ship)}</div>`
 +kpis([['t1','TOTAL REVENUE'],['t2','TOTAL ORDERS'],['t3','GROSS PROFIT'],['t4','AVG ORDER VALUE'],['t5','REFUND AMOUNT']])
 +`<div class="vg">${card('tline','Monthly sales trend','اتجاه المبيعات الشهري','s8')}${card('tpie','Profit by payment method','الربح حسب الدفع','s4')}${card('tbar','Revenue by product category','الإيراد حسب الفئة','s6')}${card('ttree','Net sales by channel','المبيعات حسب القناة','s6')}</div>`;
 $('#tbar').dataset.row=42;let pick;
 const draw=()=>{const r=rows(F,cols);mark(F);const rev=total(r,net),n=uniq(r);
  tween($('#t1'),rev,fmt.money);tween($('#t2'),n,fmt.num);tween($('#t3'),total(r,prof),fmt.money);tween($('#t4'),n?rev/n:0,fmt.num);tween($('#t5'),total(r,i=>ref[i]),fmt.money);
  $('#tline')._pick=i=>pick('mon',i);area($('#tline'),months,sumBy(rows(F,cols,'mon'),mon,months.length,net),F.mon);
  ring($('#tpie'),pairs(B.pay,sumBy(rows(F,cols,'pay'),pay,B.pay.length,prof)),fmt.money,100,i=>pick('pay',i),F.pay);
  hbars($('#tbar'),pairs(B.cat,sumBy(rows(F,cols,'cat'),cat,B.cat.length,net)),fmt.money,i=>pick('cat',i),F.cat);
  treemap($('#ttree'),pairs(B.channel,sumBy(r,ch,B.channel.length,net)),fmt.money,()=>{})};
 pick=wire(F,draw);draw();
 auto(()=>{F.mon=F.mon==null?0:F.mon+1>=months.length?null:F.mon+1;draw()},1100);
}
function auto(step,ms){$('#auto').onclick=e=>{if(timer)return stop();e.currentTarget.textContent='❚❚ Pause';step();timer=setInterval(step,ms)}}
/* ---------- Machine learning ---------- */
function ml(){
 const ms=M.models,keys=[['acc','Accuracy'],['pre','Precision'],['rec','Recall'],['f1','F1 score'],['auc','ROC AUC']];
 body.innerHTML=`<p class="lead" lang="ar" dir="rtl">السؤال: بعد ما الطلب يوصل، احتمال يترجع قد إيه؟ — ${fmt.num(M.delivered)} طلب متسلّم، نسبة المرتجع ${M.rate.toFixed(1)}%، ${M.features} خاصية. التقسيم زمني: ${fmt.num(M.split[0])} تدريب / ${fmt.num(M.split[1])} تحقق / ${fmt.num(M.split[2])} اختبار.</p>
 <div class="models" role="tablist">${ms.map((m,i)=>`<button type="button" role="tab" data-i="${i}">${m.name}${i===0?'<em>★ المختار</em>':''}</button>`).join('')}</div>
 <div class="gauges">${keys.map(([k,l])=>`<section class="vc"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle class="v" id="g-${k}" cx="60" cy="60" r="50" transform="rotate(-90 60 60)"/></svg><b id="v-${k}">0</b><small>${l}</small></section>`).join('')}</div>
 <div class="vg">${card('mcm','Confusion matrix · validation','مصفوفة الالتباس','s5')}${card('mcmp','Model comparison','مقارنة الموديلز','s7')}
 ${card('mth','Threshold explorer · Logistic Regression (validation)','جرّب الـ Threshold','s6')}${card('mfin','Final model on unseen test data','النتيجة النهائية على الاختبار','s6')}
 ${card('mlate','Return rate: late vs on time','أثر التأخير على المرتجعات','s12')}</div>
 <h3 class="gal-h">Charts from the notebook <span lang="ar" dir="rtl">رسومات النوت بوك</span></h3>
 <div class="gal">${[['coef','Coefficients · أهم العوامل'],['confusion','Test confusion matrix'],['roc','ROC curve'],['pr','Precision–Recall'],['compare','Models comparison'],['monthly','Monthly return rate'],['payment','By payment method'],['city','By city'],['target','Returned vs not']].map(([f,t])=>`<figure tabindex="0"><img src="assets/ml/${f}.png" alt="${t}" loading="lazy"><figcaption>${t}</figcaption></figure>`).join('')}</div>`;
 $('#mcm').innerHTML=`<div class="cm"><span></span><span>Predicted: keep</span><span>Predicted: return</span><span>Actual: keep</span><div class="c"><b id="c-tn">0</b><small>صح · سليم</small></div><div class="c bad"><b id="c-fp">0</b><small>إنذار غلط</small></div><span>Actual: return</span><div class="c bad"><b id="c-fn">0</b><small>فاتنا</small></div><div class="c good"><b id="c-tp">0</b><small>اتمسك صح</small></div></div><p class="note" id="mnote" lang="ar" dir="rtl"></p>`;
 $('#mcmp').innerHTML=`<div class="cmp-tabs">${keys.map(([k,l],i)=>`<button type="button" data-k="${k}">${l}</button>`).join('')}</div><div id="mbars"></div>`;
 $('#mbars').dataset.row=52;
 let sel=0,metric='auc';
 const bars=()=>{const max=Math.max(...ms.map(m=>m[metric]));hbars($('#mbars'),ms.map((m,i)=>[m.name,m[metric],i]),fmt.r3,choose,sel);$$('.cmp-tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===metric))};
 function choose(i){sel=i;const m=ms[i];$$('.models button').forEach((b,j)=>b.setAttribute('aria-selected',j===i));
  keys.forEach(([k])=>{const c=$('#g-'+k);c.style.strokeDasharray=`${m[k]*314.16} 314.16`;tween($('#v-'+k),m[k]*100,fmt.pct)});
  ['tn','fp','fn','tp'].forEach(k=>tween($('#c-'+k),m[k],fmt.num));
  $('#mnote').textContent=`من كل 100 طلب الموديل بيعلّم عليهم، ${Math.round(m.pre*100)} بيترجعوا فعلاً. وبيمسك ${Math.round(m.rec*100)}% من المرتجعات.`;bars()}
 $$('.models button').forEach(b=>b.onclick=()=>{stop();choose(+b.dataset.i)});
 $$('.cmp-tabs button').forEach(b=>b.onclick=()=>{metric=b.dataset.k;bars()});
 $('#mth').innerHTML=`<input type="range" id="thr" min="0" max="${M.thresholds.length-1}" value="3" aria-label="Threshold"><p class="big">Threshold <b id="thv"></b></p><div id="thbars"></div>`;
 $('#thbars').dataset.row=40;
 const thr=()=>{const [t,p,r,f]=M.thresholds[$('#thr').value];$('#thv').textContent=t.toFixed(2)+(t===M.chosen?' ✓ المختار':'');
  [['Precision',p],['Recall',r],['F1',f]].forEach(([k,v],i)=>{const h=$('#thbars');h.classList.add('hb');h.style.height='120px';const n=node(h,k,()=>{const n=el('hr','<span></span><div><i></i></div><em>0</em>');n.firstChild.textContent=k;n.style.transform=`translateY(${i*40}px)`;return n});requestAnimationFrame(()=>n.querySelector('i').style.width=v*100+'%');tween(n.querySelector('em'),v*100,fmt.pct)})};
 $('#thr').oninput=thr;thr();
 const T=M.test,tp=T.tp/(T.tp+T.fp),tr=T.tp/(T.tp+T.fn);
 $('#mfin').innerHTML=`<div class="final">${[['ROC AUC',T.auc*100],['Recall',tr*100],['Precision',tp*100],['Accuracy',(T.tp+T.tn)/(T.tp+T.tn+T.fp+T.fn)*100]].map(([l,v])=>`<div><b data-to="${v}">0</b><small>${l}</small></div>`).join('')}</div><p class="note" lang="ar" dir="rtl">Logistic Regression متدرّب على التدريب + التحقق، عند Threshold 0.45: مسك ${T.tp} مرتجع من ${T.tp+T.fn}، مع ${T.fp} إنذار غلط. الموديل ضعيف نسبياً، فيُستخدم لترتيب الطلبات حسب الخطورة مش للحكم على طلب واحد.</p>`;
 $$('#mfin b').forEach(b=>tween(b,+b.dataset.to,fmt.pct));
 hbars($('#mlate'),[['Arrived late · متأخر',M.late[1],0],['On time · في الميعاد',M.late[0],1]],fmt.pct);
 $$('.gal figure').forEach(f=>f.onclick=f.onkeydown=e=>{if(e.key&&e.key!=='Enter')return;const d=$('#zoom');d.firstElementChild.src=f.firstElementChild.src;d.showModal()});
 choose(0);
 auto(()=>choose((sel+1)%ms.length),2200);
}
$('#zoom').onclick=()=>$('#zoom').close();
const TOOLS={excel:['Excel Dashboard','E-Commerce Sales & Returns Analytics',excel],tableau:['Tableau Dashboard','E-Commerce Performance & Returns Analytics',tableau],ml:['Machine Learning','Order return prediction · توقع المرتجعات',ml]};
window.Studio={open(k){
 stop();const [t,s,f]=TOOLS[k],cfg=window.TOOLS[k]||{};root.dataset.theme=k;$('#st-title').textContent=t;$('#st-sub').textContent=s;
 const dl=$('#st-dl');dl.hidden=!cfg.file;if(cfg.file){dl.href=cfg.file;dl.setAttribute('download','');dl.textContent=k==='ml'?'⤓ Download notebook':`⤓ Download ${k==='excel'?'Excel':'Tableau'} file`}
 const sl=$('#st-link');sl.hidden=k!=='ml';if(k==='ml'){sl.href=cfg.streamlit||'http://localhost:8501';sl.title=cfg.streamlit?'':'شغّل run_streamlit.bat الأول'}
 $('#reset').hidden=k==='ml';$$('.st-nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+k));
 body=$('#st-body');const fresh=body.cloneNode(false);body.replaceWith(fresh);body=fresh;f();
},stop};

})();
